import { chain, clamp, ease, move, rotX, rotY, rotZ, size, type Mat4, type V3 } from "./math";
import { Mesh, type Slot } from "./mesh";
import { blank, onPage, part, type Model, type Part, type Rect } from "./scene";

/**
 * The cartoon of Safayat as a solid figure: soft round shapes, hair swept back, short beard, black polo, watch.
 * The still shapes come ready made from toon-shape/ (see scripts/cartoon/bake.py); the eyes are made here, because they move.
 * On the page a unit is a pixel of the drawing in Toon.tsx, with x from its middle line; the shapes are about a hundred times smaller.
 */
type Rgb = readonly [number, number, number];
const lin = (h: string): Rgb => [1, 3, 5].map((k) => (parseInt(h.slice(k, k + 2), 16) / 255) ** 2.2) as unknown as Rgb;
const COLOUR = {
  skin: ["#f0ba97", "tint"], hair: ["#241a16", "tint"], beard: ["#8d6550", "tint"], stache: ["#5f4235", "tint"], maw: ["#6b2b27", "tint"], white: ["#ffffff", "tint"],
  shirt: ["#24272c", "tint"], trim: ["#30343a", "tint"], button: ["#e8e8e6", "tint"], strap: ["#3a3d42", "tint"], steel: ["#d5d8dc", "metal"], dial: ["#1b1d20", "ink"],
  iris: ["#5a3524", "tint"], pupil: ["#1a1210", "tint"],
} as const satisfies Record<string, readonly [string, Slot]>;
type Colour = keyof typeof COLOUR;

/** one ready made shape: colour, the group it moves with, how many points and triangles, and the packed numbers */
export type Packed = { readonly c: string; readonly g: string; readonly n: number; readonly t: number; readonly d: string };
export type Pose = "stand" | "wave";
/** the shapes for a pose; they are only loaded when he is about to be seen */
export const loadToon = async (pose: Pose): Promise<readonly Packed[]> => {
  const [a, b] = await Promise.all([import("./toon-shape/base"), pose === "wave" ? import("./toon-shape/wave") : import("./toon-shape/stand")]);
  return [...a.default, ...b.default];
};

const GRID = 900;
/** the numbers of a shape back into points and triangles; the reverse of pack() in bake.py */
const unpack = ({ c, n, t, d }: Packed): Part => {
  const raw = atob(d), [hex, slot] = COLOUR[c as Colour], m = new Mesh(), k = new Mesh().use(slot).ball(1, 4).v[6];
  let at = 0, last = -1;
  const num = () => { let v = 0, s = 0, b; do { b = raw.charCodeAt(at++); v |= (b & 127) << s; s += 7; } while (b & 128); return v; };
  for (let i = 0; i < t * 3; i++) { const q = num(); m.i.push(q ? last - q + 1 : ++last); }
  const p = [0, 0, 0];
  for (let i = 0; i < n * 3; i++) { const q = num(); p[i % 3] += q & 1 ? -(q + 1) / 2 : q / 2; if (i % 3 === 2) m.v.push(p[0] / GRID, p[1] / GRID, p[2] / GRID, 0, 0, 1, k); }
  const side = () => ((raw.charCodeAt(at++) << 24) >> 24) / 127;
  for (let i = 0; i < n; i++) {
    let x = side(), y = side();
    const z = 1 - Math.abs(x) - Math.abs(y);
    if (z < 0) [x, y] = [(1 - Math.abs(y)) * (x < 0 ? -1 : 1), (1 - Math.abs(x)) * (y < 0 ? -1 : 1)];
    const l = Math.hypot(x, y, z) || 1;
    m.v[i * 7 + 3] = x / l; m.v[i * 7 + 4] = y / l; m.v[i * 7 + 5] = z / l;
  }
  return { ...part(m), tint: [...lin(hex), 1] };
};
const paint = (mesh: Mesh, c: Colour): Part => ({ ...part(mesh), tint: [...lin(COLOUR[c][0]), 1] });
const on = (c: Colour) => new Mesh().use(COLOUR[c][1]);

