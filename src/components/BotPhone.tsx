"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hushAll } from "@/lib/voice";
import { startCall, type Call, type CallEnd, type CallLine, type CallMood, type CallView } from "@/lib/call";
import { Bot } from "./Bot";
import { Icon } from "./icons";
import { Wordmark } from "./LogoMark";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const WHY: Record<CallEnd, string> = {
  you: "Thanks for the call.",
  bye: "Thanks for the call.",
  time: "Five minutes is the most for one call. Call again, or write the rest.",
  quiet: "It got quiet, so I hung up. Call again any time.",
  line: "The line dropped and didn't come back. Call again, or write to me.",
  busy: "I've had all the calls I can take today. Write to me and I'll answer.",
  down: "I couldn't pick up just now. Try again, or write to me.",
  off: "I can't take calls where you are. Write to me and I'll answer.",
  blocked: "Your browser blocks the microphone for this site. Allow it beside the web address, then call again.",
  noMic: "I couldn't find a microphone. Write to me and I'll answer.",
};
const NO_REDIAL: CallEnd[] = ["busy", "off"];

const NOW: Record<CallMood, string> = {
  ask: "Allow your microphone",
  dial: "Calling…",
  back: "The line dropped, calling back…",
  listen: "Listening",
  hear: "Listening",
  think: "Thinking",
  talk: "Talking",
};

/** The robot's smile, opened by the voice: round and small for "oo", wide for "ee", and exactly the drawn smile when closed. */
const SMILE = "M88 104 Q100 112 112 104";
export const lips = (open: number, wide: number) => {
  if (open < 0.04) return SMILE;
  const w = 12 + open * (wide * 11 - 5), n = (v: number) => v.toFixed(1);
  return `M${n(100 - w)} 104 Q100 ${n(112 - open * 17)} ${n(100 + w)} 104 Q100 ${n(112 + open * 12)} ${n(100 - w)} 104 Z`;
};

/** The line the robot stands behind: 1000 units over `wide` pixels, level at 24. `high` is how far the sound lifts it, `t` seconds make it travel. */
export const ripple = (high: number, t: number, wide: number) => {
  let d = "";
  for (let x = 0; x <= 1000; x += 10) {
    const px = (x * wide) / 1000, u = (x - 500) / 500, near = (1 - u * u) ** 3;
    const y = 24 + high * near * (0.62 * Math.sin(px / 42 - t * 5.2) + 0.38 * Math.sin(px / 24 + t * 3.7));
    d += `${x ? "L" : "M"}${x} ${y.toFixed(1)}`;
  }
  return d;
};

/**
 * The robot, face to face: it comes up from where it stood and asks whether to call or to chat. On a call it looks at the visitor,
 * listens, thinks, and moves its mouth with the sound of its own voice. The line in front of it moves with whoever is speaking. The microphone is asked for only once Call is pressed, and
 * taking this off the page ends the call, so it is never on without it.
 */
