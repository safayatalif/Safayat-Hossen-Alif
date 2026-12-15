"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";
import { PROCESS } from "@/data/site";

/**
 * Work process as an animated track: one step lights up at a time and the
 * progress line fills toward it. Horizontal cards on desktop, a compact
 * vertical timeline on phones.
 */
export function WorkProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    const id = window.setInterval(() => {
      if (visible && !paused) setActive((a) => (a + 1) % PROCESS.length);
    }, 2400);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [paused]);

  const pct = (active / (PROCESS.length - 1)) * 100;

  return (
    <div
      className="wp"
      ref={ref}
      style={{ ["--p" as string]: `${pct}%` }}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wp-rail" aria-hidden="true"><span /></div>
      <ol className="wp-steps">
        {PROCESS.map((s, i) => (
          <li
            key={s.num}
            className={`wp-step${i === active ? " on" : ""}${i < active ? " done" : ""}`}
            onMouseEnter={() => {
              setPaused(true);
              setActive(i);
            }}
            onClick={() => setActive(i)}
          >
            <div className="wp-dot" aria-hidden="true"><Icon name={s.icon} /></div>
            <div className="wp-card">
              <span className="wp-num">{s.num}</span>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
