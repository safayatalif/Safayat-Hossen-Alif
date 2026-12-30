import { BOX, CYL, RING, TUBE } from "./mesh";
import { I, move, mul, pop, size, type Mat, type V3 } from "./math";

/** The five site themes as the renderer sees them: linear light, not screen colour. */
export type Paint = Record<"ink" | "ac" | "lite" | "dark" | "on" | "tint" | "tint2" | "paper" | "card", V3>;
export type Css = Record<keyof Paint, string>;

const lin = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
export const hex = (h: string): V3 => {
  const n = parseInt(h.replace("#", ""), 16);
  return [lin(((n >> 16) & 255) / 255), lin(((n >> 8) & 255) / 255), lin((n & 255) / 255)];
};

export type Skin = { c: V3; rough?: number; metal?: number; glow?: number; coat?: number; grain?: 0 | 1 | 2 | 3; clear?: number };

/** materials: a colour in, a real surface out */
export const glazed = (c: V3): Skin => ({ c, rough: 0.42, coat: 0.9 });
export const matte = (c: V3): Skin => ({ c, rough: 0.72 });
export const stone = (c: V3): Skin => ({ c, rough: 0.86, grain: 2 });
export const rubber = (c: V3): Skin => ({ c, rough: 0.58 });
export const lamp = (c: V3): Skin => ({ c, rough: 0.3, glow: 1 });
export const glass = (c: V3, clear = 0.72): Skin => ({ c, rough: 0.05, clear });
export const STEEL: Skin = { c: [0.62, 0.63, 0.64], rough: 0.27, metal: 1, grain: 3 };
export const CHROME: Skin = { c: [0.78, 0.79, 0.8], rough: 0.1, metal: 1 };
export const BRASS: Skin = { c: [0.95, 0.6, 0.2], rough: 0.24, metal: 1 };
export const WOOD: Skin = { c: hex("#9A7550"), rough: 0.5, grain: 1, coat: 0.25 };
export const PAPER: Skin = { c: [0.86, 0.855, 0.83], rough: 0.8, grain: 2 };

export type Pic = [w: number, h: number, draw: (g: CanvasRenderingContext2D, w: number, h: number, c: Css) => void];
export type Rects = Record<string, [number, number, number, number]>;

export const STRIDE = 28;

/** Records what is in the scene for one frame. */
export class Kit {
  solid: number[][][] = [[], [], [], []];
  clear: number[][][] = [[], [], [], []];
  private m: Mat = I;
  private n = 0;
  rects: Rects = {};
  enter = 1;

  begin(rects: Rects, enter: number) {
    this.solid = [[], [], [], []];
    this.clear = [[], [], [], []];
    this.m = I;
    this.n = 0;
    this.rects = rects;
    this.enter = enter;
  }
  private add(kind: number, rows: number[], par: number[], k: Skin, pic?: string) {
    const r = pic ? this.rects[pic] : undefined;
    const o = [...rows, ...par, k.c[0], k.c[1], k.c[2], k.rough ?? 0.5, k.metal ?? 0, k.glow ?? 0, (k.grain ?? 0) + Math.min(k.coat ?? 0, 0.99), k.clear ?? 0, ...(r ?? [0, 0, 0, 0])];
    (k.clear ? this.clear : this.solid)[kind].push(o);
  }
  /** everything drawn inside follows m */
  on(m: Mat, f: () => void) {
    const was = this.m;
    this.m = mul(was, m);
    f();
    this.m = was;
  }
  /** like on, and it also arrives on its own when the scene opens */
  part(m: Mat, f: () => void) {
    const k = this.n++ * 0.045;
    const e = this.enter >= 1 ? 1 : pop(k, k + 0.55, this.enter);
    if (e < 0.01) return;
    this.on(e === 1 ? m : mul(m, mul(move(0, (1 - e) * 0.7, 0), size(e))), f);
  }
  /** full sizes; r is the corner radius; pic goes on the front */
  box(m: Mat, w: number, h: number, d: number, r: number, k: Skin, pic?: string) {
    const q = Math.min(r, w / 2, h / 2, d / 2);
    this.add(BOX, mul(this.m, m), [w / 2, h / 2, d / 2, q], k, pic);
  }
  ball(m: Mat, r: number, k: Skin) {
    this.add(BOX, mul(this.m, m), [r, r, r, r], k);
  }
  /** an upright cylinder; top is how wide its top is next to its foot; pic goes on the top */
  cyl(m: Mat, r: number, h: number, k: Skin, o: { top?: number; bevel?: number; pic?: string } = {}) {
    this.add(CYL, mul(this.m, m), [r, h / 2, o.top ?? 1, Math.min(o.bevel ?? 0.03, r, h / 2)], k, o.pic);
  }
  /** a ring lying flat */
  ring(m: Mat, r: number, thick: number, k: Skin, part = 1) {
    this.add(RING, mul(this.m, m), [r, part, 0, thick], k);
  }
  cable(p: [V3, V3, V3, V3], r: number, k: Skin, upto = 1) {
    if (this.enter < 1) upto *= this.enter;
    const w = p.map((q) => [
      this.m[0] * q[0] + this.m[1] * q[1] + this.m[2] * q[2] + this.m[3],
      this.m[4] * q[0] + this.m[5] * q[1] + this.m[6] * q[2] + this.m[7],
      this.m[8] * q[0] + this.m[9] * q[1] + this.m[10] * q[2] + this.m[11],
    ]).flat();
    this.add(TUBE, w, [upto, 0, 0, r], k);
  }
}

export const along = (p: [V3, V3, V3, V3], t: number): V3 => {
  const s = 1 - t, a = s * s * s, b = 3 * s * s * t, c = 3 * s * t * t, d = t * t * t;
  return [0, 1, 2].map((i) => p[0][i] * a + p[1][i] * b + p[2][i] * c + p[3][i] * d) as V3;
};

export type Scene = {
  /** seconds in one round, and the moment that explains the scene best when it stands still */
  loop: number;
  still: number;
  yaw?: number;
  pitch?: number;
  dist?: number;
  to?: V3;
  pics?: Record<string, Pic>;
  draw: (s: Kit, t: number, c: Paint) => void;
};
