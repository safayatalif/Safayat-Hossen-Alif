import { Gpu } from "./gpu";
import { between, makePalette, THEME_VARS, type Palette } from "./palette";
import type { Frame } from "./scene";
import { atRest, scroll } from "@/lib/scrolling";

/**
 * One scene on the page. `step` moves it on and says whether it has to be drawn again;
 * `still` is for visitors who asked for less motion: one picture, no movement.
 */
export type View = {
  canvas: HTMLCanvasElement;
  frame: Frame;
  /** what has to be on the screen for the scene to run; the canvas itself unless it moves about */
  watch?: Element;
  /** size in CSS pixels */
  box: () => { w: number; h: number };
  step: (dt: number, now: number) => boolean;
  /** first picture is on the page */
  onReady?: () => void;
  /** 3D can't run here: show what stands in for it */
  onFail?: () => void;
  /** goes along with the page, so it also moves while the page is scrolled */
  rides?: boolean;
};
export type Handle = { wake: () => void; stop: () => void };

type Entry = { view: View; ctx: CanvasRenderingContext2D; seen: boolean; awake: boolean; ready: boolean };

const entries = new Set<Entry>();
let gpu: Gpu | null = null, failed = false, raf = 0, last = 0;
let from: Palette | null = null, to: Palette | null = null, now: Palette | null = null, faded = 1;
let resting: (() => void) | null = null;
let density = 1, slow = 0, count = 0;
let theme: MutationObserver | null = null, sight: IntersectionObserver | null = null;

const read = () => {
  const s = getComputedStyle(document.documentElement);
  // the browser itself turns names and short forms into #rrggbb
  const pen = document.createElement("canvas").getContext("2d");
  return makePalette((n: (typeof THEME_VARS)[number]) => {
    const v = s.getPropertyValue(n).trim();
    if (!pen) return v;
    pen.fillStyle = v;
    return pen.fillStyle;
  });
};
const small = () => Math.min(window.innerWidth, window.innerHeight) < 700;

/** true while the browser may be able to draw 3D */
export const canDraw = () => !failed && typeof WebGL2RenderingContext !== "undefined";

/** 3D does not work here: the drawings come out */
export const flatAgain = () => document.documentElement.classList.remove("gl3");

const fail = () => {
  failed = true;
  flatAgain();
  entries.forEach((e) => e.view.onFail?.());
  entries.clear();
};

const loop = (t: number) => {
  raf = 0;
  const gap = t - last, dt = Math.min(0.1, gap / 1000 || 0.016);
  last = t;
  // the picture gets coarser before the movement gets jerky
  if (gap < 250 && count++ > 8) {
    slow += ((gap > 27 ? 1 : 0) - slow) * 0.06;
    if (slow > 0.6 && density > 0.6) { density = Math.max(0.6, density * 0.8); slow = 0; count = 0; }
  }
  if (faded < 1 && from && to) {
    faded = Math.min(1, faded + dt / 0.45);
    now = between(from, to, faded);
  }
  let more = faded < 1;
  if (gpu?.lost) gpu = null;
  for (const e of entries) {
    if (!e.seen || (!e.awake && faded >= 1 && e.ready)) continue;
    // while the page is scrolled only the first picture of a scene is drawn
    if (scroll.on && e.ready && !e.view.rides) continue;
    try {
      gpu ??= new Gpu(small() ? 1024 : 2048, small() ? 12 : 18);
    } catch {
      return fail();
    }
    e.awake = e.view.step(dt, t);
    if (e.awake) more = true;
    const { w, h } = e.view.box();
    if (!w || !h) continue;
    const px = Math.min(window.devicePixelRatio || 1, 1.6) * density;
    const pw = Math.round(w * px), ph = Math.round(h * px);
    if (!gpu.draw(e.view.frame, now!, pw, ph)) { more = true; continue; }
    if (e.view.canvas.width !== pw || e.view.canvas.height !== ph) { e.view.canvas.width = pw; e.view.canvas.height = ph; }
    else e.ctx.clearRect(0, 0, pw, ph);
    e.ctx.drawImage(gpu.canvas, 0, gpu.canvas.height - ph, pw, ph, 0, 0, pw, ph);
    if (!e.ready) { e.ready = true; e.view.onReady?.(); }
  }
  if (more) start();
};
const start = () => {
  if (raf || !entries.size) return;
  if (performance.now() - last > 300) { last = performance.now(); count = 0; }
  raf = requestAnimationFrame(loop);
};

/** puts a scene on the page; it is only drawn while it is in view and something moves */
export function show(view: View): Handle {
  const ctx = view.canvas.getContext("2d");
  if (!ctx || !canDraw()) {
    view.onFail?.();
    return { wake: () => {}, stop: () => {} };
  }
  // nothing was listening for theme changes while no scene was on the page
  if (!now || !entries.size) { now = to = read(); faded = 1; }
  theme ??= new MutationObserver(() => {
    from = now; to = read(); faded = 0;
    start();
  });
  if (!entries.size) theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  sight ??= new IntersectionObserver((es) => es.forEach((x) => {
    for (const e of entries) if ((e.view.watch ?? e.view.canvas) === x.target) {
      e.seen = x.isIntersecting;
      if (e.seen) { e.awake = true; start(); }
    }
  }), { rootMargin: "15% 0px" });
  resting ??= atRest(start);
  const entry: Entry = { view, ctx, seen: false, awake: true, ready: false };
  entries.add(entry);
  sight.observe(view.watch ?? view.canvas);
  return {
    wake: () => { entry.awake = true; if (entry.seen) start(); },
    stop: () => {
      entries.delete(entry);
      sight?.unobserve(view.watch ?? view.canvas);
      if (!entries.size) theme?.disconnect();
    },
  };
}
