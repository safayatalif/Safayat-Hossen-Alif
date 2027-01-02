"use client";

import { useEffect, useRef } from "react";
import type { FlyerScene } from "@/lib/gl/flyer";
import type { Handle } from "@/lib/gl/stage";
import { buildFlight, sample, toPath, type Sample, type Side } from "@/lib/flight";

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

/**
 * One line runs through the whole home page. A paper plane leaves from behind the photo,
 * draws the line while the page is scrolled, crosses over between the sections and lands
 * in the mailbox at the end. The page itself scrolls as always; the plane only follows.
 */
export function FlightLine() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = box.current;
    const root = layer?.parentElement;
    const svg = layer?.querySelector("svg");
    const plane = layer?.querySelector<HTMLElement>(".fl-plane");
    const canvas = layer?.querySelector("canvas");
    if (!layer || !root || !svg || !plane || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let segs: Seg[] = [], total = 0, cur = 0, raf = 0, last = 0, vh = 0, begun = false, hinted = 0;
    let flyer: FlyerScene | null = null, handle: Handle | null = null, gone = false, nose = 40, bob = 0;

    const measure = () => {
      vh = window.innerHeight;
      const photo = root.querySelector<HTMLElement>(".hero-photo");
      const letter = root.querySelector<HTMLElement>(".cw .cw-pic");
      const wraps = [...root.querySelectorAll<HTMLElement>(":scope > :is(header,section) > .wrap, :scope > .reveal > section > .wrap")];
      if (!photo || !letter || wraps.length < 3) return false;
      const w = root.clientWidth;
      const boxes = wraps.map((el) => pos(el, root));
      const inner = boxes[1].x + parseFloat(getComputedStyle(wraps[1]).paddingLeft);
      // on a phone the line keeps far enough from the edge for the whole plane
      const left = inner > 90 ? inner - 58 : Math.max(17, inner * 0.45);
      const gaps = boxes.slice(0, -2).map((b, i) => {
        const top = b.y + b.h, next = boxes[i + 1].y;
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
      svg.setAttribute("viewBox", `0 0 ${w} ${root.offsetHeight}`);
      nose = w > 900 ? 40 : 15;
      canvas.style.width = canvas.style.height = `${nose * 4}px`;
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
      plane.style.transform = `translate3d(${mix(a.x, b.x).toFixed(1)}px,${mix(a.y, b.y).toFixed(1)}px,0) rotate(${deg.toFixed(1)}deg) rotateX(${(24 + hinted).toFixed(1)}deg)`;
      const over = cur > total - 24;
      plane.classList.toggle("landed", over);
      if (!flyer) return;
      canvas.style.transform = `translate3d(${(mix(a.x, b.x) - nose * 2).toFixed(1)}px,${(mix(a.y, b.y) - nose * 2).toFixed(1)}px,0)`;
      canvas.classList.toggle("landed", over);
      flyer.pose(nose * 4, nose, mix(a.a, b.a), (-hinted * Math.PI) / 180, Math.sin(bob * 1.85));
    };

    /** moves the plane on; false once it is where it should be */
    const fly = (dt: number) => {
      const to = target();
      // after a long jump the plane joins at the edge of the screen instead of flying the whole way
      if (begun) cur = Math.max(along(window.scrollY - vh * 0.1), Math.min(along(window.scrollY + vh * 1.1), cur));
      cur += (to - cur) * (1 - Math.exp(-dt * (begun ? 4.6 : 2.6)));
      if (Math.abs(to - cur) < 0.6) { cur = to; begun = true; }
      draw();
      return cur !== to;
    };
    const tick = (now: number) => {
      const dt = Math.min(0.12, (now - last) / 1000 || 0.016);
      last = now;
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
      build().catch(() => document.documentElement.classList.remove("gl3"));
    };
    /** the same plane folded from paper, in 3D; loaded after the page itself */
    const build = async () => {
      const [{ canDraw, show }, { FlyerScene }] = await Promise.all([import("@/lib/gl/stage"), import("@/lib/gl/flyer")]);
      if (gone || !canDraw()) return;
      const f = (flyer = new FlyerScene());
      cancelAnimationFrame(raf);
      raf = 0;
      draw();
      handle = show({
        canvas, frame: f.frame, watch: root, rides: true,
        box: () => ({ w: nose * 4, h: nose * 4 }),
        onReady: () => layer.classList.add("gl"),
        onFail: () => { handle = null; flyer = null; layer.classList.remove("gl"); wake(); },
        step: (dt) => { bob += dt; fly(dt); return cur <= total - 24; },
      });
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
    return () => {
      gone = true;
      handle?.stop();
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
