"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import type { Built } from "@/lib/gl/mount";
import type { Handle } from "@/lib/gl/stage";
import { gaze } from "@/lib/gaze";

/** Loads the 3D code when the element comes near, then puts the scene that `make` builds on the canvas inside it. */
export function useSolid(box: RefObject<HTMLElement | null>, make: (el: HTMLElement, canvas: HTMLCanvasElement) => Promise<() => Built | null>) {
  const hand = useRef<Handle | null>(null);
  const how = useRef(make);
  useEffect(() => {
    const el = box.current, canvas = el?.querySelector<HTMLCanvasElement>("canvas.g3c");
    if (!el || !canvas) return;
    let gone = false, off = () => {};
    const go = async () => {
      try {
        const [{ mount }, build] = await Promise.all([import("@/lib/gl/mount"), how.current(el, canvas)]);
        if (!gone) hand.current = mount(el, canvas, build);
      } catch { if (!gone) document.documentElement.classList.remove("gl3"); /* the drawing stays */ }
    };
    import("@/lib/gl/mount").then(({ whenNear }) => { if (!gone) off = whenNear(el, go); }).catch(() => {});
    return () => { gone = true; off(); hand.current?.stop(); hand.current = null; };
  }, [box]);
  return hand;
}

type Kind = "relief" | "mail" | "site" | "laptop";

/** where the canvas lies over the drawing, in the drawing's own pixels */
const over = (canvas: HTMLCanvasElement, x0: number, y0: number, k: number) => ({ l: canvas.offsetLeft / k + x0, t: canvas.offsetTop / k + y0, w: canvas.clientWidth / k, h: canvas.clientHeight / k });

const load = async (kind: Kind, el: HTMLElement, canvas: HTMLCanvasElement): Promise<() => Built | null> => {
  const svg = el.querySelector("svg")!, vb = svg.viewBox.baseVal;
  if (kind === "relief") {
    const [{ ReliefScene }, { readSvg }] = await Promise.all([import("@/lib/gl/relief"), import("@/lib/gl/read-svg")]);
    return () => {
      const k = el.clientWidth / vb.width;
      if (!k) return null;
      const r = over(canvas, 0, 0, 1);
      const model = new ReliefScene(readSvg(svg), { ...r, l: r.l + vb.x * k, t: r.t + vb.y * k }, k);
      // words and pictures stay on the page; they move up onto the piece they lie on
      svg.querySelectorAll<SVGGraphicsElement>("text,image").forEach((q) => {
        q.style.translate = "";
        const b = q.getBBox(), [x, y] = model.shift(b.x + b.width / 2, b.y + b.height / 2);
        q.style.translate = `${(x / k).toFixed(2)}px ${(y / k).toFixed(2)}px`;
      });
      return { model };
    };
  }
  const { MailScene, SiteScene, LaptopScene } = await import("@/lib/gl/street");
  const Scene = kind === "mail" ? MailScene : kind === "site" ? SiteScene : LaptopScene;
  return () => {
    const k = el.clientWidth / vb.width;
    return k ? { model: new Scene(over(canvas, 0, 0, k)) } : null;
  };
};