export function BotPhone({ ring, callable, onDone, onLeave }: {
  /** Call was pressed already: start with the call */
  ring: boolean;
  /** whether calls work for this visitor; null while that is being asked */
  callable: boolean | null;
  /** to the chat, with what was said */
  onDone: (lines: CallLine[]) => void;
  onLeave: () => void;
}) {
  /** which call this is; 0 before the first one, while the visitor picks */
  const [round, setRound] = useState(ring ? 1 : 0);
  const [view, setView] = useState<CallView | null>(null);
  const [over, setOver] = useState<CallEnd | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const call = useRef<Call | null>(null);
  const words = useRef<HTMLParagraphElement>(null);
  /** how high the line in front of the robot moves now */
  const high = useRef(0);
  /** what was said in earlier rounds, when the visitor calls again from here */
  const before = useRef<CallLine[]>([]);

  useEffect(() => {
    const d = box.current!, from = document.querySelector(".bb-btn")?.getBoundingClientRect();
    d.showModal();
    d.focus({ preventScroll: true });
    const face = d.querySelector<HTMLElement>(".cs-face")!;
    if (from?.width) {
      d.style.setProperty("--fx", `${from.left + from.width / 2 - face.offsetLeft - face.offsetWidth / 2}px`);
      d.style.setProperty("--fy", `${from.top + from.height / 2 - face.offsetTop - face.offsetHeight / 2}px`);
    }
    document.documentElement.classList.add("calling");
    return () => {
      d.close();
      document.documentElement.classList.remove("calling");
    };
  }, []);

  useEffect(() => {
    if (!round) return;
    let here = true;
    hushAll();
    box.current!.querySelector<HTMLElement>(".cs-end")?.focus({ preventScroll: true });
    const line = startCall(
      (v) => here && setView(v),
      (why, v) => {
        if (!here) return;
        setView(v);
        setOver(why);
      },
    );
    call.current = line;
    return () => {
      here = false;
      line.hangUp();
    };
  }, [round]);

  const mood = over ? "over" : round ? (view?.mood ?? "ask") : "pick";
  const last = view?.lines.at(-1);
  const on = !over && !["pick", "ask", "dial"].includes(mood);

  // the line in front of the robot: a slow ripple at rest, higher with the voice that is heard
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = box.current!, [ground, line] = d.querySelectorAll(".cs-line path");
    const rest = { pick: 2.5, ask: 2, dial: 4, back: 4, listen: 2, hear: 2, think: 3.5, talk: 2, over: 0 }[mood];
    let raf = 0;
    const draw = (now: number) => {
      const loud = on ? Number(d.style.getPropertyValue("--loud")) || 0 : 0;
      high.current += (rest + loud * 15 - high.current) * 0.14;
      const path = ripple(high.current, now / 1000, d.clientWidth);
      line.setAttribute("d", path);
      ground.setAttribute("d", `${path}V90H0Z`);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mood, on]);

  // the face: the mouth, the ears and the words follow the sound itself
  useEffect(() => {
    if (!on) return;
    const d = box.current!, mouth = d.querySelector(".b-smile")!, sound = new Uint8Array(256);
    let raf = 0, shut = true;
    const follow = () => {
      const c = call.current!, { open, wide } = c.mouth();
      if (open > 0.04 || !shut) mouth.setAttribute("d", lips(open, wide));
      shut = open <= 0.04;
      c.levels(sound);
      let loud = 0;
      for (let i = 3; i < 43; i++) loud += sound[i];
      d.style.setProperty("--loud", Math.min(1, loud / 40 / 150).toFixed(2));
      d.style.setProperty("--open", open.toFixed(2));
      const spans = words.current?.children;
      if (spans?.length && words.current!.dataset.who === "bot") {
        const n = Math.ceil(c.said() * spans.length);
        for (let i = 0; i < spans.length; i++) spans[i].classList.toggle("on", i < n);
        const now = spans[Math.max(0, n - 1)] as HTMLElement;
        words.current!.scrollTop = now.offsetTop - words.current!.clientHeight + now.offsetHeight * 2;
      }
      raf = requestAnimationFrame(follow);
    };
    follow();
    return () => {
      cancelAnimationFrame(raf);
      mouth.setAttribute("d", SMILE);
      d.style.removeProperty("--loud");
      d.style.removeProperty("--open");
    };
  }, [on]);

  // nobody stares without a break: now and then the eyes move a little and come back
  useEffect(() => {
    if ((!on && round) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = box.current!;
    let t: ReturnType<typeof setTimeout>;
    const glance = (away: boolean) => {
      d.style.setProperty("--lx", away ? (Math.random() * 1.2 - 0.6).toFixed(2) : "0");
      d.style.setProperty("--ly", away ? (Math.random() * 0.8 - 0.3).toFixed(2) : "0");
      t = setTimeout(glance, away ? 500 + Math.random() * 500 : 2200 + Math.random() * 2600, !away);
    };
    glance(false);
    return () => clearTimeout(t);
  }, [on, round]);

  const close = () => onDone([...before.current, ...(view?.lines ?? [])]);
  /** back to the page; what was said waits in the chat */
  const leave = () => {
    close();
    onLeave();
  };
  const again = () => {
    before.current = [...before.current, ...(view?.lines ?? [])];
    setOver(null);
    setView(null);
    setRound(round + 1);
  };

  const caption = !round ? (
    <>
      <h2 className="cs-hi">{callable === false ? "Hi! What can I tell you?" : "Hi! Call or chat?"}</h2>
      <p className="cs-hint">Ask me about the work, the skills or your project.</p>
    </>
  ) : over ? (
    <p className="cs-words">{WHY[over]}</p>
  ) : mood === "ask" || (mood === "dial" && !last) ? (
    <p className="cs-hint">
      Your voice goes to Google, which answers and may use it. This site keeps no recording. <a href="/privacy#call" target="_blank">Privacy</a>
    </p>
  ) : view?.deaf ? (
    <p className="cs-words">I can&apos;t hear anything from you. Is your microphone switched on?</p>
  ) : last ? (
    <p className="cs-words" ref={words} data-who={last.role} key={view!.lines.length}>
      {(last.text.match(/\S+\s*/g) ?? []).map((w, i) => <span key={i}>{w}</span>)}
    </p>
  ) : null;

  return (
    <dialog
      ref={box}
      className="cs"
      data-mood={mood}
      tabIndex={-1}
      data-muted={view?.muted && !over ? "" : undefined}
      aria-label={round ? "Call with Safayat's robot" : "Safayat's robot"}
      onCancel={(e) => {
        e.preventDefault();
        if (!round) leave();
        else if (over) close();
        else call.current?.hangUp();
      }}
      onKeyDown={(e) => e.stopPropagation()}
    >
      <div className="cs-top">
        <Wordmark />
        {(!round || over) && <button type="button" className="cs-x" aria-label="Close" title="Close" onClick={leave}><Icon name="x" /></button>}
      </div>
      <div className="cs-stage">
        <div className="cs-face"><Bot /></div>
        <svg className="cs-line" viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cs-ground" x1="0" y1="0" x2="0" y2="1"><stop offset=".2" /><stop offset="1" /></linearGradient>
            <linearGradient id="cs-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0"><stop /><stop offset=".3" /><stop offset=".7" /><stop offset="1" /></linearGradient>
          </defs>
          <path fill="url(#cs-ground)" d="M0 24H1000V90H0Z" />
          <path fill="none" stroke="url(#cs-stroke)" vectorEffect="non-scaling-stroke" d="M0 24H1000" />
        </svg>
      </div>
      <div className="cs-text">
        <p className="cs-now">
          <span role="status">{!round ? "" : over ? "Call ended" : view?.muted ? "You're muted" : NOW[mood as CallMood]}</span>
          {!!view?.seconds && <time aria-label="Length of the call">{clock(view.seconds)}</time>}
        </p>
        {caption}
        {!!over && !!view?.pages.length && (
          <p className="cs-links">{view.pages.map((p) => <Link key={p.href} href={p.href} onClick={leave}>{p.name} <Icon name="arrowRight" /></Link>)}</p>
        )}
      </div>
      {!round ? (
        <div className="cs-keys cs-pick">
          {callable !== false && (
            <button type="button" className="cs-go" key="call" disabled={!callable} onClick={again}><Icon name="phone" />Call</button>
          )}
          <button type="button" className={callable === false ? "cs-go" : undefined} key="chat" onClick={close}><Icon name="chat" />Chat</button>
        </div>
      ) : over ? (
        <div className="cs-keys">
          {!NO_REDIAL.includes(over) && (
            <button type="button" className="cs-go" key="again" autoFocus onClick={again}><Icon name="phone" />Call again</button>
          )}
          <button type="button" className={NO_REDIAL.includes(over) ? "cs-go" : undefined} key="chat" autoFocus={NO_REDIAL.includes(over)} onClick={close}><Icon name="chat" />Chat</button>
        </div>
      ) : (
        <div className="cs-keys cs-live">
          <button type="button" aria-pressed={!!view?.muted} aria-label="Mute" title={view?.muted ? "Unmute" : "Mute"} disabled={!on} onClick={() => call.current?.mute(!view?.muted)}>
            <Icon name={view?.muted ? "micOff" : "mic"} />
          </button>
          <button type="button" className="cs-end" onClick={() => call.current?.hangUp()}><Icon name="hangUp" />End call</button>
          <button type="button" aria-label="End the call and go to the chat" title="Chat" onClick={close}><Icon name="chat" /></button>
        </div>
      )}
    </dialog>
  );
}
