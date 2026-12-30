import { chain, move, rotX, rotY, rotZ, size } from "./math";
import { Mesh } from "./mesh";
import { blank, onPage, part, type Model, type Part, type Rect } from "./scene";

const TAU = Math.PI * 2, rad = Math.PI / 180;

/** r: radius; flat: how flat it looks, 1 is a full circle; lean in degrees; off: where its bead starts; spin: turns a second round its own upright */
export type Hoop = { r: number; flat: number; lean: number; off?: number; spin?: number; accent?: boolean };
export const PORTRAIT: { dash: number; hoops: Hoop[] } = { dash: 150, hoops: [{ r: 210, flat: 150 / 420, lean: 18, off: 0 }, { r: 260, flat: 190 / 520, lean: -14, off: 0.45 }] };
/** the lines of the globe on the Tech page */
export const GLOBE: { dash: number; hoops: Hoop[] } = { dash: 0, hoops: [{ r: 270, flat: 1, lean: 0, accent: true }, { r: 270, flat: 0, lean: 24, spin: 1 / 14, off: 0.2, accent: true }, { r: 270, flat: 0, lean: -64, spin: -1 / 22, off: 0.7 }] };

/** Rings of thin tube with a bead that runs round each: behind a portrait, and as the lines of the globe. Middle at (0, 0). */
export class RingScene implements Model {
  readonly frame = blank({ key: [-0.5, 0.9, 1.1], soft: 0.3, tone: [1.35, 0.7, 1] });
  readonly rect: Rect;
  /** how big one unit of the drawing is */
  readonly s: number;
  private dash: Part | null = null; private hoops: { ring: Part; bead: Part | null; h: Hoop }[];
  constructor(rect: Rect, s: number, plan = PORTRAIT) {
    this.rect = rect;
    this.s = s;
    if (plan.dash) {
      const d = new Mesh().use("ac");
      for (let k = 0; k < 40; k++) {
        const a = (k / 40) * TAU, b = a + (TAU / 40) * 0.5;
        const at = (q: number) => [Math.cos(q) * plan.dash, Math.sin(q) * plan.dash, 0] as const;
        d.wire([at(a), at((a + b) / 2), at(b)], 1.9, 6);
      }
      this.dash = part(d);
    }
    this.hoops = plan.hoops.map((h) => ({
      ring: part(new Mesh().use(h.accent ? "ac" : "metal").ring(h.r, 2.3, 120, 8)),
      bead: h.off === undefined ? null : part(new Mesh().use("ac").ball(8, 24).use("lite").ring(7.6, 1.1, 32, 6)), h,
    }));
    this.frame.parts = [this.dash, ...this.hoops.flatMap((q) => [q.ring, q.bead])].filter((p): p is Part => !!p);
    this.frame.around = { at: [0, 0, 0], r: 290 * s };
  }
  step(t: number, _dt: number, look: readonly [number, number], still: boolean) {
    if (still) t = 1.4;
    const s = this.s;
    onPage(this.frame, this.rect, look[0] * 40, look[1] * 30, 1100 * s + 200, 900);
    if (this.dash) this.dash.m = chain(rotX(-0.32 - look[1] * 0.12), size(s), rotZ((-t / 18) * TAU));
    this.hoops.forEach(({ ring, bead, h }, i) => {
      const breathe = h.spin === undefined && h.flat < 1 ? 1 + Math.sin(t * (i ? 0.78 : 1.05) + i) * 0.02 : 1;
      const tip = h.spin === undefined ? Math.asin(h.flat) + (h.flat < 1 ? Math.sin(t * 0.5 + i * 2) * 0.05 + look[1] * 0.1 : 0) : Math.PI / 2;
      const m = chain(rotZ(h.lean * rad + look[0] * 0.05), rotY((h.spin ?? 0) * t * TAU), rotX(tip), size(s * breathe));
      ring.m = m;
      if (!bead) return;
      const a = (t / 9 + (h.off ?? 0)) * TAU;
      bead.m = chain(m, move(Math.cos(a) * h.r, 0, Math.sin(a) * h.r), rotX(a * 3), rotZ(0.5));
    });
    return !still;
  }
}
