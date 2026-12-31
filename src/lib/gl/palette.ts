import { SLOT } from "./mesh";

export type Rgb = [number, number, number];
/** the materials of a theme, ready for the shader: colour + roughness, then metal, varnish, glow, light through paper */
export type Palette = { col: Float32Array; mat: Float32Array; ink: Rgb; paper: Rgb };

/** the theme variables the scenes read */
export const THEME_VARS = ["--card", "--ac", "--ac-lite", "--dark", "--tint", "--ink", "--paper"] as const;

const linear = (v: number) => (v / 255) ** 2.2;
/** any colour a build may leave in the style sheet: #rgb, #rrggbb, with or without alpha, and rgb() */
export const hex = (s: string): Rgb => {
  const v = s.trim();
  if (v[0] !== "#") {
    const n = v.match(/[\d.]+/g)?.slice(0, 3).map(Number) ?? [];
    if (n.length < 3) throw new Error(`colour ${v}`);
    return n.map(linear) as Rgb;
  }
  const h = v.slice(1), k = h.length < 6 ? 1 : 2;
  return [0, 1, 2].map((i) => linear(parseInt(h.substr(i * k, k).padStart(2, h[i * k]), 16))) as Rgb;
};
const blend = (a: Rgb, b: Rgb, t: number): Rgb => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * t) as Rgb;

export function makePalette(read: (name: (typeof THEME_VARS)[number]) => string): Palette {
  const [card, ac, lite, dark, tint, ink, paper] = THEME_VARS.map((n) => hex(read(n)));
  const col = new Float32Array(32), mat = new Float32Array(32);
  const set = (k: number, c: Rgb, rough: number, metal = 0, varnish = 0, glow = 0, thin = 0) => {
    col.set([...c, rough], k * 4);
    mat.set([metal, varnish, glow, thin], k * 4);
  };
  set(SLOT.card, blend(card, tint, 0.1).map((v) => v * 0.8) as Rgb, 0.62, 0, 0.15, 0, 0.6);
  set(SLOT.ac, ac, 0.42, 0, 0.8, 0, 0.4);
  set(SLOT.lite, lite, 0.42, 0, 0.8, 0, 0.4);
  set(SLOT.dark, dark, 0.38, 0, 1);
  set(SLOT.tint, tint, 0.58, 0, 0.3);
  set(SLOT.ink, blend(ink, dark, 0.35), 0.36, 0, 1);
  set(SLOT.metal, blend([0.82, 0.8, 0.76], tint, 0.35), 0.26, 1);
  set(SLOT.glow, lite, 0.5, 0, 0, 0.9);
  return { col, mat, ink: blend(ink, dark, 0.3), paper };
}

/** part of the way from one theme to another */
export const between = (a: Palette, b: Palette, t: number): Palette => {
  const f = (x: Float32Array, y: Float32Array) => x.map((v, k) => v + (y[k] - v) * t);
  return { col: f(a.col, b.col), mat: b.mat, ink: blend(a.ink, b.ink, t), paper: blend(a.paper, b.paper, t) };
};