// ---------- eyes, in units of the head ----------
const EYE: V3 = [0.345, 0.03, 0.8796], BALL: V3 = [0.165, 0.155, 0.1], IRIS = 0.108;
/** the middle of an eye, turned a little outwards; s = -1 is on the left of the picture */
const eyeAt = (s: number) => chain(move(s * EYE[0], EYE[1], EYE[2]), rotY(s * 0.08));
/** the edge of the open upper lid: how high it lies on a ball of size 1, by place across the eye (-1 to 1) */
const edge = (x: number) => Math.min(1.5, Math.asin(Math.min(1, (0.3 + 0.6 * (1 - x * x)) / Math.sqrt(Math.max(1e-6, 1 - x * x)))));
/** a ball that is flatter than it is wide, with the shading of its true shape */
const oval = (m: Mesh, [x, y, z]: V3, [a, b, c]: V3, seg: number) =>
  m.sheet(seg, seg / 2, (u, v) => { const w = u * Math.PI * 2, h = (0.5 - v) * Math.PI, k = Math.cos(h); return [x + a * k * Math.sin(w), y + b * Math.sin(h), z + c * k * Math.cos(w)]; });
const lid = () => {
  const n = 28, on1 = (x: number, e: number, k: number): V3 => { const c = Math.sqrt(1 - x * x) * k; return [x * k, Math.sin(e) * c, Math.cos(e) * c]; };
  const skin = on("skin").sheet(n, 10, (u, v) => { const x = Math.sin((u - 0.5) * Math.PI * 0.93); return on1(x, edge(x) + v * 2.1, 1.05); });
  const line = on("hair"), pts = Array.from({ length: 15 }, (_, k): V3 => { const x = (k / 14) * 1.94 - 0.97; return on1(x, edge(x), 1.1); });
  // thick in the middle, thin at both ends
  line.skin(40, 8, (u, v) => {
    const q = clamp(u, 0, 0.9999) * 14, i = Math.floor(q), f = q - i, a = pts[i], b = pts[i + 1], r = 0.045 + 0.13 * Math.sin(Math.PI * clamp(u)) ** 0.8, w = v * Math.PI * 2;
    const c = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * f), h = Math.hypot(c[1], c[2]) || 1, dy = b[1] - a[1], dx = b[0] - a[0], l = Math.hypot(dx, dy) || 1;
    // across the line: up along the picture, and out of the ball
    return [c[0] - (dy / l) * Math.cos(w) * r, c[1] + (dx / l) * Math.cos(w) * r, c[2] + (Math.sin(w) * r * 1.2 * Math.max(0.4, c[2] / h))];
  }, "v");
  return [skin, line] as const;
};

/** where the head turns, how large it is on the body, and the elbow of the waving arm */
const NECK: V3 = [0, 1.22, 0], HEAD = 0.92, ELBOW: V3 = [1.5526, -1.027, 0.16];
/** one unit of the shapes in pixels of the drawing, and the height of the neck there */
const ONE = { stand: 108, wave: 100 }, BASE = { stand: 360, wave: 352 };

export class ToonScene implements Model {
  readonly frame = blank({ key: [-0.5, 0.8, 1.1], soft: 0.9, tone: [0.92, 0.78, 1.05] });
  private rect: Rect; private pose: Pose;
  private head: Part[] = []; private body: Part[] = []; private arm: Part[] = [];
  private lids: Part[][] = []; private looks: Part[][] = [];
  /** where the page wants him to look, -1 to 1 both ways */
  gaze: () => readonly [number, number] = () => [0, 0];
  private g = [0, 0];

