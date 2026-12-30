"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { minutes, noteFor, piecesOf, sayable, wordCount } from "@/lib/listen";
import { hush, say, voiceFor } from "@/lib/voice";
import { Icon } from "./icons";

/** One thing the voice says: a sentence, or a few words in place of code, a table or a drawing. */
type Line = { el: HTMLElement; block: number; start: number; end: number; say: string; words: number; part: string };
type State = "off" | "play" | "hold";

const RATES = [1, 1.25, 1.5, 1.75, 0.8];
const SKIP = ".ex,.code,.tbl";
/** The parts of an article that are read, in the order of the page. Sources and the author are left out. */
const BLOCKS = `.a-head h1,.prose :is(p,h2,h3,li,blockquote,${SKIP})`;
const root = (el: Element) => (el.parentElement?.closest(`${SKIP},.a-src,.a-author`) || el.closest(".a-src,.a-author") ? null : el);

function readLines(main: Element): Line[] {
  const lines: Line[] = [];
  let block = 0, part = "";
  for (const el of main.querySelectorAll<HTMLElement>(BLOCKS)) {
    if (!root(el)) continue;
    const text = el.textContent ?? "";
    if (el.matches("h1,h2")) part = text;
    const add = (start: number, end: number, words: string) => lines.push({ el, block, start, end, say: words, words: wordCount(words), part });
    const before = lines.length;
    if (el.matches(".code")) add(0, 0, noteFor.code(el.querySelector("figcaption")?.textContent ?? ""));
    else if (el.matches(".tbl")) add(0, 0, noteFor.table([...el.querySelectorAll("thead th")].map((x) => x.textContent ?? "")));
    else if (el.matches(".ex")) add(0, 0, sayable(noteFor.drawing(el.querySelector(".ex-t")?.textContent ?? "")));
    else {
      const n = el.matches("ol>li") ? [...el.parentElement!.children].indexOf(el) + 1 : 0;
      piecesOf(text).forEach((p, i) => {
        const words = sayable(text.slice(p.start, p.end));
        add(p.start, p.end, `${n && !i ? `${n}. ` : ""}${words}${/[\p{L}\p{N}]$/u.test(words) ? "." : ""}`);
      });
    }
    if (lines.length > before) block++;
  }
  return lines;
}

/** The place of a sentence on the page. */
function rangeOf({ el, start, end }: Line): Range | null {
  if (end <= start) return null;
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const r = document.createRange();
  let at = 0, open = false;
  for (let n = walk.nextNode(); n; n = walk.nextNode()) {
    const len = n.textContent!.length;
    if (!open && start < at + len) {
      r.setStart(n, start - at);
      open = true;
    }
    if (open && end <= at + len) {
      r.setEnd(n, end - at);
      return r;
    }
    at += len;
  }
  return null;
}

const placeOf = (l: Line) => (rangeOf(l) ?? l.el).getBoundingClientRect();
const setLight = (r: Range | null) => {
  if (typeof Highlight === "undefined" || !CSS.highlights) return;
  if (r) CSS.highlights.set("reading", new Highlight(r));
  else CSS.highlights.delete("reading");
};

