import { canDraw, show, type Handle } from "./stage";
import type { Model } from "./scene";

export type Built = { model: Model; /** after every picture: for things on the page that go along */ after?: () => void };

const mouse = [0, 0];
let listening = false;
const listen = () => {
  if (listening) return;
  listening = true;
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mouse[0] = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse[1] = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
};

/**
 * Puts a scene on a canvas inside `el`. `build` reads the page and makes the scene, and is asked again when the size changes.
 * `el` gets the class "solid" once the first picture is there; the drawing underneath stays until then, and wherever 3D can't run.
 */
export function mount(el: HTMLElement, canvas: HTMLCanvasElement, build: () => Built | null, watch?: Element): Handle {
  const none: Handle = { wake: () => {}, stop: () => {} };
  if (!canDraw()) return none;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let built: Built | null = null, handle = none, t = 0, timer = 0, w = 0, h = 0;
  const look: [number, number] = [0, 0];
  listen();
  const make = () => {
    handle.stop();
    handle = none;
    built = null;
    w = canvas.clientWidth; h = canvas.clientHeight;
    if (!w || !h) return;
    built = build();
    if (!built) return;
    const now = built;
    handle = show({
      canvas, frame: now.model.frame, watch,
      box: () => ({ w, h }),
      onReady: () => el.classList.add("solid"),
      onFail: () => el.classList.remove("solid"),
      step: (dt) => {
        t += dt;
        const k = 1 - Math.exp(-dt * 5);
        if (!calm) { look[0] += (mouse[0] - look[0]) * k; look[1] += (mouse[1] - look[1]) * k; }
        const busy = now.model.step(t, dt, look, calm);
        now.after?.();
        return !calm && (busy || Math.abs(mouse[0] - look[0]) + Math.abs(mouse[1] - look[1]) > 0.01);
      },
    });
  };
  make();
  const ro = new ResizeObserver(() => {
    if (Math.abs(canvas.clientWidth - w) < 1 && Math.abs(canvas.clientHeight - h) < 1) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(make, 160);
  });
  ro.observe(canvas);
  return {
    wake: () => handle.wake(),
    stop: () => { window.clearTimeout(timer); ro.disconnect(); handle.stop(); el.classList.remove("solid"); },
  };
}

/** waits until `el` is about two screens away; returns what stops the waiting */
export function whenNear(el: Element, go: () => void, margin = "1800px 0px") {
  const io = new IntersectionObserver((es) => {
    if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); }
  }, { rootMargin: margin });
  io.observe(el);
  return () => io.disconnect();
}