  constructor(rect: Rect, pose: Pose, shapes: readonly Packed[]) {
    this.rect = rect;
    this.pose = pose;
    for (const s of shapes) (s.g === "head" ? this.head : s.g === "arm" ? this.arm : this.body).push(unpack(s));
    const ball = oval(on("white"), [0, 0, 0], BALL, 32), [skin, line] = lid();
    const iris = oval(on("iris"), [0, 0, 0], [IRIS, IRIS, 0.016], 28), dot = oval(on("pupil"), [0, 0, 0.009], [IRIS * 0.55, IRIS * 0.55, 0.013], 20);
    const glint = oval(on("white"), [-IRIS * 0.35, IRIS * 0.4, 0.017], [IRIS * 0.27, IRIS * 0.27, 0.01], 14);
    const all: Part[] = [];
    for (const s of [-1, 1]) {
      all.push(paint(ball, "white"));
      all[all.length - 1].m = eyeAt(s);
      this.lids.push([paint(skin, "skin"), paint(line, "hair")]);
      this.looks.push([paint(iris, "iris"), paint(dot, "pupil"), paint(glint, "white")]);
    }
    this.balls = all;
    this.frame.parts = [...this.body, ...this.arm, ...this.head, ...all, ...this.lids.flat(), ...this.looks.flat()];
    this.frame.around = { at: [0, -330, 0], r: 300 };
  }
  private balls: Part[];

  step(t: number, dt: number, look: readonly [number, number], still: boolean) {
    const f = this.frame, r = this.rect;
    onPage(f, r, 0, 300, 1500, 700);
    const [gx, gy] = this.gaze(), k = still ? 1 : 1 - Math.exp(-dt * 4);
    this.g[0] += (clamp(gx + look[0] * 0.7, -1) - this.g[0]) * k;
    this.g[1] += (clamp(gy + look[1] * 0.6, -1) - this.g[1]) * k;
    const [lx, ly] = this.g, s = still ? 0 : 1;
    const turn = lx * 0.42 + s * Math.sin(t * 0.6) * 0.17, nod = ly * 0.12 + s * Math.sin(t * 0.83 + 1) * 0.025, tip = -lx * 0.05 + s * Math.sin(t * 0.47) * 0.025;
    const breath = s * Math.sin(t * 1.37);
    // the whole figure turns a little with the head, so its depth shows
    const all = chain(move(0, -BASE[this.pose]), rotY(turn * 0.35), size(ONE[this.pose]));
    const put = (parts: Part[], m: Mat4) => parts.forEach((p) => { p.m = m; });
    const body = chain(all, size(1, 1 + breath * 0.004, 1 + breath * 0.012));
    put(this.body, body);
    const head = chain(all, move(NECK[0], NECK[1] + breath * 0.011, NECK[2]), rotY(turn * 0.65), rotZ(tip), rotX(nod + 0.02), size(HEAD));
    put(this.head, head);
    // a blink every few seconds: the upper lids roll down over the eyes
    const c = t % 5.4, shut = still ? 0 : ease(5.0, 5.08, c) * (1 - ease(5.14, 5.28, c));
    [-1, 1].forEach((e, j) => {
      const eye = chain(head, eyeAt(e));
      this.balls[j].m = eye;
      put(this.lids[j], chain(eye, size(BALL[0], BALL[1], BALL[2] * 1.32), rotX(shut * 2 + Math.max(0, ly) * 0.18)));
      // the iris slides over the ball
      const x = -e * -0.004 + lx * 0.042, y = -ly * 0.028 - 0.004, q = Math.sqrt(1 - (x / BALL[0]) ** 2 - (y / BALL[1]) ** 2);
      put(this.looks[j], chain(eye, move(x, y, BALL[2] * q - 0.002 - ease(0.6, 0.95, shut) * 0.03), rotY(x * 2.2), rotX(-y * 2.2)));
    });
    put(this.arm, chain(body, move(...ELBOW), rotZ(s * Math.sin(t * 4.2) * 0.13 - 0.02), move(-ELBOW[0], -ELBOW[1], -ELBOW[2])));
    return !still;
  }
}
