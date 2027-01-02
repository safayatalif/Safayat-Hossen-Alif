"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { hushAll } from "@/lib/voice";
import { startCall, type Call, type CallEnd, type CallLine, type CallMood, type CallView } from "@/lib/call";
import { Bot } from "./Bot";
import { Icon } from "./icons";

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

/**
 * The robot, face to face: it comes up from where it stood and asks whether to call or to chat. On a call it looks at the visitor,
 * listens, thinks, and moves its mouth with the sound of its own voice. The microphone is asked for only once Call is pressed, and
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

  // the face: the mouth, the halo and the words follow the sound itself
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
    <p className="cs-words">Hi! I&apos;m Safayat&apos;s robot. {callable === false ? "Ask me anything." : "Shall we talk or write?"}</p>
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
      <p className="cs-top">
        <b>Safayat&apos;s robot</b>
        <span>
          <span role="status">{!round ? "" : over ? "Call ended" : view?.muted ? "You're muted" : NOW[mood as CallMood]}</span>
          {!!view?.seconds && <time aria-label="Length of the call">{clock(view.seconds)}</time>}
        </span>
      </p>
      <div className="cs-face">
        <i className="cs-halo" aria-hidden="true" />
        <i className="cs-ring" aria-hidden="true" />
        <i className="cs-ring" aria-hidden="true" />
        <Bot />
      </div>
      <div className="cs-text">
        {caption}
        {!!over && !!view?.pages.length && (
          <p className="cs-links">{view.pages.map((p) => <Link key={p.href} href={p.href} onClick={leave}>{p.name} <Icon name="arrowRight" /></Link>)}</p>
        )}
      </div>
      {!round ? (
        <div className="cs-keys cs-pick">
          {callable !== false && (
            <button type="button" className="cs-go" key="call" disabled={!callable} onClick={again}><span><Icon name="phone" /></span>Call</button>
          )}
          <button type="button" className={callable === false ? "cs-go" : undefined} key="chat" onClick={close}><span><Icon name="chat" /></span>Chat</button>
          <button type="button" key="leave" onClick={leave}><span><Icon name="x" /></span>Close</button>
        </div>
      ) : over ? (
        <div className="cs-keys">
          {!NO_REDIAL.includes(over) && (
            <button type="button" className="cs-go" key="again" autoFocus onClick={again}><span><Icon name="phone" /></span>Call again</button>
          )}
          <button type="button" key="chat" autoFocus={NO_REDIAL.includes(over)} onClick={close}><span><Icon name="chat" /></span>Chat</button>
          <button type="button" key="leave" onClick={leave}><span><Icon name="x" /></span>Close</button>
        </div>
      ) : (
        <div className="cs-keys">
          <button type="button" aria-pressed={!!view?.muted} disabled={!on} onClick={() => call.current?.mute(!view?.muted)}>
            <span><Icon name={view?.muted ? "micOff" : "mic"} /></span>
            {view?.muted ? "Unmute" : "Mute"}
          </button>
          <button type="button" className="cs-end" onClick={() => call.current?.hangUp()}>
            <span><Icon name="hangUp" /></span>
            End call
          </button>
          <button type="button" onClick={close}><span><Icon name="chat" /></span>Chat</button>
        </div>
      )}
    </dialog>
  );
}
