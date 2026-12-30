"use client";

import { useEffect, useRef } from "react";
import { buildFlight, sample, toPath, type Sample, type Side } from "@/lib/flight";
import type { Handle } from "@/lib/gl/stage";
import type { Plane, Stop } from "@/lib/gl/journey";

/** which side the line runs on after each gap between two sections */
const SIDES: Side[] = ["l", "r", "l", "r", "l", "r", "l"];

type Seg = { el: SVGPathElement; pts: Sample[]; from: number; len: number; keys: readonly [number, number]; shown: number };

/** position inside the main element, leaving out any transform that runs on the way */
const pos = (el: HTMLElement, root: HTMLElement) => {
  let x = 0, y = 0;
  for (let e: HTMLElement | null = el; e && e !== root; e = e.offsetParent as HTMLElement | null) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};

/** a real object stands in each gap; this is how far one of its units is */
const unit = (gap: number) => Math.max(38, Math.min(94, gap * 0.36));
/** extra canvas above and below the screen, so a quick flick never shows its edge */
const SPARE = 130;

/**
 * One line runs through the whole home page. A paper plane leaves from behind the photo,
 * draws the line while the page is scrolled, passes over a 3D object in every gap between two sections
 * and lands in the mailbox at the end. The page itself scrolls as always; plane and objects only follow.
 */
