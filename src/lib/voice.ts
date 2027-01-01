/**
 * The browser's own voice, shared by the robot and the article player. Only one of them speaks at a time:
 * whoever starts takes the voice, and the other one is told through onLost.
 */
export type Speaker = "robot" | "article";
export type Speech = {
  text: string;
  lang: "en" | "bn";
  rate?: number;
  pitch?: number;
  onStart?: () => void;
  onEnd?: () => void;
  /** the browser could not speak */
  onFail?: () => void;
  /** somebody else took the voice, or the browser cut it off */
  onLost?: () => void;
};

const synth = () => (typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null);

/** Joke voices that come first in the list on Apple devices. */
const ODD = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;
const score = (v: SpeechSynthesisVoice) =>
  (ODD.test(v.name) ? -50 : 0) + (/natural|neural|premium|enhanced/i.test(v.name) ? 12 : 0) + (v.default ? 10 : 0) + (/^(google|samantha|daniel|karen|moira)/i.test(v.name) ? 4 : 0) + (/^en[-_]us/i.test(v.lang) ? 1 : 0);

/** The best voice this browser has for a language, or null. Asking also makes the browser load its list. */
export function voiceFor(lang: Speech["lang"]): SpeechSynthesisVoice | null {
  const all = (synth()?.getVoices() ?? []).filter((v) => new RegExp(`^${lang}\\b`, "i").test(v.lang.replace("_", "-")));
  return all.length ? all.reduce((a, b) => (score(b) > score(a) ? b : a)) : null;
}

// the utterance is kept here on purpose: Chrome forgets one that nothing holds on to, and then never says it ended
let now: { who: Speaker; speech: Speech; u: SpeechSynthesisUtterance } | null = null;
let turn = 0;
let watch: ReturnType<typeof setInterval> | undefined;
let wait: ReturnType<typeof setTimeout> | undefined;

const release = () => {
  turn++;
  now = null;
  clearInterval(watch);
  clearTimeout(wait);
};

export const isSaying = (who: Speaker) => now?.who === who;

/** Stops this speaker. Does nothing while the other one is speaking. */
export function hush(who: Speaker) {
  if (now?.who !== who) return;
  release();
  synth()?.cancel();
}

/** Stops whoever is speaking and tells them, for a call that needs the speaker to itself. */
export function hushAll() {
  const before = now;
  if (!before) return;
  release();
  synth()?.cancel();
  before.speech.onLost?.();
}

export function say(who: Speaker, speech: Speech) {
  const s = synth();
  if (!s) return speech.onFail?.();
  const before = now;
  release();
  const mine = turn;
  const over = (how: "onEnd" | "onFail" | "onLost") => {
    if (mine !== turn) return;
    release();
    if (how !== "onEnd") s.cancel();
    speech[how]?.();
  };

  const u = new SpeechSynthesisUtterance(speech.text);
  const v = voiceFor(speech.lang);
  if (v) u.voice = v;
  u.lang = v?.lang ?? (speech.lang === "bn" ? "bn-BD" : "en-US");
  u.rate = speech.rate ?? 1;
  u.pitch = speech.pitch ?? 1;
  let started = false;
  u.onstart = () => {
    if (mine !== turn) return;
    started = true;
    speech.onStart?.();
  };
  u.onend = () => over("onEnd");
  u.onerror = (e) => over(e.error === "canceled" || e.error === "interrupted" ? "onLost" : "onFail");
  now = { who, speech, u };

  const go = () => {
    if (mine !== turn) return;
    s.speak(u);
    // some browsers go quiet without saying so
    let quiet = 0, seconds = 0;
    watch = setInterval(() => {
      seconds++;
      quiet = s.speaking || s.pending ? 0 : quiet + 1;
      if (!started && seconds >= 8) over("onFail");
      else if (started && quiet >= 2) over("onEnd");
    }, 1000);
  };
  // the first words must start inside the tap itself (iPhone); straight after a cancel some browsers swallow them
  if (s.speaking || s.pending) {
    s.cancel();
    wait = setTimeout(go, 80);
  } else go();
  if (before && before.who !== who) before.speech.onLost?.();
}