/** A drawing (one SVG) given real depth, at the same place and with the same movement. */
export function Solid({ kind = "relief", className = "", children }: { kind?: Kind; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useSolid(box, (el, canvas) => load(kind, el, canvas));
  return (
    <div className={`g3 g3-${kind} ${className}`.trim()} ref={box}>
      <canvas className="g3c" aria-hidden="true" />
      {children}
    </div>
  );
}

/** The rings that turn behind a portrait. */
export function Rings({ className = "", globe = false, children }: { className?: string; globe?: boolean; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useSolid(box, async (_, canvas) => {
    const { RingScene, PORTRAIT, GLOBE } = await import("@/lib/gl/rings");
    return () => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      return { model: new RingScene({ l: -w / 2, t: -h / 2, w, h }, w / 600, globe ? GLOBE : PORTRAIT) };
    };
  });
  return (
    <div className={className} ref={box} aria-hidden="true">
      <canvas className="g3c" />
      {children}
    </div>
  );
}

/** One plate of the core stack: the slab and a block under each logo. */
export function Plate({ level, first, children }: { level: number; first: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useSolid(box, async (el, canvas) => {
    const [{ PlateScene }, { rgb }] = await Promise.all([import("@/lib/gl/plates"), import("@/lib/gl/read-svg")]);
    return () => {
      const plate = el.querySelector<HTMLElement>(".iso-plate")!, s = plate.offsetWidth;
      const spots = [...plate.querySelectorAll<HTMLElement>(".iso-t")], logos = spots.map((q) => q.querySelector<HTMLElement>(".tlogo")!);
      if (!s) return null;
      const tiles = spots.map((q, i) => {
        const c = rgb(getComputedStyle(logos[i]).backgroundColor) ?? [0.1, 0.1, 0.1, 1];
        const n = [q.offsetLeft + plate.clientLeft + q.offsetWidth / 2 - s / 2, q.offsetTop + plate.clientTop + q.offsetHeight / 2 - s / 2];
        return { x: n[0], y: n[1], w: q.offsetWidth, order: first + i, tint: [c[0] * 0.8, c[1] * 0.8, c[2] * 0.8] as const };
      });
      const w = canvas.clientWidth, h = canvas.clientHeight;
      const model = new PlateScene({ l: canvas.offsetLeft - el.clientWidth / 2, t: canvas.offsetTop - el.clientHeight / 2, w, h }, s, tiles, level === 0 ? "card" : "tint");
      return { model, after: () => logos.forEach((q, i) => q.style.setProperty("--z", `${model.high[i].toFixed(1)}px`)) };
    };
  });
  return <div className="iso-lift" aria-hidden="true" ref={box}><canvas className="g3c" />{children}</div>;
}

/** The envelope on the contact page. */
export function Envelope({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useSolid(box, async (_, canvas) => {
    const { EnvelopeScene } = await import("@/lib/gl/envelope");
    return () => {
      const w = canvas.clientWidth, h = canvas.clientHeight, k = Math.min(1, w / 330);
      return { model: new EnvelopeScene({ l: -w / 2 / k, t: -h * 0.56 / k, w: w / k, h: h / k }) };
    };
  });
  return <div className="mailscene" aria-hidden="true" ref={box}><canvas className="g3c" />{children}</div>;
}

/** The cartoon of Safayat as a solid figure. In the hero it is made the first time the visitor switches to it, and rests while the photo is shown. */
export function ToonStage({ pose, className = "", children }: { pose: "stand" | "wave"; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current, canvas = el?.querySelector<HTMLCanvasElement>("canvas.g3c");
    if (!el || !canvas) return;
    const photo = el.closest(".hero-photo"), shown = () => !photo || photo.classList.contains("toon");
    let gone = false, begun = false, hand: Handle | null = null, off = () => {};
    const go = async () => {
      if (begun || !shown()) return;
      begun = true;
      try {
        const [{ mount }, { ToonScene, loadToon }] = await Promise.all([import("@/lib/gl/mount"), import("@/lib/gl/toon")]);
        const shapes = await loadToon(pose);
        if (gone) return;
        hand = mount(el, canvas, () => {
          const k = el.clientWidth / 360;
          if (!k) return null;
          const model = new ToonScene({ l: canvas.offsetLeft / k - 180, t: canvas.offsetTop / k, w: canvas.clientWidth / k, h: canvas.clientHeight / k }, pose, shapes);
          model.gaze = () => [gaze.x, gaze.y];
          return { model: { frame: model.frame, step: (t, dt, look, still) => model.step(t, dt, look, still) && shown() } };
        });
      } catch { if (!gone) document.documentElement.classList.remove("gl3"); /* the drawing stays */ }
    };
    if (photo) {
      const mo = new MutationObserver(() => { if (shown()) { if (hand) hand.wake(); else go(); } });
      mo.observe(photo, { attributes: true, attributeFilter: ["class"] });
      off = () => mo.disconnect();
      go();
    } else import("@/lib/gl/mount").then(({ whenNear }) => { if (!gone) off = whenNear(el, go); }).catch(() => {});
    return () => { gone = true; off(); hand?.stop(); };
  }, [pose]);
  return (
    <div className={`toon3 ${className}`.trim()} ref={box}>
      {children}
      <canvas className="g3c" aria-hidden="true" />
    </div>
  );
}
