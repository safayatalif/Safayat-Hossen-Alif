/**
 * One voice call with the robot. The microphone goes straight from the browser to Google's Gemini Live and the robot's voice
 * comes back the same way, with a one-call pass from /api/bot/call. Nothing of the call is kept here or on the server.
 */
export type CallLine = { role: "user" | "bot"; text: string };
export type CallEnd = "you" | "bye" | "time" | "quiet" | "line" | "busy" | "down" | "off" | "blocked" | "noMic";
/** ask: waiting for the microphone. dial: connecting. back: the line dropped and is being put back. The rest is the call itself. */
export type CallMood = "ask" | "dial" | "back" | "listen" | "hear" | "think" | "talk";
export type CallView = {
  mood: CallMood;
  lines: CallLine[];
  seconds: number;
  muted: boolean;
  /** nothing at all has come from the microphone yet, as with one switched off by a key */
  deaf: boolean;
  /** pages the robot has named, newest first */
  pages: CallPage[];
};
export type CallPage = { name: string; href: string };
type Pass = { pass: string; model: string; hello: string; pages: CallPage[]; at: number };

const SOCKET = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=";
const MINUTES = 5;
const NOTE = "Note from the site:";

export const canCall = () =>
  typeof window !== "undefined" && "AudioContext" in window && "AudioWorkletNode" in window && "WebSocket" in window && !!navigator.mediaDevices?.getUserMedia;

export const base64 = (sound: ArrayBuffer) => {
  let s = "";
  for (const b of new Uint8Array(sound)) s += String.fromCharCode(b);
  return btoa(s);
};

