"use client";

import { useEffect, useRef } from "react";

/**
 * Software-themed 3D scene around the hero photo (pure CSS 3D):
 * two floating screens behind the photo (code editor + terminal) and a ring of
 * code chips orbiting the photo. The ring's back half passes behind the photo,
 * its front half in front. Everything is positioned relative to the photo, so it
 * stays below the PORTFOLIO word at every screen size and animation frame.
 */
const CHIPS = ["</>", "git push", "{ api }", "SELECT *", "npm run build", "200 OK", "docker up", "=> deploy"];

const EDITOR = [
  [["k", "const "], ["v", "dev"], ["p", " = {"]],
  [["p", "  name: "], ["s", "\"Safayat\""], ["p", ","]],
  [["p", "  role: "], ["s", "\"Lead Engineer\""], ["p", ","]],
  [["p", "  stack: ["], ["s", "\"Next.js\""], ["p", ", "], ["s", "\"NestJS\""], ["p", "],"]],
  [["p", "  ships: "], ["k", "true"], ["p", ","]],
  [["p", "};"]],
] as const;

const TERMINAL = [
  ["c", "$ npm run build"],
  ["o", "✓ compiled 18 pages"],
  ["c", "$ git push origin main"],
  ["o", "✓ deployed · 200 OK"],
] as const;

function Ring({ half }: { half: "back" | "front" }) {
  return (
    <div className={`h3d-ring ${half}`} aria-hidden="true">
      <div className="h3d-spin">
        {CHIPS.map((c, i) => (
          <span className="h3d-chip" key={c} style={{ ["--i" as string]: i, ["--n" as string]: CHIPS.length }}>
            <i />
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero3DBack() {
  return (
    <div className="h3d h3d-back" aria-hidden="true">
      <div className="h3d-screen editor">
        <div className="h3d-bar"><i /><i /><i /><b>engineer.ts</b></div>
        <div className="h3d-code">
          {EDITOR.map((line, i) => (
            <div className="ln" key={i} style={{ ["--d" as string]: i }}>
              <em>{i + 1}</em>
              <span className="type">
                {line.map(([cls, t], j) => (
                  <span className={cls} key={j}>{t}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="h3d-screen term">
        <div className="h3d-bar"><i /><i /><i /><b>zsh</b></div>
        <div className="h3d-code">
          {TERMINAL.map(([cls, t], i) => (
            <div className="ln" key={i} style={{ ["--d" as string]: i + 1 }}>
              <span className={`type ${cls}`}>{t}</span>
            </div>
          ))}
          <div className="ln caret-ln"><span className="caret" /></div>
        </div>
      </div>
      <div className="h3d-grid" />
      <Ring half="back" />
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
      <Ring half="front" />
    </div>
  );
}
