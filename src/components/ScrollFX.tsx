"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gaze } from "@/lib/gaze";
import { atRest } from "@/lib/scrolling";

/** Elements that move with the scroll. Each gets --v (-1 below the fold … 0 centred … 1 above) and --p (0 → 1 while it passes). */
export const SFX =
  ".cx,.bmedia,.ab-photo,.xp-line,.ab-xp,.xp-edu,.pj-stage,.pj-route,.pj-next";

export function ScrollFX() {
  const path = usePathname();
  // once the page has settled, the pictures further down are fetched too, so a fast scroll finds them there
  useEffect(() => {
    if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
    let t = 0;
    const warm = () => { t = window.setTimeout(() => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((i) => (i.loading = "eager")), 700); };
    if (document.readyState === "complete") warm();
    else window.addEventListener("load", warm, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", warm); };
  }, [path]);
  // animations outside the screen wait
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.toggleAttribute("data-away", !e.isIntersecting)), { rootMargin: "12% 0px" });
    document.querySelectorAll("main section,main header,main .reveal,footer").forEach((el) => { if (!el.querySelector(".prose") && !el.closest(".prose")) io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  useEffect(() => atRest(() => {}), []);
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
      // measured first and written after, and only on the parts that use it, so a frame of scrolling stays cheap
      const at = [...live].map((el) => {
        const b = el.getBoundingClientRect();
        return [el, Math.max(-1, Math.min(1, (vh / 2 - (b.top + b.height / 2)) / vh)), Math.max(0, Math.min(1, (vh - b.top) / (vh + b.height)))] as const;
      });
      gaze.x = lx;
      gaze.y = ly;
      document.querySelectorAll<HTMLElement>(".toon,.bb").forEach((el) => {
        el.style.setProperty("--lx", lx.toFixed(3));
        el.style.setProperty("--ly", ly.toFixed(3));
      });
      at.forEach(([el, v, p]) => {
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
