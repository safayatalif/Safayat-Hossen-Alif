"use client";

import { useEffect, useRef } from "react";
import type { Handle } from "@/lib/gl/stage";
import type { NameLayout, NameScene } from "@/lib/gl/name-scene";
import { SITE } from "@/data/site";

/**
 * The big name at the foot of every page, as solid letters that stand up while the footer scrolls into view.
 * Letters hop when the mouse passes and turn once when they are tapped. The outlined name stays underneath
 * and shows where 3D can't run.
 */
export function NameStage() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current, canvas = el?.querySelector("canvas");
    if (!el || !canvas) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: NameScene | null = null, handle: Handle | null = null, gone = false, first = true;
    let w = el.clientWidth, h = el.clientHeight, turned = false;
    const look = [0, 0], want = [0, 0];

    const layout = (): NameLayout => (w > 760 ? "wide" : "tall");
    /** how far the footer has come: 0 as the name appears at the bottom of the screen, 1 at the end of the page */
    const seen = () => {
      const r = el.getBoundingClientRect();
      const below = document.documentElement.scrollHeight - window.scrollY - r.bottom;
      return Math.max(0, Math.min(1, (window.innerHeight - r.top) / Math.max(1, r.height + below - 6)));
    };

    const build = async () => {
      const [{ canDraw, show }, { NameScene }] = await Promise.all([import("@/lib/gl/stage"), import("@/lib/gl/name-scene")]);
      if (gone || !canDraw()) return;
      const make = () => {
        handle?.stop();
        first = true;
        const s = (scene = new NameScene(layout()));
        handle = show({
          canvas, frame: s.frame,
          box: () => ({ w, h }),
          onReady: () => el.classList.add("on"),
          onFail: () => el.classList.remove("on"),
          step: (dt) => {
            const k = 1 - Math.exp(-dt * 6);
            look[0] += (want[0] - look[0]) * k;
            look[1] += (want[1] - look[1]) * k;
            const busy = calm ? s.step(1, 9, w / h) : s.step(seen(), first ? 9 : dt, w / h, [look[0], look[1]]);
            first = false;
            return !calm && (busy || Math.abs(want[0] - look[0]) + Math.abs(want[1] - look[1]) > 0.004);
          },
        });
      };
      make();
      turned = true;
      again = () => { if (scene?.layout !== layout()) make(); else handle?.wake(); };
    };
    let again = () => {};

    // the 3D code is fetched when the footer is about two screens away
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); build(); }
    }, { rootMargin: "1400px 0px" });
    io.observe(el);
    const ro = new ResizeObserver(() => {
      w = el.clientWidth; h = el.clientHeight;
      if (turned) again();
    });
    ro.observe(el);

    const spot = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      return { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: 1 - ((e.clientY - r.top) / r.height) * 2, over: e.clientY > r.top && e.clientY < r.bottom };
    };
    const onScroll = () => handle?.wake();
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !scene) return;
      const p = spot(e);
      if (!p.over) return;
      want[0] = p.x; want[1] = p.y;
      scene.poke(p.x, p.y, false);
      handle?.wake();
    };
    const onTap = (e: PointerEvent) => {
      if (!scene) return;
      const p = spot(e);
      scene.poke(p.x, p.y, true);
      handle?.wake();
    };
    if (!calm) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("pointerup", onTap);
    }
    return () => {
      gone = true;
      io.disconnect();
      ro.disconnect();
      handle?.stop();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onTap);
    };
  }, []);

  return (
    <div className="fx-name" ref={box} aria-hidden="true">
      <p className="fx-giant">{SITE.name}</p>
      <canvas />
    </div>
  );
}
