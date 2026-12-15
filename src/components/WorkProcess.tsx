"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/data/site";

/**
 * Work process drawn as a git history / release pipeline: each stage is a
 * commit on `main`, the active one is "running", earlier ones have passed,
 * and a console line underneath prints the active stage's output.
 * Keeps the .wp / .wp-step hooks so the static preview runtime can drive it.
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
    }, 2600);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [paused]);

  const pct = (active / (PROCESS.length - 1)) * 100;

  return (
    <div
      className="wp ship"
      ref={ref}
      style={{ ["--p" as string]: `${pct}%` }}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ship-head" aria-hidden="true">
        <span className="ship-branch"><i /> main</span>
        <span className="ship-cmd">git log --graph --oneline</span>
        <span className="ship-ci"><i /> pipeline</span>
      </div>

      <div className="ship-graph">
        <div className="wp-rail ship-rail" aria-hidden="true"><span /></div>
        <svg className="ship-fork" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 58 C 60 58, 70 6, 140 6 L 260 6 C 330 6, 340 58, 400 58" />
        </svg>
        <ol className="wp-steps ship-steps">
          {PROCESS.map((s, i) => (
            <li
              key={s.num}
              className={`wp-step ship-step${i === active ? " on" : ""}${i < active ? " done" : ""}`}
              onMouseEnter={() => {
                setPaused(true);
                setActive(i);
              }}
              onClick={() => setActive(i)}
            >
              <span className="ship-node" aria-hidden="true"><i /></span>
              <code className="ship-hash">{s.hash}</code>
              <h4><em>{s.type}:</em> {s.title}</h4>
              <p>{s.desc}</p>
              <span className="ship-st" aria-hidden="true">
                <b className="q">queued</b>
                <b className="r">running</b>
                <b className="d">✓ passed</b>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="ship-log" aria-live="polite">
        <span className="ship-pr">❯</span>
        {PROCESS.map((s, i) => (
          <span key={s.num} className={`ship-out${i === active ? " on" : ""}`} data-i={i}>
            <b>[{s.num}/{String(PROCESS.length).padStart(2, "0")}]</b> {s.title.toLowerCase()} <span className="ok">✓</span> {s.log}
          </span>
        ))}
        <span className="caret" aria-hidden="true" />
      </div>
    </div>
  );
}
