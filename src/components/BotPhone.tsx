"use client";

import { useEffect, useRef, useState } from "react";
import { startCall, type Call, type CallEnd, type CallLine, type CallView } from "@/lib/call";
import { Icon } from "./icons";

const BARS = 27;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const WHY: Record<CallEnd, string> = {
  you: "Call ended.",
  time: "Five minutes is the most for one call. Call again, or ask the rest here.",
  quiet: "It got quiet, so I hung up. Call again any time.",
  line: "The line dropped. Call again, or type here.",
  busy: "I've had too many calls for now. Type here and I'll answer.",
  down: "I couldn't pick up just now. Try again, or type here.",
  blocked: "Your browser blocks the microphone for this site. Allow it beside the web address, then call again.",
  noMic: "I couldn't find a microphone. Type here and I'll answer.",
};

/**
 * The robot's speech bubble during a call: what is being said, a wave that follows the two voices, and the buttons to mute and
 * hang up. Taking it off the page ends the call, so the microphone is never on without it.
 */
export function BotPhone({ onEnd }: { onEnd: (lines: CallLine[], note: string) => void }) {
  const [view, setView] = useState<CallView | null>(null);
  const call = useRef<Call | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  const hang = useRef<HTMLButtonElement>(null);
  const done = useRef(onEnd);
  done.current = onEnd;

  useEffect(() => {
    let here = true;
    const line = startCall(
      (v) => here && setView(v),
      (why, v) => here && done.current(v.lines, v.seconds && why === "you" ? `Call ended after ${clock(v.seconds)}.` : WHY[why]),
    );
    call.current = line;
    hang.current?.focus({ preventScroll: true });
    return () => {
      here = false;
      line.hangUp();
    };
  }, []);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [view?.lines]);

  // the wave and the robot's mouth follow the sound itself
  useEffect(() => {
    if (view?.state !== "live") return;
    const sound = new Uint8Array(256), bars = [...wave.current!.children] as HTMLElement[];
    const robot = document.querySelector<HTMLElement>(".bb");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const follow = () => {
      call.current?.levels(sound);
      let loud = 0;
      bars.forEach((b, i) => {
        // low tones in the middle, higher ones towards both ends
        const v = sound[2 + Math.abs(i - (BARS - 1) / 2) * 3] / 255;
        loud += v;
        b.style.transform = `scaleY(${(0.08 + v * 0.92).toFixed(3)})`;
      });
      robot?.style.setProperty("--open", Math.min(1, (loud / BARS) * 2.2).toFixed(2));
      raf = requestAnimationFrame(follow);
    };
    if (!still) follow();
    return () => {
      cancelAnimationFrame(raf);
      robot?.style.removeProperty("--open");
    };
  }, [view?.state]);

  const state = !view || view.state === "asking" ? "Allow your microphone" : view.state === "calling" ? "Calling…" : view.talking ? "Talking" : view.muted ? "You're muted" : "Listening";
  const who = view?.state !== "live" ? "wait" : view.talking ? "bot" : view.muted ? "off" : "you";

  return (
    <div className="bp" data-who={who}>
      <p className="bp-top">
        <i aria-hidden="true" />
        <span role="status">{state}</span>
        {view?.state === "live" && <time aria-label="Length of the call">{clock(view.seconds)}</time>}
      </p>
      <div className="bc-log bp-log" ref={log} tabIndex={0} role="log" aria-label="What is being said">
        {!view?.lines.length && (
          <p className="bp-hint">
            {view?.state === "live"
              ? "Just talk, in English or Bangla. You can cut in while I'm speaking."
              : <>Your voice goes to Google, which answers and may use it. This site keeps no recording. <a href="/privacy#call" target="_blank">Privacy</a></>}
          </p>
        )}
        {view?.lines.map((l, i) => <p key={i} className={l.role === "user" ? "bc-u" : "bc-b"}>{l.text}</p>)}
      </div>
      <div className="bp-wave" ref={wave} aria-hidden="true">
        {Array.from({ length: BARS }, (_, i) => <i key={i} style={{ animationDelay: `${Math.abs(i - (BARS - 1) / 2) * 0.07}s` }} />)}
      </div>
      <div className="bp-keys">
        <button type="button" aria-pressed={!!view?.muted} disabled={view?.state !== "live"} onClick={() => call.current?.mute(!view?.muted)}>
          <span><Icon name={view?.muted ? "micOff" : "mic"} /></span>
          {view?.muted ? "Unmute" : "Mute"}
        </button>
        <button type="button" className="bp-end" ref={hang} onClick={() => call.current?.hangUp()}>
          <span><Icon name="hangUp" /></span>
          End call
        </button>
      </div>
    </div>
  );
}
