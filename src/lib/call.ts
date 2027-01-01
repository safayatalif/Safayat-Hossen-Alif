/**
 * One voice call with the robot. The microphone goes straight from the browser to Google's Gemini Live and the robot's voice
 * comes back the same way, with a one-call pass from /api/bot/call. Nothing of the call is kept here or on the server.
 */
export type CallLine = { role: "user" | "bot"; text: string };
export type CallEnd = "you" | "time" | "quiet" | "line" | "busy" | "down" | "blocked" | "noMic";
export type CallView = {
  state: "asking" | "calling" | "live";
  lines: CallLine[];
  seconds: number;
  /** the robot can be heard right now */
  talking: boolean;
  muted: boolean;
};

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

type FromGoogle = {
  setupComplete?: object;
  goAway?: object;
  serverContent?: {
    modelTurn?: { parts?: { inlineData?: { data?: string } }[] };
    inputTranscription?: { text?: string };
    outputTranscription?: { text?: string };
    interrupted?: boolean;
    turnComplete?: boolean;
  };
};

export type Call = { hangUp: () => void; mute: (on: boolean) => void; levels: (bars: Uint8Array<ArrayBuffer>) => void };

/** Starts a call. Use it straight from a tap: phones allow sound only then. */
export function startCall(onView: (v: CallView) => void, onEnd: (why: CallEnd, v: CallView) => void): Call {
  let view: CallView = { state: "asking", lines: [], seconds: 0, talking: false, muted: false };
  let over = false;
  let mic: MediaStream | null = null;
  let socket: WebSocket | null = null;
  let lock: WakeLockSentinel | null = null;
  let tick: ReturnType<typeof setInterval> | undefined;
  let giveUp: ReturnType<typeof setTimeout> | undefined;
  let ring: ReturnType<typeof setInterval> | undefined;

  const ctx = new AudioContext();
  void ctx.resume();
  const meter = (smooth: number) => {
    const a = ctx.createAnalyser();
    a.fftSize = 512;
    a.smoothingTimeConstant = smooth;
    return a;
  };
  const robotMeter = meter(0.6), micMeter = meter(0.7);
  robotMeter.connect(ctx.destination);

  const show = (v: Partial<CallView>) => {
    view = { ...view, ...v };
    if (!over) onView(view);
  };
  const end = (why: CallEnd) => {
    if (over) return;
    over = true;
    clearInterval(tick);
    clearInterval(ring);
    clearTimeout(giveUp);
    removeEventListener("pagehide", leave);
    mic?.getTracks().forEach((t) => t.stop());
    socket?.close(1000);
    void lock?.release().catch(() => {});
    void ctx.close().catch(() => {});
    onEnd(why, view);
  };
  const leave = () => end("you");
  addEventListener("pagehide", leave);

  const send = (input: object) => {
    if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify({ realtimeInput: input }));
  };

  // ───────────── the robot's voice
  let voice = ctx.createGain(); // one per answer, so that an answer can be cut off softly
  voice.connect(robotMeter);
  let until = 0; // when the sound that is already lined up ends
  const playing = new Set<AudioBufferSourceNode>();
  let answering = false;
  let quiet = 0;
  const play = (data: string) => {
    const s = samples(data);
    if (!s.length) return;
    const buffer = ctx.createBuffer(1, s.length, 24_000);
    buffer.copyToChannel(s, 0);
    const node = ctx.createBufferSource();
    node.buffer = buffer;
    node.connect(voice);
    // after a gap it waits a moment, so that the next pieces are there before they are needed
    if (until < ctx.currentTime) until = ctx.currentTime + 0.08;
    node.start(until);
    until += buffer.duration;
    playing.add(node);
    node.onended = () => {
      playing.delete(node);
      if (!playing.size) show({ talking: false });
    };
    if (!view.talking) show({ talking: true });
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
    until = 0;
    voice = ctx.createGain();
    voice.connect(robotMeter);
    setTimeout(() => old.disconnect(), 200);
    show({ talking: false });
  };

  /** Two soft notes, until the robot picks up. */
  const beep = () => {
    [620, 780].forEach((hz, i) => {
      const t = ctx.currentTime + i * 0.17, tone = ctx.createOscillator(), g = ctx.createGain();
      tone.frequency.value = hz;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.03);
      g.gain.linearRampToValueAtTime(0, t + 0.15);
      tone.connect(g).connect(ctx.destination);
      tone.start(t);
      tone.stop(t + 0.16);
    });
  };

  const pickUp = () => {
    clearTimeout(giveUp);
    clearInterval(ring);
    const worklet = new AudioWorkletNode(ctx, "robot-mic", { numberOfOutputs: 0 });
    worklet.port.onmessage = (e: MessageEvent<ArrayBuffer>) => send({ audio: { data: base64(e.data), mimeType: "audio/pcm;rate=16000" } });
    const source = ctx.createMediaStreamSource(mic!);
    source.connect(worklet);
    source.connect(micMeter);
    show({ state: "live" });
    const bangla = /^bn\b/i.test(navigator.language);
    send({ text: `${NOTE} the call has started. ${bangla ? "In Bangla, in ten words or fewer, say hi, that you are Safayat's robot, and ask what they would like to know." : `Say just this: "Hi, I'm Safayat's robot! Ask me anything, in English or Bangla."`}` });

    const began = Date.now();
    let warned = false;
    tick = setInterval(() => {
      const seconds = Math.round((Date.now() - began) / 1000);
      const left = MINUTES * 60 - seconds;
      quiet = playing.size ? 0 : quiet + 1;
      if (left <= 0) return end("time");
      if (quiet > (view.muted ? 110 : 45)) return end("quiet");
      if (left <= 30 && !warned) {
        warned = true;
        send({ text: `${NOTE} the call ends in about twenty seconds. Say so kindly in one sentence, and that they can call again or write in the chat.` });
      }
      show({ seconds });
    }, 1000);
  };

  const hear = (m: FromGoogle) => {
    if (m.setupComplete && view.state !== "live") pickUp();
    const c = m.serverContent;
    if (!c) return;
    if (c.interrupted) {
      answering = false;
      stopTalking();
    }
    if (c.inputTranscription?.text) {
      quiet = 0;
      show({ lines: addWords(view.lines, "user", c.inputTranscription.text, answering) });
    }
    if (c.outputTranscription?.text) {
      const words = c.outputTranscription.text.normalize("NFC").replaceAll("সাফায়েত".normalize("NFC"), "সাফায়াত".normalize("NFC")).replace(/\s*—\s*/g, ", ");
      show({ lines: addWords(view.lines, "bot", words, answering) });
      answering = true;
    }
    for (const p of c.modelTurn?.parts ?? []) if (p.inlineData?.data) play(p.inlineData.data);
    if (c.turnComplete) answering = false;
  };

  const connect = async () => {
    try {
      mic = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) {
      return end(e instanceof DOMException && (e.name === "NotAllowedError" || e.name === "SecurityError") ? "blocked" : "noMic");
    }
    // hung up while the browser was asking
    if (over) return mic.getTracks().forEach((t) => t.stop());
    mic.getAudioTracks()[0]?.addEventListener("ended", () => end("noMic"));
    void ctx.resume();
    show({ state: "calling" });
    beep();
    ring = setInterval(beep, 1900);
    giveUp = setTimeout(() => end("down"), 20_000);
    // a phone that goes dark in the middle of a call would cut it off
    navigator.wakeLock?.request("screen").then((l) => (over ? void l.release() : (lock = l)), () => {});

    const [res] = await Promise.all([fetch("/api/bot/call", { method: "POST" }), ctx.audioWorklet.addModule("/robot-mic.js")]);
    if (!res.ok) return end(res.status === 429 ? "busy" : "down");
    const { pass, model } = (await res.json()) as { pass: string; model: string };
    if (over) return;
    socket = new WebSocket(SOCKET + encodeURIComponent(pass));
    socket.binaryType = "arraybuffer";
    // the rest of the setup is fixed inside the pass
    socket.onopen = () => socket?.send(JSON.stringify({ setup: { model } }));
    socket.onmessage = (e: MessageEvent<string | ArrayBuffer>) => {
      if (over) return;
      let m: FromGoogle;
      try {
        m = JSON.parse(typeof e.data === "string" ? e.data : new TextDecoder().decode(e.data));
      } catch {
        return;
      }
      hear(m);
    };
    socket.onclose = (e) => {
      if (over) return;
      console.warn(`call: Google closed the line (${e.code}) ${e.reason}`);
      end(/quota|exhausted|limit/i.test(e.reason) ? "busy" : view.state === "live" ? "line" : "down");
    };
  };
  connect().catch(() => end("down"));

  return {
    hangUp: () => end("you"),
    mute: (on) => {
      mic?.getAudioTracks().forEach((t) => (t.enabled = !on));
      if (!on) quiet = 0;
      show({ muted: on });
    },
    levels: (bars) => (view.talking ? robotMeter : micMeter).getByteFrequencyData(bars),
  };
}