/** 16-bit sound, little end first, as numbers from -1 to 1. */
export const samples = (data: string) => {
  const raw = atob(data);
  const out = new Float32Array(raw.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = (((raw.charCodeAt(i * 2) | (raw.charCodeAt(i * 2 + 1) << 8)) << 16) >> 16) / 32768;
  return out;
};

/**
 * Adds words to the written call. The caller's words often arrive after the robot has started to answer them,
 * so they go above the answer that is still being spoken (open).
 */
export function addWords(lines: CallLine[], role: CallLine["role"], words: string, open: boolean): CallLine[] {
  const next = lines.map((l) => ({ ...l }));
  const answering = open && next.at(-1)?.role === "bot";
  let at = next.length;
  if (role === "user" && answering) at--;
  const goesOn = role === "bot" ? (answering ? next.at(-1) : undefined) : next[at - 1]?.role === "user" ? next[at - 1] : undefined;
  if (goesOn) goesOn.text = (goesOn.text + words).replace(/\s+/g, " ");
  else if (words.trim()) next.splice(at, 0, { role, text: words.replace(/\s+/g, " ").trimStart() });
  return next;
}

/** Pages whose name is in a text, the last named first. */
export function named(text: string, pages: CallPage[]): CallPage[] {
  const t = text.toLowerCase();
  return pages
    .map((p) => ({ p, at: t.lastIndexOf(p.name.toLowerCase()) }))
    .filter(({ p, at }) => at >= 0 && !/[a-z0-9]/.test((t[at - 1] ?? "") + (t[at + p.name.length] ?? "")))
    .sort((a, b) => b.at - a.at)
    .map(({ p }) => p);
}

/**
 * Listens to how loud the microphone is, in pieces of 40 ms, and tells when the caller speaks.
 * The room's own noise is learned on the way, so a fan or a street doesn't count as speech.
 */
export function ear() {
  let floor = 0.004, run = 0, last = -1e9;
  return {
    /** loud: 0 to 1. now: milliseconds. Returns whether the caller is speaking. */
    hear(loud: number, now: number) {
      floor += (loud - floor) * (loud < floor ? 0.3 : 0.004);
      run = loud > Math.max(0.012, floor * 3) ? Math.min(run + 1, 6) : Math.max(0, run - 1);
      if (run >= 3) last = now;
      return now - last < 420;
    },
    /**
     * While the robot speaks, a little of its voice comes back through the microphone, above all on a phone's loudspeaker.
     * Without this it would hear itself and stop in the middle of a word.
     */
    echo: (loud: number) => loud < Math.max(0.02, floor * 4),
  };
}

type FromGoogle = {
  setupComplete?: object;
  toolCall?: { functionCalls?: { id?: string; name?: string }[] };
  serverContent?: {
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    interrupted?: boolean;
    turnComplete?: boolean;
  };
};

export type Call = {
  hangUp: () => void;
  mute: (on: boolean) => void;
  /** the sound of whoever is speaking, as a spectrum */
  levels: (bars: Uint8Array<ArrayBuffer>) => void;
  /** how open and how wide the robot's mouth is right now, 0 to 1 */
  mouth: () => { open: number; wide: number };
  /** how much of the newest answer has been said, 0 to 1 */
  said: () => number;
};

/** The server makes a pass in a moment when it is awake, so the chat wakes it before anyone calls. */
export const wakeCalls = () => void fetch("/api/bot/call").catch(() => {});

/** Starts a call. Use it straight from a tap: phones allow sound only then. */
export function startCall(onView: (v: CallView) => void, onEnd: (why: CallEnd, v: CallView) => void): Call {
  let view: CallView = { mood: "ask", lines: [], seconds: 0, muted: false, deaf: false, pages: [] };
  let over = false, live = false, dropped = false, leaving = false;
  let mic: MediaStream | null = null;
  let socket: WebSocket | null = null;
  let lock: WakeLockSentinel | null = null;
  let tick: ReturnType<typeof setInterval> | undefined;
  let ring: ReturnType<typeof setInterval> | undefined;
  let giveUp: ReturnType<typeof setTimeout> | undefined;
  let pages: CallPage[] = [];
  const line = new AbortController();

  const phone = navigator as Navigator & { audioSession?: { type: string } };
  // iPhones play a call through the loudspeaker only when the page says that it records as well
  if (phone.audioSession) phone.audioSession.type = "play-and-record";
  const ctx = new AudioContext({ latencyHint: "interactive" });
  void ctx.resume();
  const meter = (smooth: number) => {
    const a = ctx.createAnalyser();
    a.fftSize = 512;
    a.smoothingTimeConstant = smooth;
    return a;
  };
  const robotMeter = meter(0.55), micMeter = meter(0.7);
  robotMeter.connect(ctx.destination);

  const show = (v: Partial<CallView>) => {
    view = { ...view, ...v };
    if (!over) onView(view);
  };
  const mood = (m: CallMood) => {
    if (view.mood !== m) show({ mood: m });
  };
  const end = (why: CallEnd) => {
    if (over) return;
    over = true;
    line.abort();
    clearInterval(tick);
    clearInterval(ring);
    clearTimeout(giveUp);
    mic?.getTracks().forEach((t) => t.stop());
    socket?.close(1000);
    void lock?.release().catch(() => {});
    if (live) notes([520, 390], 0.04);
    setTimeout(() => {
      void ctx.close().catch(() => {});
      if (phone.audioSession) phone.audioSession.type = "auto";
    }, 500);
    onEnd(why, view);
  };
  addEventListener("pagehide", () => end("you"), { signal: line.signal });

  const send = (message: object) => {
    if (live && socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(message));
  };
  const tell = (text: string) => send({ realtimeInput: { text: `${NOTE} ${text}` } });

  // ───────────── the robot's voice
  let voice = ctx.createGain(); // one per answer, so that an answer can be cut off softly
  voice.connect(robotMeter);
  let until = 0; // when the sound that is already lined up ends
  let began = 0; // when the newest answer started to sound
  let fresh = true; // the next sound starts a new answer
  const playing = new Set<AudioBufferSourceNode>();
  let answering = false; // words of an answer are still coming in
  let quiet = 0, nudged = false, heard = false, lastTalk = -1e9;
  let pause: ReturnType<typeof setTimeout>;
  const rest = () => {
    if (over) return;
    lastTalk = performance.now();
    if (leaving) end("bye");
    else mood("listen");
  };
  const play = (data: string) => {
    const s = samples(data);
    if (!s.length) return;
    const buffer = ctx.createBuffer(1, s.length, 24_000);
    buffer.copyToChannel(s, 0);
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    node.connect(voice);
    // after a gap it waits a moment, so that the next pieces are there before they are needed
    if (until < ctx.currentTime) until = ctx.currentTime + 0.12;
    if (fresh) began = until;
    fresh = false;
    node.start(until);
    until += buffer.duration;
    playing.add(node);
    clearTimeout(pause);
    node.onended = () => {
      playing.delete(node);
      // a short gap between two pieces of one answer is not its end
      if (playing.size) return;
      lastTalk = performance.now();
      pause = setTimeout(rest, 220);
    };
    heard = false;
    mood("talk");
  };
  /** The caller started to speak: the robot stops at once, as a person would. */
  const stopTalking = () => {
    const old = voice;
    old.gain.setTargetAtTime(0, ctx.currentTime, 0.015);
    for (const n of playing) {
      n.onended = null;
      n.stop(ctx.currentTime + 0.08);
    }
    playing.clear();
    clearTimeout(pause);
    until = 0;
    fresh = true;
    answering = false;
    lastTalk = performance.now();
    voice = ctx.createGain();
    voice.connect(robotMeter);
    setTimeout(() => old.disconnect(), 200);
  };

  /** Soft notes of our own: two up while it rings, two down when the call ends. */
  const notes = (pitches: number[], loud: number) =>
    pitches.forEach((hz, i) => {
      const t = ctx.currentTime + i * 0.16, tone = ctx.createOscillator(), g = ctx.createGain();
      tone.frequency.value = hz;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(loud, t + 0.03);
      g.gain.linearRampToValueAtTime(0, t + 0.15);
      tone.connect(g).connect(ctx.destination);
      tone.start(t);
      tone.stop(t + 0.16);
    });

  // ───────────── the caller's voice
  const ears = ear();
  const silence = base64(new ArrayBuffer(1280));
  let dead = 0; // pieces of plain nothing since the call began
  const fromMic = (piece: ArrayBuffer) => {
    const now = performance.now(), pcm = new Int16Array(piece);
    let sum = 0;
    for (const v of pcm) sum += v * v;
    if (sum) {
      dead = -1;
      if (view.deaf) show({ deaf: false });
    } else if (dead >= 0 && !view.muted && ++dead === 125) show({ deaf: true });
    const loud = view.muted ? 0 : Math.sqrt(sum / pcm.length) / 32768;
    const speaking = ears.hear(loud, now);
    const robotOn = playing.size > 0 || now - lastTalk < 250;
    if (live) {
      if (speaking) {
        quiet = 0;
        nudged = false;
      }
      if (!playing.size) {
        if (speaking) {
          heard = true;
          if (!leaving) clearTimeout(pause);
          mood("hear");
        } else if (heard) {
          heard = false;
          lastTalk = now; // from here the robot has a moment to think
          mood("think");
        } else if ((view.mood === "think" || view.mood === "dial") && now - lastTalk > 6000) mood("listen");
      }
    }
    send({ realtimeInput: { audio: { data: robotOn && ears.echo(loud) ? silence : base64(piece), mimeType: "audio/pcm;rate=16000" } } });
  };

  const tickTock = () => {
    const start = Date.now();
    let warned = false;
    tick = setInterval(() => {
      const seconds = Math.round((Date.now() - start) / 1000);
      const left = MINUTES * 60 - seconds;
      quiet = playing.size ? 0 : quiet + 1;
      if (left <= 0) return end("time");
      if (quiet > (view.muted ? 110 : nudged ? 20 : 45)) return end("quiet");
      if (quiet === 22 && !view.muted && !nudged) {
        nudged = true;
        tell("the caller has said nothing for a while. Ask in a few words, kindly, whether they are still there.");
      }
      if (left <= 30 && !warned) {
        warned = true;
        tell("the call ends in about twenty seconds. Say so kindly in one short sentence, and that they can call again or write in the chat.");
      }
      show({ seconds });
    }, 1000);
  };

  // ───────────── the line to Google
  const getPass = async (spare = 0, plain = false): Promise<Pass> => {
    const res = await fetch(`/api/bot/call?spare=${spare}${plain ? "&plain=1" : ""}`, { method: "POST", signal: line.signal });
    if (!res.ok) throw new Error(res.status === 429 ? "busy" : res.status === 503 ? "off" : "down");
    return { ...((await res.json()) as Omit<Pass, "at">), at: Date.now() };
  };
  /** Opens the line and resolves once Google is ready to listen. */
  const connect = (p: Pass) =>
    new Promise<void>((ready, fail) => {
      pages = p.pages ?? [];
      const s = (socket = new WebSocket(SOCKET + encodeURIComponent(p.pass)));
      s.binaryType = "arraybuffer";
      // the rest of the setup is fixed inside the pass
      s.onopen = () => s.send(JSON.stringify({ setup: { model: p.model } }));
      s.onmessage = (e: MessageEvent<string | ArrayBuffer>) => {
        if (over || s !== socket) return;
        let m: FromGoogle;
        try {
          m = JSON.parse(typeof e.data === "string" ? e.data : new TextDecoder().decode(e.data));
        } catch {
          return;
        }
        if (m.setupComplete) ready();
        hear(m);
      };
      s.onclose = (e) => {
        if (over || s !== socket) return;
        console.warn(`call: the line closed (${e.code}) ${e.reason}`);
        fail(new Error(/quota|exhausted|limit/i.test(e.reason) ? "busy" : "down"));
        if (live) void putBack();
      };
    });
  /**
   * Each voice model has its own free calls for the day, so when one has none left the next one picks up.
   * A line that doesn't open is tried once more with the plain setup, which every model takes.
   */
  const dial = async (first: Promise<Pass>) => {
    for (let pass = first, spare = 0, plain = false; ; pass = getPass(spare, plain)) {
      try {
        let p = await pass;
        if (Date.now() - p.at > 50_000) p = await getPass(spare, plain); // it opens a call within a minute only
        if (!over) await connect(p);
        return p;
      } catch (e) {
        const why = e instanceof Error ? e.message : "";
        if (over) throw e;
        if (why === "busy" && !spare) spare = 1;
        else if (why === "down" && !plain) plain = true;
        else throw e;
      }
    }
  };

  /** The line dropped in the middle of a call. Once per call it is put back, and the robot goes on where it was. */
  const putBack = async () => {
    live = false;
    stopTalking();
    if (dropped || over) return end("line");
    dropped = true;
    mood("back");
    giveUp = setTimeout(() => end("line"), 15_000);
    try {
      if (!navigator.onLine) await new Promise((r) => addEventListener("online", r, { once: true, signal: line.signal }));
      await dial(getPass());
      if (over) return;
      clearTimeout(giveUp);
      live = true;
      mood("listen");
      const soFar = view.lines.slice(-8).map((l) => `${l.role === "user" ? "Caller" : "You"}: ${l.text}`).join("\n");
      tell(`the line dropped for a moment and is back. Don't greet again. Say in a few words, in the language of the call, that you're back, then go on. The call so far:\n${soFar}`);
    } catch {
      end("line");
    }
  };
  addEventListener("offline", () => {
    const s = socket;
    if (live && s) {
      socket = null; // its own close comes much later
      s.close();
      void putBack();
    }
  }, { signal: line.signal });

  const hear = (m: FromGoogle) => {
    if (m.toolCall?.functionCalls?.some((f) => f.name === "end_call")) {
      leaving = true;
      if (!playing.size) setTimeout(() => leaving && !playing.size && end("bye"), 1800);
    }
    const c = m.serverContent;
    if (!c) return;
    if (c.interrupted) {
      stopTalking();
      leaving = false;
      heard = true;
      mood("hear");
    }
    if (c.inputTranscription?.text) {
      quiet = 0;
      show({ lines: addWords(view.lines, "user", c.inputTranscription.text, answering) });
    }
    if (c.outputTranscription?.text) {
      const words = c.outputTranscription.text.normalize("NFC").replaceAll("সাফায়েত".normalize("NFC"), "সাফায়াত".normalize("NFC")).replace(/\s*—\s*/g, ", ");
      const lines = addWords(view.lines, "bot", words, answering);
      answering = true;
      show({ lines, pages: [...new Set([...named(lines.at(-1)!.text, pages), ...view.pages])].slice(0, 3) });
    }
    for (const p of c.modelTurn?.parts ?? []) if (p.inlineData?.data) play(p.inlineData.data);
    if (c.turnComplete) {
      answering = false;
      fresh = true;
    }
  };

  const start = async () => {
    const first = getPass(); // fetched while the browser asks for the microphone
    first.catch((e: Error) => e.message === "off" && end("off")); // no use in asking for the microphone then
    const worklet = ctx.audioWorklet.addModule("/robot-mic.js");
    worklet.catch(() => {});
    // when the microphone was allowed before, the line opens at the same time as the microphone
    const allowed = navigator.permissions?.query({ name: "microphone" as PermissionName }).then((p) => p.state === "granted", () => false) ?? Promise.resolve(false);
    const early = allowed.then((yes) => (yes && !over ? dial(first) : null));
    early.catch(() => {});
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) {
      return end(e instanceof DOMException && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "blocked" : "noMic");
    }
    // hung up while the browser was asking
    if (over) return mic.getTracks().forEach((t) => t.stop());
    mic.getAudioTracks()[0]?.addEventListener("ended", () => end("noMic"));
    void ctx.resume();
    mood("dial");
    notes([620, 780], 0.05);
    ring = setInterval(() => notes([620, 780], 0.05), 1900);
    giveUp = setTimeout(() => end("down"), 20_000);
    // a phone that goes dark in the middle of a call would cut it off
    navigator.wakeLock?.request("screen").then((l) => (over ? void l.release() : (lock = l)), () => {});

    const p = (await early) ?? (await dial(first));
    await worklet;
    if (over) return;
    clearTimeout(giveUp);
    clearInterval(ring);
    const node = new AudioWorkletNode(ctx, "robot-mic", { numberOfOutputs: 0 });
    node.port.onmessage = (e: MessageEvent<ArrayBuffer>) => fromMic(e.data);
    const source = ctx.createMediaStreamSource(mic);
    source.connect(node);
    source.connect(micMeter);
    live = true;
    lastTalk = performance.now();
    tell(`the call has started. Greet the caller now with exactly these words and nothing else: ${p.hello}`);
    tickTock();
  };
  start().catch((e) => end(e instanceof Error && e.message === "busy" ? "busy" : "down"));

  const wave = new Uint8Array(512), tones = new Uint8Array(256);
  const lips = { open: 0, wide: 0.5 };
  return {
    hangUp: () => end("you"),
    mute: (on) => {
      mic?.getAudioTracks().forEach((t) => (t.enabled = !on));
      quiet = 0;
      show({ muted: on });
    },
    levels: (bars) => (playing.size ? robotMeter : micMeter).getByteFrequencyData(bars),
    mouth: () => {
      robotMeter.getByteTimeDomainData(wave);
      robotMeter.getByteFrequencyData(tones);
      let sum = 0, low = 0, high = 0;
      for (const v of wave) sum += (v - 128) ** 2;
      const hz = ctx.sampleRate / 512;
      // "oo" is all low tones, "ee" has many high ones and pulls the mouth wide
      for (let i = Math.round(250 / hz); i < 900 / hz; i++) low += tones[i];
      for (let i = Math.round(1700 / hz); i < 3500 / hz; i++) high += tones[i] / 2.8;
      const open = playing.size ? Math.min(1, Math.sqrt(sum / wave.length) / 26) : 0;
      lips.open += (open - lips.open) * (open > lips.open ? 0.6 : 0.35);
      lips.wide += ((low + high > 60 ? Math.min(1, (high / (low + high)) * 1.7) : 0.5) - lips.wide) * 0.3;
      return lips;
    },
    said: () => (playing.size ? Math.max(0, Math.min(1, (ctx.currentTime - began) / Math.max(0.1, until - began))) : 1),
  };
}
