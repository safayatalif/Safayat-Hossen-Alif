"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { offsetOf, type SxItem } from "./Sx";

const DELAY = 5400;
const TURN = 1150;
const SLATS = 8;
/** how far the last slat starts behind the first one, as a share of the whole turn */
const LAG = 0.55;
const vars = (o: Record<string, string | number>) => o as CSSProperties;
const pad = (i: number) => String(i + 1).padStart(2, "0");
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Turn = { from: number; to: number; dir: 1 | -1; hand: boolean };

/**
 * Selected work on a roadside billboard. The picture is cut into upright slats, and each slat is a prism with
 * the next project on its side: they turn one after another until the new picture is complete.
 * Drag or swipe and the slats turn with the hand. The names sit on a wheel beside it, a press on one goes there.
 */
export function Billboard({ items }: { items: SxItem[] }) {
  const n = items.length;
  /** the project that is chosen, the picture that is on the board, and the turn between the two */
  const [on, setOn] = useState(0);
  const [shown, setShown] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [seen, setSeen] = useState(false);
  const [near, setNear] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const slats = useRef<HTMLSpanElement>(null);
  const base = useRef<HTMLImageElement>(null);
  const k = useRef(0);
  const raf = useRef(0);
  const drag = useRef<{ x: number; dx: number; w: number } | null>(null);
  const moved = useRef(false);
  /** the turn the hand is making, known at once, before React has drawn it */
  const mine = useRef<Turn | null>(null);
  const go = useCallback((i: number) => setOn(((i % n) + n) % n), [n]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.intersectionRatio > 0.25);
      if (e.isIntersecting) setNear(true);
    }, { threshold: [0, 0.25, 0.3] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /** the pictures on both sides are fetched early, so a turn never shows an empty slat */
  useEffect(() => {
    if (!near) return;
    for (const d of [1, -1]) new Image().src = items[(on + d + n) % n].img;
  }, [near, on, items, n]);

  useEffect(() => {
    if (held || stopped || !seen || turn || calm()) return;
    const t = setTimeout(() => go(on + 1), DELAY);
    return () => clearTimeout(t);
  }, [on, held, stopped, seen, turn, go]);

  /** turn every slat to where it is at v, from 0 (old picture) to 1 (new picture) */
  const paint = useCallback((v: number, dir: 1 | -1) => {
    k.current = v;
    const all = slats.current?.children;
    if (!all) return;
    for (let i = 0; i < all.length; i++) {
      const late = (dir > 0 ? i : all.length - 1 - i) / (all.length - 1);
      let t = Math.max(0, Math.min(1, v * (1 + LAG) - LAG * late));
      t = t * t * (3 - 2 * t);
      const s = (all[i] as HTMLElement).style;
      s.setProperty("--a", `${(-90 * dir * t).toFixed(2)}deg`);
      s.setProperty("--s", t.toFixed(3));
    }
  }, []);

  /** play the rest of the turn, forwards to the new picture or back to the old one */
  const play = useCallback((t: Turn, end: 0 | 1) => {
    cancelAnimationFrame(raf.current);
    const from = k.current, ms = Math.max(220, TURN * Math.abs(end - from)), t0 = performance.now();
    const step = (now: number) => {
      const q = Math.max(0, Math.min(1, (now - t0) / ms));
      paint(from + (end - from) * q, t.dir);
      if (q < 1) raf.current = requestAnimationFrame(step);
      else if (end) setShown(t.to);
      else setTurn(null);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  // another project was chosen: wait for its picture, then start to turn
  useEffect(() => {
    if (turn || on === shown) return;
    if (calm()) {
      setShown(on);
      return;
    }
    let live = true;
    const img = new Image();
    img.src = items[on].img;
    img.decode().catch(() => {}).then(() => {
      if (live) setTurn({ from: shown, to: on, dir: offsetOf(on, shown, n) > 0 ? 1 : -1, hand: false });
    });
    return () => { live = false; };
  }, [on, shown, turn, items, n]);

  useEffect(() => {
    if (!turn) return;
    if (!turn.hand) {
      k.current = 0;
      raf.current = requestAnimationFrame(() => play(turn, 1));
    }
    return () => cancelAnimationFrame(raf.current);
  }, [turn, play]);

  // the new picture is complete: put it under the slats first, then take the slats away
  useEffect(() => {
    if (!turn || turn.to !== shown) return;
    let live = true;
    const off = () => requestAnimationFrame(() => live && setTurn(null));
    (base.current?.decode() ?? Promise.resolve()).catch(() => {}).then(off);
    return () => { live = false; };
  }, [shown, turn]);

  const pull = (dx: number, w: number) => {
    if (calm() || (turn && !mine.current)) return;
    const dir = dx < 0 ? 1 : -1;
    const v = Math.min(1, Math.abs(dx) / (w * 0.75));
    if (mine.current?.dir !== dir) {
      k.current = 0;
      mine.current = { from: shown, to: (shown + dir + n) % n, dir, hand: true };
      setTurn(mine.current);
    } else paint(v, dir);
  };
  const release = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (!moved.current) return;
    const t = mine.current;
    mine.current = null;
    if (t) {
      const yes = Math.abs(d.dx) > d.w * 0.15;
      if (yes) setOn(t.to);
      play(t, yes ? 1 : 0);
    } else if (Math.abs(d.dx) > d.w * 0.12) go(on + (d.dx < 0 ? 1 : -1));
  };

  const cur = items[on];
  return (
    <div
      ref={box}
      className={`bl${held || stopped || !seen ? " paused" : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      style={vars({ "--t": `${DELAY + TURN + 150}ms` })}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(on - 1);
        if (e.key === "ArrowRight") go(on + 1);
      }}
    >
      <ol className="bl-wheel">
        {items.map((it, i) => {
          const o = offsetOf(i, on, n), a = Math.abs(o);
          return (
            <li key={it.key} className={a > 2 ? "far" : undefined} style={vars({ "--o": o, "--f": Math.min(a, 3) })}>
              <button type="button" aria-pressed={i === on} tabIndex={a > 2 ? -1 : 0} onClick={() => go(i)}>
                <i>{pad(i)}</i>
                <span>{it.title}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="bl-foot">
        <span className="bl-fill" aria-hidden="true"><i key={cur.key} /></span>
        <p className="bl-sub" key={cur.key} aria-live={held || stopped ? "polite" : "off"}>
          {cur.org ? `${cur.org} · ` : ""}{cur.sub}
        </p>
        <div className="bl-acts">
          <Link className="link-arrow" href={cur.href} aria-label={`See ${cur.title}`}>
            See the project <Icon name="arrowUpRight" />
          </Link>
          <button type="button" className="cx-nav" aria-label="Previous" onClick={() => go(on - 1)}><Icon name="chevronLeft" /></button>
          <button type="button" className="cx-play" aria-label={stopped ? "Play slides" : "Pause slides"} onClick={() => setStopped((s) => !s)}>
            <Icon name={stopped ? "play" : "pause"} />
          </button>
          <button type="button" className="cx-nav" aria-label="Next" onClick={() => go(on + 1)}><Icon name="chevronRight" /></button>
        </div>
      </div>

      <div className="bl-sign">
        <span className="bl-lamps" aria-hidden="true"><i /><i /><i /></span>
        <Link
          className="bl-board"
          href={cur.href}
          aria-label={`${cur.title}, ${cur.sub}`}
          draggable={false}
          onClick={(e) => moved.current && e.preventDefault()}
          onPointerDown={(e) => {
            moved.current = false;
            drag.current = { x: e.clientX, dx: 0, w: e.currentTarget.clientWidth };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            d.dx = e.clientX - d.x;
            if (!moved.current && Math.abs(d.dx) < 6) return;
            moved.current = true;
            pull(d.dx, d.w);
          }}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={base} src={items[shown].img} alt={items[shown].alt} width={1280} height={800} decoding="async" draggable={false} />
          {turn && (
            <span className="bl-slats" ref={slats} key={`${turn.to}${turn.dir}`} aria-hidden="true">
              {Array.from({ length: SLATS }, (_, i) => (
                <span key={i} style={vars({ "--i": i, "--d": turn.dir })}>
                  <i style={{ backgroundImage: `url(${items[turn.from].img})` }} />
                  <i style={{ backgroundImage: `url(${items[turn.to].img})` }} />
                </span>
              ))}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}
