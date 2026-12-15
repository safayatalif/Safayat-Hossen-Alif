"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { HOME_PROJECTS, hostOf } from "@/data/projects";
import { Icon } from "./icons";

const LIST = HOME_PROJECTS;
const N = LIST.length;
const DELAY = 5000;

/** offset of slide i from the active one, wrapped to the shortest way round */
export function offsetOf(i: number, active: number, n: number) {
  let o = i - active;
  if (o > n / 2) o -= n;
  if (o < -n / 2) o += n;
  return o;
}

export function slideStyle(o: number): CSSProperties {
  const a = Math.abs(o);
  return { ["--o" as string]: o, ["--a" as string]: Math.min(a, 3), zIndex: 50 - a } as CSSProperties;
}

/** 3D coverflow of live projects: smooth CSS transitions, swipe, keys and autoplay. */
export function ProjectSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);

  const go = useCallback((i: number) => setActive(((i % N) + N) % N), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => go(active + 1), DELAY);
    return () => clearTimeout(t);
  }, [active, paused, go]);

  return (
    <div
      className={`cflow${paused ? " paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="Selected projects"
    >
      <div
        className="cflow-stage"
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
        {LIST.map((p, i) => {
          const o = offsetOf(i, active, N);
          const on = o === 0;
          return (
            <div
              key={p.slug}
              className={`cslide${on ? " on" : ""}${Math.abs(o) > 2 ? " far" : ""}`}
              style={slideStyle(o)}
              data-i={i}
              aria-hidden={!on}
              onClick={(e) => {
                if (drag.current?.moved) return e.preventDefault();
                if (!on) {
                  e.preventDefault();
                  go(i);
                }
              }}
            >
              <div className="cshot">
                <div className="cbar"><i /><i /><i /><span>{hostOf(p.link!)}</span></div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.cover.src} alt={`${p.title} home page`} loading={i < 3 ? "eager" : "lazy"} draggable={false} />
              </div>
              <div className="cinfo">
                <div>
                  <h3>{p.title}</h3>
                  <span>{p.cat}</span>
                </div>
                <Link className="cgo" href={`/projects/${p.slug}`} tabIndex={on ? 0 : -1} aria-label={`${p.title} case study`}>
                  <Icon name="arrowUpRight" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
      <div className="cflow-ctrl">
        <button className="cnav" aria-label="Previous project" onClick={() => go(active - 1)}>
          <Icon name="chevronLeft" />
        </button>
        <div className="cprog" aria-hidden="true">
          {LIST.map((p, i) => (
            <button key={p.slug} className={`cseg${i === active ? " on" : ""}${i < active ? " past" : ""}`} onClick={() => go(i)} tabIndex={-1}>
              <i style={{ animationDuration: `${DELAY}ms` }} />
            </button>
          ))}
        </div>
        <div className="ccount"><b>{String(active + 1).padStart(2, "0")}</b> / {String(N).padStart(2, "0")}</div>
        <button className="cnav" aria-label="Next project" onClick={() => go(active + 1)}>
          <Icon name="chevronRight" />
        </button>
      </div>
    </div>
  );
}
