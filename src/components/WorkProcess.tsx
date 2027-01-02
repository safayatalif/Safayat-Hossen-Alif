"use client";

import { useEffect, useRef, useState } from "react";
import { PROCESS } from "@/data/site";
import type { RailScene } from "@/lib/gl/rail";
import { Icon } from "./icons";
import { useSolid } from "./Solid";

/**
 * Work process as a git history: each stage is a commit on a rail. While a stage runs, what it gives back
 * is written under it, word by word, and stays there. After the last one the whole history stands
 * for a moment before it starts again.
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
      if (visible && !paused) setActive((a) => (a + 1) % (PROCESS.length + 1)); // one step more than stages: all done
    }, 2600);
    return () => {
      window.clearInterval(id);
      io.disconnect();
    };
  }, [paused]);

  const graph = useRef<HTMLDivElement>(null), model = useRef<RailScene | null>(null), live = useRef(0);
  live.current = active;
  const solid = useSolid(graph, async (el, canvas) => {
    const [{ RailScene }, { readPath }] = await Promise.all([import("@/lib/gl/rail"), import("@/lib/gl/svg-shape")]);
    return () => {
      const icons = [...el.querySelectorAll<HTMLElement>(".ship-node")];
      const nodes = icons.map((q) => {
        let x = q.offsetWidth / 2, y = q.offsetHeight / 2;
        for (let p: HTMLElement | null = q; p && p !== el; p = p.offsetParent as HTMLElement | null) { x += p.offsetLeft; y += p.offsetTop; }
        return { x, y };
      });
      const w = el.clientWidth, a = nodes[0], b = nodes[nodes.length - 1], down = b.y - a.y > 40;
      const rect = down ? { l: a.x - 34, t: a.y - 42, w: 78, h: b.y - a.y + 90 } : { l: 0, t: 0, w, h: a.y + 54 };
      Object.assign(canvas.style, { left: `${rect.l}px`, top: `${rect.t}px`, width: `${rect.w}px`, height: `${rect.h}px` });
      const fork = down ? [] : readPath("M0 58 C 60 58, 70 6, 140 6 L 260 6 C 330 6, 340 58, 400 58")[0].pts.map(([x, y]) => ({ x: w * (0.3 + (x / 400) * 0.4), y: 18 + (y / 60) * 58 }));
      const m = (model.current = new RailScene({ rect, nodes, fork }));
      m.active = live.current;
      return { model: m, after: () => icons.forEach((q, i) => {
        const s = m.icons[i];
        q.style.setProperty("--turn", `${((-s.turn * 180) / Math.PI).toFixed(1)}deg`);
        q.style.setProperty("--big", s.big.toFixed(3));
      }) };
    };
  });
  useEffect(() => {
    if (model.current) model.current.active = active;
    solid.current?.wake();
  }, [active, solid]);

  const pct = Math.min(1, active / (PROCESS.length - 1)) * 100;

  return (
    <div
      className="wp ship"
      ref={ref}
      style={{ ["--p" as string]: `${pct}%` }}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="ship-graph" ref={graph}>
        <canvas className="g3c" aria-hidden="true" />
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
              <span className="ship-node" aria-hidden="true"><Icon name={s.icon} /></span>
              <code className="ship-hash" aria-hidden="true">{s.type} {s.hash}</code>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <span className="ship-res">
                {s.log.split(" ").map((w, k, all) => <i key={k} style={{ ["--w" as string]: k }}>{w}{k < all.length - 1 ? " " : "\u00a0"}</i>)}
                <Icon name="check" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
