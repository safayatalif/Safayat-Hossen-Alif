"use client";

import { useEffect, useRef, useState } from "react";

/** Lazy-loaded three.js scene behind the hero photo. Falls back to the CSS circle. */
export function Hero3D() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const gl = document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl");
    if (!gl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("@/lib/scene3d").then(({ mountHeroScene }) => {
      if (cancelled) return;
      try {
        dispose = mountHeroScene(canvas, { reducedMotion: reduced });
        setReady(true);
      } catch {
        /* keep the CSS fallback */
      }
    });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);

  return <canvas ref={ref} className={`hero-3d${ready ? " on" : ""}`} aria-hidden="true" />;
}
