"use client";

import { useEffect, useRef, useState } from "react";
import { SCENE_ALT, type SceneKind } from "@/lib/stage3d/alts";
import type { Stage } from "@/lib/stage3d/stage";

/**
 * A moving 3D picture. The 3D code is loaded only when a picture comes near the screen.
 * Changing kind lets the old picture fade and the new one build itself up.
 * mini: a small picture inside a link. It stands still until someone points at the link, or on touch screens until it is in the middle of the screen.
 */
export function Stage3D({ kind, mini = false, className = "" }: { kind: SceneKind; mini?: boolean; className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<Stage | null>(null);
  const want = useRef(kind);
  const [flat, setFlat] = useState(false);
  /** the first picture is drawn; until then the still stands in, so the place is never empty */
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current, cv = canvas.current;
    if (!el || !cv) return;
    let gone = false;
    const off: (() => void)[] = [];
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      Promise.all([import("@/lib/stage3d/stage"), import("@/lib/stage3d/scenes")])
        .then(([m, s]) => {
          if (gone) return;
          const st = new m.Stage(cv, want.current, s.SCENES[want.current], { still: mini, onFail: () => setFlat(true), onReady: () => setReady(true) });
          stage.current = st;
          if (!mini) return;
          const link = el.closest("a") ?? el;
          const on = () => st.play(true), out = () => st.play(false);
          if (window.matchMedia("(hover: none)").matches) {
            const mid = new IntersectionObserver(([x]) => st.play(x.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
            mid.observe(el);
            off.push(() => mid.disconnect());
          } else {
            link.addEventListener("pointerenter", on);
            link.addEventListener("pointerleave", out);
            link.addEventListener("focus", on);
            link.addEventListener("blur", out);
            off.push(() => { link.removeEventListener("pointerenter", on); link.removeEventListener("pointerleave", out); link.removeEventListener("focus", on); link.removeEventListener("blur", out); });
          }
        })
        .catch(() => { if (!gone) setFlat(true); });
    }, { rootMargin: "1800px 0px" });
    near.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      off.forEach((f) => f());
      stage.current?.destroy();
      stage.current = null;
    };
  }, [mini]);

  useEffect(() => {
    want.current = kind;
    if (stage.current) import("@/lib/stage3d/scenes").then((s) => stage.current?.show(want.current, s.SCENES[want.current])).catch(() => {});
  }, [kind]);

  return (
    <span ref={box} className={`st3${mini ? " mini" : ""} ${className}`.trim()} {...(mini ? { "aria-hidden": true } : { role: "img", "aria-label": SCENE_ALT[kind] })}>
      <canvas ref={canvas} aria-hidden="true" hidden={flat} />
      {/* before the first picture, and without WebGL, the same picture is shown as it was drawn once */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {(flat || !ready) && <img className={flat ? undefined : "wait"} src={`/services/${kind}.webp`} alt={SCENE_ALT[kind]} width={640} height={512} loading="lazy" />}
    </span>
  );
}
