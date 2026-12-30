import { chain, clamp, ease, frustum, lookAt, mat, move, rotX, rotY, rotZ, size, type V3 } from "./math";
import { paperPlane } from "./paper-plane";
import { browser, chip, gears, globe, keys, layers, pencil, type Prop } from "./props";
import { part, type Floor, type Frame, type Part } from "./scene";

/** where an object stands between two sections, in page pixels, and how big one unit is there */
export type Stop = { x: number; y: number; s: number };
export type Window = { w: number; top: number; h: number; scroll: number; vh: number };
export type Plane = { x: number; y: number; angle: number; bank: number; s: number; gone: boolean };

/** one object for each gap on the home page, in the order of the sections */
const MAKE: { make: () => Prop; k?: number; flat?: boolean }[] = [
  { make: browser }, { make: chip }, { make: keys, k: 0.82 }, { make: gears, k: 1.02 }, { make: layers, k: 0.86, flat: true }, { make: globe, k: 0.98 }, { make: pencil, k: 0.92 },
];

type Thing = { prop: Prop; at: number; ready: boolean; push: number; pushV: number; k: number; flat: boolean };

/**
 * The home page as a wall with real things in front of it. The paper plane flies past them and its
 * shadow slides over them and over the page. World units are page pixels: x to the right, y up, z towards the reader.
 */
export class Journey {
  readonly frame: Frame;
  private things: (Thing | undefined)[] = [];
  private plane: Part = part(paperPlane());
  private alt = 60;

  constructor() {
    this.frame = {
      parts: [], floors: [], view: mat(), proj: mat(), eye: [0, 0, 1000],
      key: [-0.42, 0.62, 1.2], up: [0, 1, 0], front: [0, 0, 1], around: { at: [0, 0, 0], r: 800 }, soft: 0.4,
    };
  }

  private thing(i: number): Thing | undefined {
    const spec = MAKE[i];
    return spec && (this.things[i] ??= { prop: spec.make(), at: 0, ready: false, push: 0, pushV: 0, k: spec.k ?? 1, flat: !!spec.flat });
  }

  /** builds the next object ahead of time, in a quiet moment; false once all are there */
  prepare(): boolean {
    const i = MAKE.findIndex((_, k) => !this.things[k]);
    if (i >= 0) this.thing(i);
    return i >= 0;
  }

  step(stops: readonly Stop[], win: Window, plane: Plane, dt: number, look: readonly [number, number]): boolean {
    const f = this.frame, k = 1 - Math.exp(-dt * 9), key = f.key;
    const D = Math.max(900, win.vh * 1.25), cx = win.w / 2, cy = win.scroll + win.vh / 2;
    let busy = false;
    f.parts = [];
    const rects: [number, number, number, number][] = []; // left, top, right, bottom in page pixels
    const shade = (x: number, y: number, z: number, r: number) => {
      const dx = (-key[0] / key[2]) * z, dy = (key[1] / key[2]) * z;
      const q: [number, number, number, number] = [x + dx - r, y + dy - r, x + dx + r, y + dy + r];
      const hit = rects.find((o) => o[0] < q[2] && q[0] < o[2] && o[1] < q[3] && q[1] < o[3]);
      if (hit) { hit[0] = Math.min(hit[0], q[0]); hit[1] = Math.min(hit[1], q[1]); hit[2] = Math.max(hit[2], q[2]); hit[3] = Math.max(hit[3], q[3]); } else rects.push(q);
    };

    let clear = 0; // how high the plane has to fly to pass over an object
    stops.forEach((stop, i) => {
      const far = stop.s * 3;
      if (stop.y + far < win.top || stop.y - far > win.top + win.h) return;
      const to = clamp(1 - (stop.y - win.scroll) / win.vh, -0.4, 1.4);
      const t = this.thing(i);
      if (!t) return;
      if (!t.ready) { t.at = to; t.ready = true; }
      t.at += (to - t.at) * k;
      // the plane's wind turns the object for a moment
      const near = Math.exp(-(((plane.x - stop.x) / (stop.s * 1.6)) ** 2) - ((plane.y - stop.y) / (stop.s * 1.4)) ** 2);
      if (!plane.gone) { t.pushV += near * Math.cos(plane.angle) * dt * 9; clear = Math.max(clear, near); }
      t.pushV += (-t.push * 26 - t.pushV * 4.5) * dt;
      t.push += t.pushV * dt;
      if (Math.abs(to - t.at) > 0.0006 || Math.abs(t.push) > 0.002 || Math.abs(t.pushV) > 0.01) busy = true;

      const p = t.at, s = stop.s * t.k * (0.72 + 0.28 * ease(-0.05, 0.22, p)), z = stop.s * 1.25;
      const turn = 0.5 - (p - 0.5) * 1.15 + t.push + look[0] * 0.14, nod = (p - 0.5) * 0.62 + look[1] * 0.1;
      const pose = t.flat ? chain(rotX(0.6 + nod * 0.5), rotY(turn + 0.25)) : chain(rotX(nod - 0.16), rotY(turn), rotZ(0.04));
      t.prop.pose(chain(move(stop.x, -stop.y, z), pose, size(s)), clamp(p));
      f.parts.push(...t.prop.parts);
      shade(stop.x, stop.y, z, stop.s * 2.5);
    });

    if (!plane.gone) {
      const s0 = stops[0]?.s ?? 80;
      const up = 44 + plane.s * 0.5 + clear * s0 * 2.3;
      this.alt += (up - this.alt) * (1 - Math.exp(-dt * 7));
      if (Math.abs(up - this.alt) > 0.5) busy = true;
      // straight over its line, seen from where the reader is
      const n = 1 - this.alt / D, x = cx + (plane.x - cx) * n, y = cy + (plane.y - cy) * n;
      this.plane.m = chain(move(x, -y, this.alt), rotX(-0.62), rotZ(-plane.angle), rotY((this.alt - up) * 0.004), rotX(plane.bank), size(plane.s));
      f.parts.push(this.plane);
      shade(x, y, this.alt, plane.s * 1.9 + this.alt * 0.12);
    }

    f.floors = rects.map(([l, t, r, b]): Floor => ({ m: chain(move((l + r) / 2, -(t + b) / 2, 0), size((r - l) / 2, (b - t) / 2, 1)), strength: 0.24 }));
    const eye: V3 = [cx, -cy, D], q = 0.42;
    f.eye = eye;
    f.view = lookAt(eye, [cx, -cy, 0]);
    f.proj = frustum(-cx * q, (win.w - cx) * q, (cy - win.top - win.h) * q, (cy - win.top) * q, D * q, D + 400);
    f.around = { at: [cx, -(win.top + win.h / 2), 60], r: Math.hypot(win.w, win.h) / 2 + 40 };
    return busy;
  }
}