/** The button on the article's picture, and the player that stays at the bottom while an article is read aloud. */
export function Listen() {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<State>("off");
  const [pos, setPos] = useState(0);
  const [rate, setRate] = useState(1);
  const [failed, setFailed] = useState(false);
  const [total, setTotal] = useState(0);
  /** the play button beside the paragraph under the mouse */
  const [beside, setBeside] = useState<{ x: number; y: number; line: number } | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const lines = useRef<Line[]>([]);
  const at = useRef(0);
  const speed = useRef(1);
  const away = useRef(0);
  const stateNow = useRef<State>("off");
  stateNow.current = state;

  const mark = useCallback((l: Line | null) => {
    // an attribute, because a drawing writes its own class names again at every step
    document.querySelectorAll("[data-rd]").forEach((x) => x !== l?.el && x.removeAttribute("data-rd"));
    l?.el.setAttribute("data-rd", "");
    setLight(l && rangeOf(l));
  }, []);

  /** Brings a line into the comfortable part of the screen, unless it is there already. */
  const show = useCallback((l: Line) => {
    const b = placeOf(l), h = window.innerHeight;
    if (b.top >= 110 && b.bottom <= h - 130) return;
    const above = Math.max(100, Math.min(h * 0.3, h - 150 - b.height));
    window.scrollTo({ top: window.scrollY + b.top - above, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }, []);

  const stop = useCallback(() => {
    hush("article");
    mark(null);
    setState("off");
  }, [mark]);

  const play = useCallback((i: number, jump = false) => {
    const line = lines.current[i];
    if (!line) {
      at.current = 0;
      return stop();
    }
    // the page follows the voice, but not when the reader has scrolled somewhere else
    const old = placeOf(lines.current[at.current] ?? line);
    const follow = jump || (old.bottom > 0 && old.top < window.innerHeight);
    at.current = i;
    setPos(i);
    setState("play");
    setFailed(false);
    mark(line);
    if (follow) show(line);
    say("article", {
      lang: "en",
      text: line.say,
      rate: speed.current,
      onEnd: () => play(i + 1),
      onLost: () => setState("hold"),
      onFail: () => {
        stop();
        setFailed(true);
      },
    });
  }, [mark, show, stop]);

  const pause = () => {
    hush("article");
    setState("hold");
  };
  const toggle = () => (state === "play" ? pause() : play(state === "hold" ? at.current : 0, state === "off"));

  /** One paragraph on, or back to the start of this one and then to the one before. */
  const skip = (by: 1 | -1) => {
    const all = lines.current, here = all[at.current];
    if (!here) return;
    const first = (b: number) => all.findIndex((l) => l.block === b);
    const to = by === 1 ? first(here.block + 1) : first(here.block) < at.current ? first(here.block) : first(Math.max(0, here.block - 1));
    if (to >= 0) play(to, true);
  };
  const faster = () => {
    speed.current = RATES[(RATES.indexOf(speed.current) + 1) % RATES.length];
    setRate(speed.current);
    if (state === "play") play(at.current);
  };

  // the button is there only when this browser has an English voice; many browsers load their list late
  useEffect(() => {
    const look = () => {
      if (!voiceFor("en")) return;
      if (!lines.current.length) {
        lines.current = readLines(document.querySelector("main.article")!);
        setTotal(lines.current.reduce((n, l) => n + l.words, 0));
      }
      setReady(lines.current.length > 0);
    };
    look();
    const later = [400, 1500, 4000].map((ms) => setTimeout(look, ms));
    window.speechSynthesis?.addEventListener?.("voiceschanged", look);
    const leave = () => stop();
    window.addEventListener("pagehide", leave);
    return () => {
      later.forEach(clearTimeout);
      window.speechSynthesis?.removeEventListener?.("voiceschanged", look);
      window.removeEventListener("pagehide", leave);
      hush("article");
      mark(null);
    };
  }, [mark, stop]);

  // start from a paragraph: a small button beside it with a mouse, a tap on it on a phone while the player is open
  useEffect(() => {
    const prose = document.querySelector<HTMLElement>(".prose");
    if (!ready || !prose) return;
    const lineAt = (t: EventTarget | null) => {
      for (let el = t as HTMLElement | null; el && el !== prose; el = el.parentElement) {
        const i = lines.current.findIndex((l) => l.el === el);
        if (i >= 0) return i;
      }
      return -1;
    };
    const over = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const i = lineAt(e.target);
      if (i < 0) return;
      clearTimeout(away.current);
      const b = lines.current[i].el.getBoundingClientRect(), left = prose.getBoundingClientRect().left;
      setBeside(left < 60 ? null : { x: left + window.scrollX - 52, y: b.top + window.scrollY, line: i });
    };
    const out = () => {
      clearTimeout(away.current);
      away.current = window.setTimeout(() => setBeside(null), 900);
    };
    const tap = (e: MouseEvent) => {
      if (stateNow.current === "off" || matchMedia("(hover:hover)").matches) return;
      if ((e.target as Element).closest(`a,button,${SKIP}`) || !getSelection()?.isCollapsed) return;
      const i = lineAt(e.target);
      if (i >= 0) play(i, true);
    };
    prose.addEventListener("pointerover", over);
    prose.addEventListener("pointerleave", out);
    prose.addEventListener("click", tap);
    return () => {
      clearTimeout(away.current);
      prose.removeEventListener("pointerover", over);
      prose.removeEventListener("pointerleave", out);
      prose.removeEventListener("click", tap);
    };
  }, [ready, play]);

  // the robot measures the screen again, because on a phone it walks on top of the player
  const open = state !== "off";
  useEffect(() => {
    if (!open) return;
    const again = () => window.dispatchEvent(new Event("resize"));
    again();
    return () => void setTimeout(again);
  }, [open]);

  // the picture moves with the voice
  useEffect(() => {
    const art = btn.current?.closest(".a-art");
    art?.classList.toggle("speaking", state === "play");
  }, [state]);

  if (!ready) return null;
  const line = lines.current[pos];
  const left = minutes(lines.current.slice(pos).reduce((n, l) => n + l.words, 0), rate);
  const word = state === "play" ? "Pause" : state === "hold" ? "Keep listening" : "Listen";

  return (
    <>
      <button ref={btn} type="button" className={`ln-go${state === "play" ? " on" : ""}`} onClick={toggle} aria-label={state === "off" ? `Listen to this article, about ${minutes(total)} minutes` : word}>
        <span className="ln-dot"><Icon name={state === "play" ? "pause" : "play"} /></span>
        <span>{word}</span>
        {state === "off" ? <small>{minutes(total)} min</small> : <Bars />}
      </button>
      {failed && <p className="ln-bad" role="status">Your browser&apos;s voice didn&apos;t start. Please try again.</p>}

      {beside && createPortal(
        <button
          type="button"
          className="ln-from"
          tabIndex={-1}
          aria-label="Listen from this paragraph"
          title="Listen from here"
          style={{ left: beside.x, top: beside.y }}
          onPointerEnter={() => clearTimeout(away.current)}
          onPointerLeave={() => setBeside(null)}
          onClick={() => play(beside.line, true)}
        >
          <Icon name="play" />
        </button>,
        document.body,
      )}

      {state !== "off" && line && createPortal(
        <div className={`ln${state === "play" ? " on" : ""}`} role="region" aria-label="Article player">
          <button type="button" className="ln-main" onClick={toggle} aria-label={state === "play" ? "Pause" : "Play"} style={{ "--p": (pos + 1) / lines.current.length } as CSSProperties}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" /><circle cx="24" cy="24" r="22" pathLength={1} /></svg>
            <Icon name={state === "play" ? "pause" : "play"} />
          </button>
          <button type="button" className="ln-ic" onClick={() => skip(-1)} aria-label="Previous paragraph"><Icon name="chevronLeft" /></button>
          <button type="button" className="ln-at" onClick={() => show(line)} title="Go to the sentence being read">
            <b>{line.part}</b>
            <span className={pos < 3 ? "tip" : undefined}><Bars /><u>{left} min left</u><em>Tap a paragraph to start there</em></span>
          </button>
          <button type="button" className="ln-ic" onClick={() => skip(1)} aria-label="Next paragraph"><Icon name="chevronRight" /></button>
          <button type="button" className="ln-rate" onClick={faster} aria-label={`Speed ${rate} times. Change speed`}>{rate}×</button>
          <button
            type="button"
            className="ln-ic"
            aria-label="Stop listening"
            onClick={() => {
              stop();
              btn.current?.focus({ preventScroll: true });
            }}
          >
            <Icon name="x" />
          </button>
        </div>,
        document.body,
      )}
    </>
  );
}

const Bars = () => <i className="ln-bars" aria-hidden="true"><i /><i /><i /><i /></i>;
