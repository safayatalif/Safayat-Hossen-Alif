"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { TECH } from "@/data/tech";
import { Rings } from "./Solid";
import { TechLogo } from "./TechLogo";

/**
 * A rotating 3D sphere of technology names (CSS 3D, no WebGL).
 * Each label jumps to that technology on the tech page. Move the mouse to steer it;
 * it stays still for visitors who prefer reduced motion.
 */
export function TechSphere() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".ts-item"));
    const n = items.length;
    const base = items.map((_, i) => {
      const phi = Math.acos(-1 + (2 * i + 1) / n);
      const theta = Math.sqrt(n * Math.PI) * phi;
      return [Math.cos(theta) * Math.sin(phi), Math.sin(theta) * Math.sin(phi), Math.cos(phi)];
    });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ax = 0.25, ay = 0.4;
    let vx = 0.0016, vy = 0.0032;
    let raf = 0;
    let visible = true;
    const draw = () => {
      const R = el.clientWidth * 0.4;
      const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
      items.forEach((it, i) => {
        const [x0, y0, z0] = base[i];
        const x1 = x0 * cy + z0 * sy;
        const z1 = -x0 * sy + z0 * cy;
        const y2 = y0 * cx - z1 * sx;
        const z2 = y0 * sx + z1 * cx;
        const s = (z2 + 2) / 3;
        it.style.transform = `translate(-50%,-50%) translate3d(${(x1 * R).toFixed(1)}px,${(y2 * R).toFixed(1)}px,0) scale(${s.toFixed(3)})`;
        it.style.opacity = (0.25 + 0.75 * ((z2 + 1) / 2)).toFixed(2);
        it.style.zIndex = String(Math.round(z2 * 100) + 100);
      });
    };
    const loop = () => {
      ax += vx;
      ay += vy;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      vy = ((e.clientX - r.left) / r.width - 0.5) * 0.012;
      vx = -((e.clientY - r.top) / r.height - 0.5) * 0.012;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) loop();
    });
    draw();
    if (!reduced) {
      el.addEventListener("pointermove", onMove);
      io.observe(el);
    }
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="tsphere" ref={ref}>
      <Rings className="ts-core" globe />
      {TECH.map((t) => (
        <Link key={t.slug} href={`/tech#${t.slug}`} className="ts-item">
          <TechLogo slug={t.slug} name={t.name} />
          <span className="ts-name">{t.name}</span>
        </Link>
      ))}
    </div>
  );
}
