"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { offsetOf, type SxItem } from "./Sx";

const DELAY = 4600;
const vars = (o: Record<string, string | number>) => o as CSSProperties;

/**
 * Live products as open browser windows standing on one floor, turned towards the one in front.
 * Its name stands behind it in outline. Drag or swipe and the windows follow the hand,
 * the row of small windows below jumps to any of them.
 */
export function LiveStage({ items }: { items: SxItem[] }) {
  const n = items.length;
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [seen, setSeen] = useState(false);
  /** the small pictures load once the slider has been near the screen */
  const [warm, setWarm] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; dx: number; w: number } | null>(null);
  const moved = useRef(false);
  const go = useCallback((i: number) => setOn(((i % n) + n) % n), [n]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.intersectionRatio > 0.25);
      if (e.isIntersecting) setWarm(true);
    }, { threshold: [0, 0.25, 0.3] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (held || stopped || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(on + 1), DELAY);
    return () => clearTimeout(t);
  }, [on, held, stopped, seen, go]);

  const pull = (d: number) => stage.current?.style.setProperty("--d", d.toFixed(3));
  const release = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    stage.current?.classList.remove("drag");
    pull(0);
    if (Math.abs(d.dx) > d.w * 0.12) go(on + (d.dx < 0 ? 1 : -1));
  };

  const cur = items[on];
  return (
    <div
      ref={box}
      className={`ls${held || stopped || !seen ? " paused" : ""}`}
      role="group"
      aria-roledescription="carousel"
      aria-label="Live products"
      style={vars({ "--t": `${DELAY}ms` })}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(on - 1);
        if (e.key === "ArrowRight") go(on + 1);
      }}
    >
      <div className="ls-name" aria-hidden="true">
        <span key={cur.key} style={vars({ "--len": Math.max(cur.title.length, 8) })}>{cur.title}</span>
      </div>
      <div
        ref={stage}
        className="ls-stage"
        onPointerDown={(e) => {
          moved.current = false;
          drag.current = { x: e.clientX, dx: 0, w: e.currentTarget.clientWidth };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          d.dx = e.clientX - d.x;
          if (Math.abs(d.dx) < 6) return;
          moved.current = true;
          e.currentTarget.classList.add("drag");
          pull(Math.max(-1, Math.min(1, (d.dx / d.w) * 1.6)));
        }}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
      >
        {items.map((it, i) => {
          const o = offsetOf(i, on, n);
          const far = Math.abs(o) > 2;
          return (
            <Link
              key={it.key}
              href={it.href}
              className={`ls-win${o === 0 ? " on" : ""}${far ? " far" : ""}`}
              style={vars({ "--o": o, zIndex: 20 - Math.abs(o) })}
              tabIndex={o === 0 ? 0 : -1}
              aria-hidden={o !== 0}
              aria-label={`${it.title}, ${it.sub}`}
              draggable={false}
              onClick={(e) => {
                if (moved.current) return e.preventDefault();
                if (o !== 0) {
                  e.preventDefault();
                  go(i);
                }
              }}
            >
              <span className="ls-frame">
                <span className="ls-bar"><i /><i /><i /><em>{it.host}</em></span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt={it.alt} width={1280} height={800} loading="lazy" decoding="async" draggable={false} />
              </span>
            </Link>
          );
        })}
      </div>
      <div className="ls-foot">
        <button type="button" className="cx-nav" aria-label="Previous" onClick={() => go(on - 1)}><Icon name="chevronLeft" /></button>
        <div className="ls-now" key={cur.key} aria-live={held || stopped ? "polite" : "off"}>
          <b>{cur.title}</b>
          <span>{cur.org ? `${cur.org} · ` : ""}{cur.sub}</span>
        </div>
        <ul className="ls-dock">
          {items.map((it, i) => (
            <li key={it.key}>
              <button type="button" className={i === on ? "on" : undefined} aria-label={it.title} aria-pressed={i === on} onClick={() => go(i)}>
                <span style={warm ? { backgroundImage: `url(${it.img})` } : undefined} />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="cx-play" aria-label={stopped ? "Play slides" : "Pause slides"} onClick={() => setStopped((s) => !s)}>
          <Icon name={stopped ? "play" : "pause"} />
        </button>
        <button type="button" className="cx-nav" aria-label="Next" onClick={() => go(on + 1)}><Icon name="chevronRight" /></button>
      </div>
    </div>
  );
}
