import { CHROME, glass, glazed, lamp, matte, PAPER, rubber, STEEL, stone, type Kit, type Paint, type Skin } from "./kit";
import { I, mix3, move, mul, turn, type Mat, type V3 } from "./math";

/* Things that turn up in more than one scene. */

/** the slab a scene stands on; its top is at 0.18 */
export const TOP = 0.18;
export const base = (s: Kit, k: Skin, w = 5, d = 3) => s.part(I, () => s.box(move(0, TOP / 2, 0), w, TOP, d, 0.09, k));
export const ground = (c: Paint): Skin => stone(mix3(c.tint, c.ac, 0.34));

export function monitor(s: Kit, m: Mat, w: number, h: number, pic: string, c: Paint) {
  s.part(m, () => {
    s.box(move(0, 0.05, -0.05), w * 0.42, 0.08, 0.55, 0.04, STEEL);
    s.box(move(0, 0.3, -0.1), 0.14, 0.6, 0.08, 0.04, STEEL);
    s.box(mul(move(0, 0.38 + h / 2, 0), turn(-5, 0, 0)), w, h, 0.1, 0.05, rubber(c.ink), pic);
  });
}

/** a phone that stands on its foot edge */
export function phone(s: Kit, m: Mat, pic: string, k: Skin, w = 0.78, h = 1.5) {
  s.on(m, () => {
    s.box(move(0, h / 2, 0), w, h, 0.11, 0.05, k);
    s.box(move(0, h / 2, 0.05), w - 0.08, h - 0.08, 0.03, 0.015, k, pic);
  });
}

/** a rounded plate with a word on it, standing up */
export const plate = (s: Kit, m: Mat, w: number, h: number, pic: string, k: Skin, d = 0.09) => s.box(mul(m, move(0, h / 2, 0)), w, h, d, Math.min(0.08, h / 2, d / 2), k, pic);

export const pawn = (s: Kit, m: Mat, k: Skin, z = 1) => s.on(m, () => {
  s.cyl(move(0, 0.03 * z, 0), 0.15 * z, 0.06 * z, k, { bevel: 0.02 });
  s.cyl(move(0, 0.2 * z, 0), 0.13 * z, 0.32 * z, k, { top: 0.45, bevel: 0.03 });
  s.ball(move(0, 0.42 * z, 0), 0.12 * z, k);
});

export function gear(s: Kit, m: Mat, r: number, k: Skin, teeth = 10) {
  s.on(m, () => {
    s.cyl(I, r * 0.82, 0.16, k, { bevel: 0.03 });
    for (let i = 0; i < teeth; i++) s.box(mul(turn(0, (i * 360) / teeth, 0), move(r * 0.88, 0, 0)), r * 0.3, 0.15, r * 0.26, 0.025, k);
    s.cyl(I, r * 0.26, 0.2, STEEL);
  });
}

/** a magnifying glass; its lens lies flat, the handle points to +x */
export const lens = (s: Kit, m: Mat, r: number, c: Paint) => s.on(m, () => {
  s.ring(I, r, 0.06, CHROME);
  s.cyl(I, r - 0.03, 0.05, glass(c.tint2, 0.96), { bevel: 0.02 });
  s.cyl(mul(move(r + 0.16, 0, 0), turn(0, 0, 90)), 0.05, 0.24, CHROME);
  s.cyl(mul(move(r + 0.62, 0, 0), turn(0, 0, 90)), 0.09, 0.76, glazed(c.ac), { bevel: 0.05 });
});

export const tree = (s: Kit, x: number, z: number, h: number, c: Paint, y = TOP) => s.part(move(x, y, z), () => {
  s.cyl(move(0, h * 0.2, 0), 0.045, h * 0.4, matte([0.25, 0.16, 0.09]));
  s.ball(move(0, h * 0.58, 0), h * 0.3, matte(c.ac));
  s.ball(move(h * 0.14, h * 0.44, h * 0.08), h * 0.2, matte(c.ac));
});

export const envelope = (s: Kit, m: Mat, c: Paint, w = 0.8) => s.on(m, () => {
  const h = w * 0.64, q = Math.hypot(w / 2, h * 0.52), a = (Math.atan2(h * 0.52, w / 2) * 180) / Math.PI;
  s.box(I, w, h, 0.07, 0.03, PAPER);
  for (const e of [-1, 1]) s.box(mul(move((e * w) / 4, h * 0.24, 0.04), turn(0, 0, e * a)), q, 0.028, 0.02, 0.01, matte(c.dark));
  s.cyl(mul(move(0, -0.02, 0.05), turn(90, 0, 0)), w * 0.085, 0.03, glazed(c.ac), { bevel: 0.012 });
});

/** a small round light on a stand that can be on or off */
export const bulb = (s: Kit, p: V3, r: number, on: boolean, c: Paint) => {
  s.cyl(move(p[0], p[1], p[2]), r * 1.35, r * 0.7, STEEL, { bevel: 0.015 });
  s.ball(move(p[0], p[1] + r * 0.75, p[2]), r, on ? lamp(c.lite) : { c: c.dark, rough: 0.12, coat: 0.9 });
};
