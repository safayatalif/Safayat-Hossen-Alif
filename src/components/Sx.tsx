"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "./icons";

export type SxItem = { key: string; href: string; img: string; title: string; sub: string; org?: string };
export type SxKind = "fan" | "stair" | "curve";

/** offset of slide i from the active one, wrapped the shortest way round */
function offsetOf(i: number, active: number, n: number) {
  let o = i - active;
  if (o > n / 2) o -= n;
  if (o < -n / 2) o += n;
  return o;
}

/**
 * One slider engine, three looks (all pure CSS 3D, driven by --o = offset from the active slide):
 * fan   — screenshots fanned on an arc that swings to the active one
 * stair — a diagonal stack stepping back into the distance
 * curve — a concave wall, as if standing inside a curved screen
 * Autoplay, swipe, keys and arrows. Screenshots only: no frames, no URL bars.
 */
export function Sx({ kind, items, label, delay = 4800 }: { kind: SxKind; items: SxItem[]; label: string; delay?: number }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [vis, setVis] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVis(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || stopped || !vis || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(active + 1), delay);
    return () => clearTimeout(t);
  }, [active, paused, stopped, vis, go, delay]);

  const cur = items[active];
  return (
    <div
      ref={box}
      className={`cx cx-${kind}${paused || stopped ? " paused" : ""}`}
      data-cx={kind}
      data-delay={delay}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
    >
      <div
        className="cx-stage"
        onPointerDown={(e) => (drag.current = { x: e.clientX, moved: false })}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.moved) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 40) {
            d.moved = true;
            go(active + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerUp={() => setTimeout(() => (drag.current = null), 0)}
        onPointerCancel={() => (drag.current = null)}
      >
        {items.map((it, i) => {
          const o = offsetOf(i, active, n);
          const a = Math.abs(o);
          return (
            <Link
              key={it.key}
              href={it.href}
              className={`cx-s${o === 0 ? " on" : ""}${a > 3 ? " far" : ""}`}
              style={{ ["--o" as string]: o, ["--a" as string]: Math.min(a, 4), zIndex: 60 - a } as CSSProperties}
              data-i={i}
              tabIndex={o === 0 ? 0 : -1}
              aria-hidden={o !== 0}
              aria-label={`${it.title}, ${it.sub}`}
              draggable={false}
              onClick={(e) => {
                if (drag.current?.moved) return e.preventDefault();
                if (o !== 0) {
                  e.preventDefault();
                  go(i);
                }
              }}
            >
              <span className="cx-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={it.img} alt="" loading={a < 3 ? "eager" : "lazy"} draggable={false} />
              </span>
              <span className="cx-cap">
                {it.org && <i className="gb-tag">{it.org}</i>}
                <b>{it.title}</b>
                <em>{it.sub}</em>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="cx-ctrl">
        <button className="cx-nav" aria-label="Previous" onClick={() => go(active - 1)}>
          <Icon name="chevronLeft" />
        </button>
        <div className="cx-now" aria-live={paused || stopped ? "polite" : "off"}>
          <b key={cur.key}>{cur.title}</b>
          <em>{cur.org ? `${cur.org} · ` : ""}{cur.sub}</em>
        </div>
        <div className="cx-count">
          <b>{String(active + 1).padStart(2, "0")}</b> / {String(n).padStart(2, "0")}
        </div>
        <button className="cx-play" aria-label={stopped ? "Play slides" : "Pause slides"} onClick={() => setStopped((v) => !v)}>
          <Icon name={stopped ? "play" : "pause"} />
        </button>
        <button className="cx-nav" aria-label="Next" onClick={() => go(active + 1)}>
          <Icon name="chevronRight" />
        </button>
        <span className="cx-prog" aria-hidden="true"><i key={active} style={{ animationDuration: `${delay}ms` }} /></span>
      </div>
    </div>
  );
}