export function FlightLine() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = box.current;
    const root = layer?.parentElement;
    const svg = layer?.querySelector("svg");
    const plane = layer?.querySelector<HTMLElement>(".fl-plane");
    const canvas = layer?.querySelector<HTMLCanvasElement>("canvas");
    if (!layer || !root || !svg || !plane || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let segs: Seg[] = [], total = 0, cur = 0, raf = 0, last = 0, vh = 0, begun = false, hinted = 0;
    let stops: Stop[] = [], wide = 0, tall = 0, size = 44, rootY = 0, gone = false, handle: Handle | null = null;
    const now: Plane = { x: 0, y: 0, angle: 0, bank: 0, s: 44, gone: false };
    const look = [0, 0], want = [0, 0];

    const measure = () => {
      vh = window.innerHeight;
      rootY = root.getBoundingClientRect().top + window.scrollY;
      const photo = root.querySelector<HTMLElement>(".hero-photo");
      const letter = root.querySelector<HTMLElement>(".cw .cw-pic");
      const wraps = [...root.querySelectorAll<HTMLElement>(":scope > :is(header,section) > .wrap, :scope > .reveal > section > .wrap")];
      if (!photo || !letter || wraps.length < 3) return false;
      const w = root.clientWidth;
      const boxes = wraps.map((el) => pos(el, root));
      const inner = boxes[1].x + parseFloat(getComputedStyle(wraps[1]).paddingLeft);
      const left = inner > 90 ? inner - 58 : inner * 0.45;
      stops = [];
      const gaps = boxes.slice(0, -2).map((b, i) => {
        const top = b.y + b.h, next = boxes[i + 1].y;
        stops[i] = { x: w / 2, y: (top + next) / 2, s: unit(next - top) };
        return { y: (top + next) / 2, r: Math.max(18, Math.min(62, (next - top) / 2 - 6)), to: SIDES[i % SIDES.length] };
      });
      const ph = pos(photo, root), lt = pos(letter, root);
      const art = Math.min(lt.w, 340);
      const built = buildFlight({
        start: [ph.x + (getComputedStyle(photo).position === "absolute" ? 0 : ph.w / 2), ph.y + ph.h * 0.41],
        // the letter in the drawing starts here, so the plane hands over to it
        end: [lt.x + (lt.w - art) / 2 + art * (26 / 340), lt.y + lt.h - art * (178 / 340)],
        gaps, left, right: w - left, vh,
      });
      wide = w;
      tall = vh + SPARE * 2;
      canvas.style.height = `${tall}px`;
      size = w > 900 ? 44 : 20;
      svg.setAttribute("viewBox", `0 0 ${w} ${root.offsetHeight}`);
      svg.replaceChildren();
      total = 0;
      segs = built.map((s) => {
        const { pts, len } = sample(s.curves);
        const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
        el.setAttribute("d", toPath(s.curves));
        el.setAttribute("pathLength", "1");
        el.style.strokeDashoffset = "1.01";
        svg.appendChild(el);
        const seg: Seg = { el, pts, from: total, len, keys: s.keys, shown: 0 };
        total += len;
        return seg;
      });
      return true;
    };

    /** how far along the line a given reading position is */
    const along = (key: number) => {
      for (const s of segs) {
        if (key <= s.keys[1]) return s.from + s.len * Math.max(0, (key - s.keys[0]) / (s.keys[1] - s.keys[0] || 1));
      }
      return total;
    };
    /** where the plane should be for the current scroll position */
    const target = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      return along(y + vh * (0.56 + 0.2 * Math.min(1, y / max)));
    };

    const draw = () => {
      for (const s of segs) {
        const p = Math.max(0, Math.min(1, (cur - s.from) / (s.len || 1)));
        if (p !== s.shown) {
          s.el.style.strokeDashoffset = p ? String(1 - p) : "1.01";
          s.shown = p;
        }
      }
      const s = segs.find((g) => cur <= g.from + g.len) ?? segs[segs.length - 1];
      const at = Math.max(0, Math.min(1, (cur - s.from) / (s.len || 1)));
      let lo = 0, hi = s.pts.length - 1;
      while (hi - lo > 1) {
        const m = (lo + hi) >> 1;
        if (s.pts[m].at <= at) lo = m; else hi = m;
      }
      const a = s.pts[lo], b = s.pts[hi];
      const t = b.at > a.at ? (at - a.at) / (b.at - a.at) : 0;
      const mix = (p: number, q: number) => p + (q - p) * t;
      const deg = (mix(a.a, b.a) * 180) / Math.PI;
      // it leans into a turn: the tighter the turn, the more of the wing shows
      const far = s.pts[Math.min(hi + 4, s.pts.length - 1)];
      const bank = Math.max(-58, Math.min(58, (((far.a - a.a) * 180) / Math.PI) * 1.1));
      hinted += (bank - hinted) * 0.16;
      Object.assign(now, { x: mix(a.x, b.x), y: mix(a.y, b.y), angle: mix(a.a, b.a), bank: (-hinted * Math.PI) / 180, gone: cur > total - 24, s: size * Math.min(1, Math.max(0.05, (total - 24 - cur) / 70)) });
      if (handle) return;
      plane.style.transform = `translate3d(${mix(a.x, b.x).toFixed(1)}px,${mix(a.y, b.y).toFixed(1)}px,0) rotate(${deg.toFixed(1)}deg) rotateX(${(24 + hinted).toFixed(1)}deg)`;
      plane.classList.toggle("landed", cur > total - 24);
    };

    /** moves the plane on; false once it is where it should be */
    const fly = (dt: number) => {
      const to = target();
      // after a long jump the plane joins at the edge of the screen instead of flying the whole way
      if (begun) cur = Math.max(along(window.scrollY - vh * 0.1), Math.min(along(window.scrollY + vh * 1.1), cur));
      cur += (to - cur) * (1 - Math.exp(-dt * (begun ? 4.6 : 2.6)));
      const there = Math.abs(to - cur) < 0.6;
      if (there) { cur = to; begun = true; }
      draw();
      return !there;
    };
    // without 3D the drawn plane flies on its own
    const tick = (t: number) => {
      const dt = Math.min(0.12, (t - last) / 1000 || 0.016);
      last = t;
      raf = fly(dt) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (handle) return handle.wake();
      if (raf || !segs.length) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    let ready = false;
    const start = () => {
      if (!measure()) return;
      ready = true;
      // coming back to the middle of the page: no long flight from the top
      if (window.scrollY > vh * 0.5) { cur = target(); begun = true; }
      draw();
      layer.classList.add("on");
      wake();
      build();
    };

    /** the real thing: loaded after the page itself, and drawn on a canvas that travels with the page */
    const build = async () => {
      const [{ canDraw, show }, { Journey }] = await Promise.all([import("@/lib/gl/stage"), import("@/lib/gl/journey")]);
      if (gone || !canDraw()) return;
      const world = new Journey();
      handle = show({
        canvas, frame: world.frame, watch: root,
        box: () => ({ w: wide, h: tall }),
        onReady: () => layer.classList.add("gl"),
        onFail: () => { handle = null; layer.classList.remove("gl"); wake(); },
        step: (dt) => {
          const flying = fly(dt), k = 1 - Math.exp(-dt * 6);
          look[0] += (want[0] - look[0]) * k;
          look[1] += (want[1] - look[1]) * k;
          const scroll = window.scrollY - rootY;
          const top = Math.max(0, Math.min(root.offsetHeight - tall, Math.round(scroll - SPARE)));
          canvas.style.transform = `translate3d(0,${top}px,0)`;
          const busy = world.step(stops, { w: wide, top, h: tall, scroll, vh }, now, dt, [look[0], look[1]]);
          return flying || busy || Math.abs(want[0] - look[0]) + Math.abs(want[1] - look[1]) > 0.004;
        },
      });
      // the other objects are made one at a time, whenever the page has a moment
      const ahead = () => { if (!gone && world.prepare()) quiet(ahead); };
      quiet(ahead);
    };
    const quiet = (f: () => void) => ("requestIdleCallback" in window ? window.requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 120));
    const onMouse = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      want[0] = (e.clientX / window.innerWidth - 0.5) * 2;
      want[1] = (e.clientY / window.innerHeight - 0.5) * 2;
      handle?.wake();
    };
    // after the page has opened up
    const t0 = window.setTimeout(start, window.scrollY > 0 ? 200 : 900);

    let t1 = 0, h = root.offsetHeight, w = root.clientWidth;
    const ro = new ResizeObserver(() => {
      if (!ready || (Math.abs(root.offsetHeight - h) < 2 && root.clientWidth === w)) return;
      window.clearTimeout(t1);
      t1 = window.setTimeout(() => {
        h = root.offsetHeight; w = root.clientWidth;
        if (measure()) { cur = target(); draw(); handle?.wake(); }
      }, 180);
    });
    ro.observe(root);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("pointermove", onMouse, { passive: true });
    return () => {
      gone = true;
      handle?.stop();
      window.removeEventListener("pointermove", onMouse);
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, []);

  return (
    <div className="flight" ref={box} aria-hidden="true">
      <svg />
      <canvas />
      <div className="fl-plane">
        <svg viewBox="0 0 40 32">
          <path className="w" d="M38 16 L3 3 L11 16 L3 29 Z" />
          <path className="f" d="M38 16 L11 16 L8 24 Z" />
          <path className="l" d="M38 16 H11" />
        </svg>
      </div>
    </div>
  );
}
