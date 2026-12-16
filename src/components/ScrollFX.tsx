"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Elements that move with the scroll. Each gets --v (-1 below the fold … 0 centred … 1 above) and --p (0 → 1 while it passes). */
export const SFX =
  ".hero-photo,.hero-word,.cx,.scn,.svx-art,.fz-stage,.prow-w,.bmedia,.dshot2,.ab-photo,.ab-drv-art,.jr,.ft-giant,.wp,.tsphere,.cta-card,.sec-title,.ph-title,.ab-stat,.letter-wrap,.gallery,.techband,.biggraphic,.xp-line,.xp-graph,.ab-xp,.xp-edu,.cta-toon";

export function ScrollFX() {
  const path = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(SFX)];
    const live = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? live.add(e.target as HTMLElement) : live.delete(e.target as HTMLElement))),
      { rootMargin: "20% 0px" },
    );
    els.forEach((el) => {
      el.classList.add("sfx");
      io.observe(el);
    });
    let raf = 0;
    const root = document.documentElement;
    let px = 0, py = 0, lastPtr = -1e9;
    const onPtr = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = (e.clientX / window.innerWidth - 0.5) * 2;
      py = (e.clientY / window.innerHeight - 0.5) * 2;
      lastPtr = performance.now();
      onScroll();
    };
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      // the cartoon looks left and right as the page scrolls, or follows the mouse for a moment
      const y = window.scrollY;
      const usePtr = performance.now() - lastPtr < 1600;
      const lx = usePtr ? px : Math.sin(y / 220);
      const ly = usePtr ? py : Math.cos(y / 340) * 0.35;
      root.style.setProperty("--lx", lx.toFixed(3));
      root.style.setProperty("--ly", ly.toFixed(3));
      live.forEach((el) => {
        const b = el.getBoundingClientRect();
        const v = Math.max(-1, Math.min(1, (vh / 2 - (b.top + b.height / 2)) / vh));
        const p = Math.max(0, Math.min(1, (vh - b.top) / (vh + b.height)));
        el.style.setProperty("--v", v.toFixed(3));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    document.documentElement.classList.add("sfx-on");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPtr, { passive: true });
    const t = setTimeout(tick, 60);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPtr);
    };
  }, [path]);
  return null;
}
