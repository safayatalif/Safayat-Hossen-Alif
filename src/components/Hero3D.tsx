"use client";

import { useEffect, useRef } from "react";

/**
 * Coding-agent 3D scene behind the hero photo (pure CSS 3D):
 * an AI agent panel working through a task, a live diff it is writing,
 * glowing orbit rings behind the head and a grid floor. Everything is placed
 * relative to the photo, so it stays below the PORTFOLIO word at every size.
 */
const STEPS = [
  ["Read the codebase", "142 files"],
  ["Plan the change", "4 steps"],
  ["Edit 3 files", "+86 −12"],
  ["Run tests", "24/24"],
  ["Open pull request", "ready"],
] as const;

const DIFF = [
  ["n", "export async function book(slot) {"],
  ["a", "  const pay = await stripe.charge(slot);"],
  ["a", "  await db.booking.create({ slot, pay });"],
  ["r", "  return save(slot);"],
  ["a", "  notify(slot.user, \"confirmed\");"],
  ["n", "}"],
] as const;

export function Hero3DBack() {
  return (
    <div className="h3d h3d-back" aria-hidden="true">
      <div className="h3d-orbits">
        <i className="ob o1" />
        <i className="ob o2" />
        <i className="ob o3" />
      </div>
      <div className="h3d-screen agent">
        <div className="ag-head">
          <span className="ag-live" /> agent <b>running</b>
        </div>
        <div className="ag-prompt">
          <span>&gt;</span> add booking with payments
        </div>
        <div className="ag-bar"><i /></div>
        <ol className="ag-steps">
          {STEPS.map(([t, m], i) => (
            <li key={t} style={{ ["--d" as string]: i }}>
              <span className="ag-ic" />
              <span className="ag-t">{t}</span>
              <span className="ag-m">{m}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="h3d-screen diff">
        <div className="df-head">
          <span>booking.ts</span>
          <b>+86</b>
          <em>−12</em>
        </div>
        <div className="df-code">
          {DIFF.map(([k, t], i) => (
            <div className={`df-ln ${k}`} key={i} style={{ ["--d" as string]: i }}>
              <span className="df-g">{k === "a" ? "+" : k === "r" ? "−" : " "}</span>
              <span className="df-t">{t}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="h3d-grid" />
    </div>
  );
}

export function Hero3DFront() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.closest(".hero-stage") as HTMLElement | null;
    if (!el || window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        el.style.setProperty("--mx", ((e.clientX - b.left) / b.width - 0.5).toFixed(3));
        el.style.setProperty("--my", ((e.clientY - b.top) / b.height - 0.5).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => el.removeEventListener("pointermove", onMove);
  }, []);
  return (
    <div className="h3d h3d-front" ref={ref} aria-hidden="true">
      <i className="h3d-spark s1" />
      <i className="h3d-spark s2" />
      <i className="h3d-spark s3" />
    </div>
  );
}
