"use client";

import { useEffect, useRef, useState } from "react";
import { FOCUS } from "@/data/site";
import { Scene } from "./Scene";

const DELAY = 4500;

/** Tabbed showcase of focus areas. Each area swaps in its own animated scene. */
export function FocusShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % FOCUS.length), DELAY);
    return () => clearTimeout(t);
  }, [active, paused, seen]);

  return (
    <div ref={ref} className={`focus${paused ? " paused" : ""}`} onMouseLeave={() => setPaused(false)}>
      <ol className="fz-tabs" role="tablist">
        {FOCUS.map((f, i) => (
          <li key={f.title}>
            <button
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`fz-tab${i === active ? " on" : ""}`}
              data-i={i}
              onClick={() => setActive(i)}
              onMouseEnter={() => { setPaused(true); setActive(i); }}
            >
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <b>{f.title}</b>
              <p>{f.desc}</p>
            </button>
          </li>
        ))}
      </ol>
      <div>
        <div className="fz-stage">
          {FOCUS.map((f, i) => (
            <div key={f.title} className={`fz-scene${i === active ? " on" : ""}`} data-i={i}>
              <Scene kind={f.scene} />
            </div>
          ))}
        </div>
        <p className="fz-desc">{FOCUS[active].desc}</p>
      </div>
    </div>
  );
}
