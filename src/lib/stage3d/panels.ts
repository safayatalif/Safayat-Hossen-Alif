import { glazed, matte, type Kit, type Paint, type Pic, type Scene, type Skin } from "./kit";
import { mix, move, mul, pop, size, step, turn, wave, type Mat, type V3 } from "./math";
import { say, tick } from "./pics";

/* The site's service drawings are built from panels, pills and lines on a sheet of 100 by 80.
   These helpers put the same sheet into the room: every piece is solid, stands at its own depth and throws a shadow. */
const U = 0.043;
export const px = (x: number) => (x - 50) * U;
export const py = (y: number) => (79 - y) * U + 0.08;
export const at = (x: number, y: number, z: number): V3 => [px(x), py(y), z];
export const put = (x: number, y: number, z: number): Mat => move(px(x), py(y), z);
export const len = (n: number) => n * U;

/** a panel by its left, top, width and height on the sheet; z is its middle */
export const slab = (s: Kit, x: number, y: number, w: number, h: number, z: number, k: Skin, pic?: string, d = 0.18) => s.box(put(x + w / 2, y + h / 2, z), w * U, h * U, d, 0.085, k, pic);

/** what is printed on a panel; 8 dots for each step of the sheet */
export const print = (w: number, h: number, draw: Pic[2]): Pic => [w * 8, h * 8, draw];

const PILL = 7.6;
const wide = (s: string, mark = false) => s.length * 2.02 + (mark ? 12 : 7);
/** words for pills: "✓word" has a tick in front; each word is made in the ink and in the light colour */
export const words = (...all: string[]): Record<string, Pic> => Object.fromEntries(all.flatMap((s) => (["ink", "on"] as const).map((tone) => {
  const mark = s[0] === "✓", txt = mark ? s.slice(1) : s, w = Math.round(wide(txt, mark) * 8), h = Math.round(PILL * 8);
  return [`${s}/${tone}`, [w, h, (g, W, H, c) => {
    if (mark) tick(g, 40, H / 2 - 2, 11, c[tone], 5);
    say(g, txt, mark ? W / 2 + 20 : W / 2, H / 2 - 2, 28, c[tone], { mid: true, mono: true, w: 700, max: W - (mark ? 70 : 28) });
  }] as Pic];
})));

/** a pill with a word on it, by its middle; k is how far it has arrived */
export function pill(s: Kit, c: Paint, x: number, y: number, z: number, word: string, on: boolean, k = 1, tilt = 0) {
  if (k < 0.02) return;
  const mark = word[0] === "✓", w = wide(mark ? word.slice(1) : word, mark);
  s.on(mul(put(x, y, z), mul(turn(0, tilt, 0), size(k))), () => s.box(move(0, 0, 0), w * U, PILL * U, 0.24, 0.12, on ? glazed(c.dark) : glazed(c.card), `${word}/${on ? "on" : "ink"}`));
}

/** in at a, out at b */
export const show = (t: number, a: number, b: number) => (t < a ? 0 : pop(a, a + 0.45, t) * (1 - step(b, b + 0.35, t)));

/** bars that stand for lines of text */
export const bar = (s: Kit, x: number, y: number, w: number, z: number, k: Skin, grow = 1, h = 1.7) => {
  if (grow > 0.02) s.box(put(x + (w * grow) / 2, y, z), w * grow * U, h * U, 0.07, 0.034, k);
};
export const soft = (c: Paint, k = 0.3): Skin => matte([mix(c.card[0], c.ink[0], k), mix(c.card[1], c.ink[1], k), mix(c.card[2], c.ink[2], k)]);



/** a chat bubble by its left, top, width and height */
export const bubble = (s: Kit, x: number, y: number, w: number, h: number, z: number, k: Skin, pic: string, inn = 1) => {
  if (inn > 0.02) s.on(mul(put(x + w / 2, y + h / 2, z), size(inn)), () => s.box(move(0, 0, 0), w * U, h * U, 0.2, 0.1, k, pic));
};

/** a mouse pointer with a body */
export const pointer = (s: Kit, x: number, y: number, z: number, c: Paint) => s.on(mul(put(x, y, z), mul(turn(0, 0, 28), size(1.25))), () => {
  const k = glazed(c.ink);
  s.cyl(mul(move(0, -0.16, 0), size(1, 1, 0.42)), 0.17, 0.36, k, { top: 0.08, bevel: 0.03 });
  s.box(move(0, -0.4, 0), 0.085, 0.22, 0.12, 0.035, k);
});

/** the whole drawing turns a little from side to side, so its depth can be seen */
export function scene(o: Omit<Scene, "draw"> & { sway?: number; draw: (s: Kit, t: number, c: Paint) => void }): Scene {
  const { sway = 7, draw, ...rest } = o;
  return { yaw: -20, pitch: 11, dist: 9.4, to: [0, 1.72, 0], ...rest, draw: (s, t, c) => s.on(turn(0, wave(t / o.loop) * sway, 0), () => draw(s, t, c)) };
}
