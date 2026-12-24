"use client";

import { useEffect, useRef, useState } from "react";

const FRAMES = 17;
const VIEW = {
  stand: { w: 360, h: 600, eyes: { x: 100.5, y: 105, w: 158.25, h: 72 } },
  wave: { w: 435, h: 600, eyes: { x: 138, y: 105, w: 158, h: 72 } },
};

/** Files are read only when they are needed; this gets the hero's ready before it is shown. */
export const loadToon = () =>
  Promise.all(["/toon/stand.webp", "/toon/stand-eyes.webp"].map((src) => {
    const img = new Image();
    img.src = src;
    return img.decode().catch(() => {});
  })).then(() => { window.dispatchEvent(new Event("toon:show")); });

/**
 * 3D cartoon of Safayat, modelled after the hero photo and rendered from 17 angles, left to right in one strip.
 * globals.css (.t3) picks the angle from --lx (-1 … 1, set on <html> by ScrollFX), so the head turns with the scroll or the mouse.
 */
export function Toon({ pose = "stand", className = "" }: { pose?: "stand" | "wave"; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const show = () => setOn(true);
    if (pose === "stand") {
      window.addEventListener("toon:show", show);
      return () => window.removeEventListener("toon:show", show);
    }
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && show(), { rootMargin: "500px 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [pose]);
  const { w, h, eyes } = VIEW[pose];
  return (
    <svg ref={ref} className={`t3 t3-${pose} ${className}`.trim()} viewBox={`0 0 ${w} ${h}`} role="img" aria-label="3D cartoon of Safayat">
      {on && (
        <g className="t3-in" style={{ ["--w" as string]: `${-w}px`, ["--ew" as string]: `${-eyes.w}px` }}>
          <svg width={w} height={h}>
            <image className="t3-strip" href={`/toon/${pose}.webp`} width={w * FRAMES} height={h} preserveAspectRatio="none" />
          </svg>
          <svg {...{ x: eyes.x, y: eyes.y, width: eyes.w, height: eyes.h }}>
            <g className="t3-blink">
              <image className="t3-strip t3-eyes" href={`/toon/${pose}-eyes.webp`} width={eyes.w * FRAMES} height={eyes.h} preserveAspectRatio="none" />
            </g>
          </svg>
          {pose === "wave" && <image className="t3-arm" href="/toon/wave-arm.webp" width={w} height={h} />}
        </g>
      )}
    </svg>
  );
}
