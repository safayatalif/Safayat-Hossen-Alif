import { chain, ease, move, rotX, rotY, rotZ, size, type V3 } from "./math";
import { Mesh, type Slot } from "./mesh";
import { blank, onPage, part, type Model, type Part, type Rect } from "./scene";

/**
 * The cartoon of Safayat as a solid figure, built over the drawing in Toon.tsx: same face, hair, beard, polo and watch at the
 * same places. Units are the drawing's own pixels, with x from its middle line (180) and y down, as in the drawing.
 */
type Tint = readonly [number, number, number, number];
const lin = (h: string): Tint => [1, 3, 5].map((k) => (parseInt(h.slice(k, k + 2), 16) / 255) ** 2.2).concat(1) as unknown as Tint;
const SKIN = lin("#ecb794"), EAR = lin("#d99c78"), SHADE = lin("#dfa682"), BEARD = lin("#9c7660"), CHIN = lin("#7d5c4b"), STACHE = lin("#4a332a"), HAIR = lin("#1f1714"), BROW = lin("#1c1411");
const LIP = lin("#a9614c"), WHITE = lin("#fbfaf6"), IRIS = lin("#5a3524"), BLACK = lin("#100a08");
const SHIRT = lin("#16181b"), TRIM = lin("#22252a"), HEM = lin("#363a42"), BUTTON = lin("#e6e6e6"), STEEL = lin("#cfd2d7"), DIAL = lin("#17181b");

const TAU = Math.PI * 2, rad = Math.PI / 180;
/** the drawing's y runs down, the scene's runs up */
const P = (x: number, y: number, z: number): V3 => [x, -y, z];

/** one slice of a round body: height, middle, half width, how far it reaches forwards and backwards */
type Cut = readonly [y: number, x: number, w: number, front: number, back: number];

/** a body through slices, smooth from one to the next */
class Loft {
  readonly cuts: readonly Cut[];
  /** 2 is round, more is squarer */
  readonly k: number;
  constructor(cuts: readonly Cut[], k = 2.2) { this.cuts = cuts; this.k = k; }
  private table: [number, number, number, number][] | null = null;
  /** middle, half width, front and back at a height; looked up in a table, as it is asked for thousands of points */
  at(y: number): [number, number, number, number] {
    const y0 = this.cuts[0][0], n = 240, q = Math.max(0, Math.min(n, ((y - y0) / (this.cuts[this.cuts.length - 1][0] - y0)) * n));
    this.table ??= Array.from({ length: n + 1 }, (_, k) => this.cut(y0 + ((this.cuts[this.cuts.length - 1][0] - y0) * k) / n));
    const i = Math.min(n - 1, Math.floor(q)), a = this.table[i], b = this.table[i + 1], t = q - i;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t];
  }
  private cut(y: number): [number, number, number, number] {
    const c = this.cuts, n = c.length - 1;
    let i = 0;
    while (i < n - 1 && y > c[i + 1][0]) i++;
    const h = c[i + 1][0] - c[i][0], t = Math.max(0, Math.min(1, (y - c[i][0]) / h));
    return [1, 2, 3, 4].map((j) => {
      const d = (a: number, b: number) => (c[b][j] - c[a][j]) / (c[b][0] - c[a][0]);
      // slopes that never overshoot, so a jaw stays a jaw
      const s = d(i, i + 1), l = i ? d(i - 1, i) : s, r = i < n - 1 ? d(i + 1, i + 2) : s;
      const m = (a: number, b: number) => (a * b <= 0 ? 0 : (2 * a * b) / (a + b));
      const m0 = i ? m(l, s) : s, m1 = i < n - 1 ? m(s, r) : s, t2 = t * t, t3 = t2 * t;
      return c[i][j] * (2 * t3 - 3 * t2 + 1) + m0 * h * (t3 - 2 * t2 + t) + c[i + 1][j] * (3 * t2 - 2 * t3) + m1 * h * (t3 - t2);
    }) as [number, number, number, number];
  }
  /** a point of the skin: a = 0 is straight ahead, a quarter turn is the right side of the picture; `out` lifts it off */
  on(a: number, y: number, out = 0): V3 {
    const [x, w, f, b] = this.at(y), s = Math.sin(a), c = Math.cos(a), e = 2 / this.k;
    const px = Math.sign(s) * Math.abs(s) ** e, pz = Math.sign(c) * Math.abs(c) ** e;
    return P(x + px * (w + out), y, pz * ((c > 0 ? f : b) + out));
  }
  /** how far forward the skin is at a point of the picture */
  z(x: number, y: number) {
    const [m, w, f] = this.at(y), q = Math.min(1, Math.abs(x - m) / w);
    return f * (1 - q ** this.k) ** (1 / this.k);
  }
  mesh(m: Mesh, nu = 40, nv = 40) {
    const y0 = this.cuts[0][0], y1 = this.cuts[this.cuts.length - 1][0];
    // more slices near both ends, where it closes
    return m.skin(nv, nu, (v, u) => this.on(u * TAU, y0 + (y1 - y0) * (0.5 - 0.5 * Math.cos(Math.PI * v))), "v");
  }
}

const HEAD = new Loft([
  [92, 0, 3, 3, 3], [97, 0, 26, 24, 28], [112, 0, 46, 42, 50], [138, 0, 58, 53, 62], [170, 0, 62, 57, 65], [204, 0, 61, 57, 60], [230, 0, 58.5, 57, 48],
  [252, 0, 53.5, 57, 36], [270, 0, 45, 56.5, 24], [284, 0, 34, 54, 12], [294, 0, 22, 48, 0], [300, 0, 11, 39, -10], [302, 0, 2, 30, -18],
]);
const TORSO = new Loft([
  [326, 0, 24, 20, 24], [333, 0, 40, 27, 32], [345, 0, 66, 35, 38], [360, 0, 82, 41, 42], [382, 0, 88, 46, 44], [430, 0, 87, 49, 44], [520, 0, 87, 47, 43], [660, 0, 90, 47, 44],
], 2.5);

/** a limb along points, its thickness given at each */
const limb = (m: Mesh, pts: readonly (readonly [number, number, number, number])[], n = 26, sides = 22) => {
  const at = (v: number, j: number) => {
    const q = Math.max(0, Math.min(0.99999, v)) * (pts.length - 1), i = Math.floor(q), t = q - i;
    const g = (k: number) => pts[Math.max(0, Math.min(pts.length - 1, k))][j];
    const [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  };
  return m.skin(n, sides, (v, u) => {
    const e = 0.01, dx = at(v + e, 0) - at(v - e, 0), dy = at(v + e, 1) - at(v - e, 1), l = Math.hypot(dx, dy) || 1;
    const r = at(v, 3), c = Math.cos(u * TAU) * r, s = Math.sin(u * TAU) * r;
    return P(at(v, 0) + (-dy / l) * c, at(v, 1) + (dx / l) * c, at(v, 2) + s);
  }, "v");
};

/** line over the face: x and y as in the drawing, lifted by `up` */
const along = (f: (t: number) => readonly [number, number], up: number, n = 12): V3[] =>
  Array.from({ length: n + 1 }, (_, k) => { const [x, y] = f(k / n); return P(x, y, HEAD.z(x, y) + up); });
const quad = (a: readonly [number, number], b: readonly [number, number], c: readonly [number, number]) => (t: number): readonly [number, number] =>
  [(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * b[0] + t * t * c[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * b[1] + t * t * c[1]];

/** a line over the face that swells and thins out: r is its half width along the way, `high` how much it stands up */
const stroke = (m: Mesh, f: (t: number) => readonly [number, number], r: (t: number) => number, high: number, n = 22) => m.skin(n, 12, (u, v) => {
  const t = Math.max(0, Math.min(1, u)), e = 0.01, [x, y] = f(t), a = f(t + e), b = f(t - e), dx = a[0] - b[0], dy = a[1] - b[1], l = Math.hypot(dx, dy) || 1;
  const q = (v - 0.5) * Math.PI, w = Math.sin(q) * r(t), px = x + (-dy / l) * w, py = y + (dx / l) * w;
  return P(px, py, HEAD.z(px, py) - 0.5 + Math.cos(q) * r(t) * high);
});
const tips = (a: number, b: number) => (t: number) => Math.sqrt(Math.max(0, Math.min(1, t / a, (1 - t) / b)));

const paint = (mesh: Mesh, tint: Tint): Part => ({ ...part(mesh), tint });
const on = (slot: Slot) => new Mesh().use(slot);

/** the curls of the drawing, and more of them round the back: angle, height, size */
const CURLS: readonly (readonly [number, number, number])[] = [
  [-56, 92, 15], [-34, 82, 16], [-10, 76, 16], [16, 76, 16], [40, 83, 16], [62, 95, 15],
  [-72, 112, 14], [-44, 108, 15], [-21, 101, 15], [2, 99, 15], [25, 102, 15], [48, 110, 15], [74, 116, 14],
  [-60, 130, 12], [-33, 126, 12], [-11, 121, 13], [13, 121, 13], [35, 127, 12], [60, 133, 12], [-86, 134, 12], [88, 138, 12], [-76, 156, 9], [77, 158, 9],
  [100, 92, 16], [132, 82, 16], [165, 80, 16], [197, 80, 16], [230, 84, 16], [260, 94, 15], [110, 118, 15], [138, 112, 15], [166, 108, 15], [194, 108, 15], [222, 113, 15], [250, 119, 15],
  [122, 146, 14], [150, 142, 14], [180, 140, 14], [210, 143, 14], [238, 148, 14], [130, 176, 13], [163, 174, 13], [197, 174, 13], [230, 177, 13], [180, 206, 12], [146, 208, 12], [214, 208, 12],
];
/** where the hair ends, by angle: the forehead, the temples, over the ears, the neck */
const hairline = (deg: number) => {
  const a = Math.abs(((deg + 540) % 360) - 180);
  const front = 139 + 6 * Math.cos((deg - 26) * 3 * rad);
  return front + (190 - front) * ease(44, 66, a) - 14 * ease(74, 86, a) + 62 * ease(100, 135, a);
};
const HAIR_BASE = new Loft([[70, 0, 3, 3, 3], [73, 0, 26, 26, 30], [86, 0, 52, 48, 56], [110, 0, 66, 61, 70], [140, 0, 68, 63, 74], [180, 0, 66, 61, 72], [215, 0, 62, 58, 62], [245, 0, 52, 50, 44]], 2.1);

const hair = () => {
  const spots = CURLS.map(([a, y, r]) => ({ p: HAIR_BASE.on(a * rad, y, 0), r }));
  return on("tint").skin(132, 68, (u, v) => {
    const deg = u * 360, end = hairline(deg), y = 70 + (end - 70) * (1 - Math.cos((Math.max(0, Math.min(1, v)) * Math.PI) / 2)) ** 0.9;
    const p = HAIR_BASE.on(deg * rad, y, 0);
    // curls that run into each other
    let sum = 0;
    for (const s of spots) {
      const d2 = (p[0] - s.p[0]) ** 2 + (p[1] - s.p[1]) ** 2 + (p[2] - s.p[2]) ** 2;
      sum += Math.exp((s.r * 0.92 * Math.exp(-((d2 / (s.r * s.r * 1.05)) ** 1.5))) / 1.05);
    }
    const lift = 1.05 * Math.log(sum / spots.length + 1);
    // locks that wave from the crown down
    const flow = deg * rad + Math.sin(y * 0.085 + 0.6) * 0.09;
    const wave = (Math.sin(flow * 17 + Math.sin(y * 0.1) * 1.6) * 0.55 + Math.sin(flow * 46 + y * 0.06) * 0.4) * ease(76, 100, y);
    const edge = 1 - ease(0.88, 1, v) ** 2;
    return HAIR_BASE.on(deg * rad, y, (lift + wave + 2) * edge - 9 * (1 - edge));
  }, "u");
};

/** the bearded part of the face: from this height down */
const jaw = (a: number) => {
  const x = Math.abs(Math.sin(a)) * 58;
  return x > 17 ? 281 - 58 * ((x - 17) / 41) ** 1.7 : 273 + 8 * ease(5, 17, x);
};

export type Pose = "stand" | "wave";

export class ToonScene implements Model {
  readonly frame = blank({ key: [-0.55, 0.75, 1.15], soft: 0.45, tone: [1.12, 0.62, 1.04] });
  private rect: Rect; private pose: Pose;
  private head: Part[] = []; private eyes: Part[] = []; private pupils: Part[] = []; private body: Part[] = []; private arm: Part[] = [];
  /** where the page wants him to look, -1 to 1 both ways */
  gaze: () => readonly [number, number] = () => [0, 0];
  private g = [0, 0];

  constructor(rect: Rect, pose: Pose) {
    this.rect = rect;
    this.pose = pose;
    this.build();
    this.frame.parts = [...this.body, ...this.arm, ...this.head, ...this.eyes, ...this.pupils];
    this.frame.around = { at: [0, -330, 0], r: 300 };
  }

  private build() {
    const { head, eyes, pupils, body, arm } = this;
    // face
    head.push(paint(HEAD.mesh(on("card"), 52, 48), SKIN));
    const ears = on("card"), inner = on("card");
    for (const s of [-1, 1]) {
      ears.at(move(s * 62, -208, -4), rotZ(s * -0.1), rotY(s * 0.5), size(9, 18, 11)).ball(1, 24);
      inner.at(move(s * 66.5, -207, 2), rotZ(s * -0.1), rotY(s * 0.5), size(4.5, 11, 6)).ball(1, 18);
    }
    head.push(paint(ears.at(), SKIN), paint(inner.at(), EAR));
    // nose: a ridge that widens into the tip, with its two wings
    const nose = on("card"), tip = HEAD.z(0, 232);
    limb(nose, [[1, 190, HEAD.z(0, 190) - 5, 4.5], [1, 204, HEAD.z(0, 204) - 2, 5], [1.5, 218, tip + 2.5, 6], [2, 232, tip + 7, 7.4]], 22, 24);
    nose.at(move(2, -232, tip + 7), size(7.9, 6.9, 7.8)).ball(1, 28);
    for (const s of [-1, 1]) nose.at(move(2 + s * 6.4, -234, tip + 2.8), size(5.4, 4.7, 6.2)).ball(1, 20);
    head.push(paint(nose.at(), SKIN));
    // brows, moustache, mouth
    const brow = on("tint");
    for (const s of [-1, 1]) stroke(brow, (t) => { const [x, y] = quad([8.5, 185.5], [25, 174.5], [42, 185.5])(t); return [s * x, y]; }, (t) => tips(0.08, 0.5)(t) * (4.1 - 1.4 * t), 0.75);
    head.push(paint(brow, BROW));
    const chin = (a: number, y: number, out: number) => HEAD.on(a, y, out);
    head.push(paint(on("card").skin(48, 16, (u, v) => {
      const a = (u - 0.5) * 2.9, y0 = jaw(a), t = Math.max(0, Math.min(1, v)), y = y0 + (301 - y0) * t;
      return chin(a, y, -0.6 + 2.2 * ease(0, 0.16, t) * (1 - ease(0.9, 1, Math.abs(u - 0.5) * 2)));
    }), BEARD));
    head.push(paint(on("card").skin(14, 10, (u, v) => {
      const x = (u - 0.5) * 2, y = (v - 0.5) * 2, k = Math.sqrt(Math.max(0, 1 - x * x)), px = x * 13, py = 287 + y * 6.5 * k;
      return P(px, py, HEAD.z(px, py) + 1.5 + 1.6 * Math.sqrt(Math.max(0, 1 - x * x - (y * k) ** 2)));
    }), CHIN));
    const stache = on("tint");
    for (const s of [-1, 1]) stroke(stache, (t) => { const [x, y] = quad([-1.5, 249.4], [11, 247.2], [22, 251.4])(t); return [s * x, y]; }, (t) => tips(0.001, 0.8)(t) * 2.8, 0.75);
    head.push(paint(stache, STACHE));
    head.push(paint(stroke(on("tint"), quad([-17, 259.5], [0, 269.5], [17, 259.5]), (t) => tips(0.25, 0.25)(t) * 1.5, 0.7), LIP));
    head.push(paint(stroke(on("card"), quad([-9, 268.6], [0, 272.4], [9, 268.6]), (t) => tips(0.5, 0.5)(t) * 2.4, 0.9), lin("#d9977a")));
    // hair, with the lock that falls on the forehead
    head.push(paint(hair(), HAIR));
    const locks = on("tint");
    ([[[2, 134], [-6, 158], [-31, 146], 4.6], [[20, 134], [16, 152], [0, 153], 3.6], [[-22, 132], [-36, 142], [-44, 158], 3.6], [[36, 134], [46, 146], [48, 162], 3.4]] as const).forEach(([a, b, c, r]) => {
      const f = quad(a, b, c);
      limb(locks, Array.from({ length: 7 }, (_, k) => { const t = k / 6, [x, y] = f(t); return [x, y, HEAD.z(x, y) + 3.4 - 2.2 * t, r * (1 - t * t * 0.86)] as const; }), 20, 12);
    });
    head.push(paint(locks, HAIR));
    // eyes
    const white = on("tint"), lid = on("tint");
    for (const s of [-1, 1]) {
      const x = s * 24, z = HEAD.z(24, 203);
      white.at(move(x, -203, z - 3.4), rotY(s * 0.16), size(12.2, 7.8, 6.4)).ball(1, 28);
      stroke(lid.at(), quad([x - 13 + s, 201 - s * 0.8], [x, 189.5], [x + 13 + s, 201 + s * 0.8]), (t) => tips(0.3, 0.3)(t) * 1.7, 1);
      const iris = on("tint"), dot = on("tint"), glint = on("glow");
      iris.at(size(6, 6, 1.6)).ball(1, 24);
      dot.at(move(0, 0, 0.9), size(3.2, 3.2, 1.1)).ball(1, 18);
      glint.at(move(-1.9, 2.1, 1.6), size(1.5, 1.5, 0.7)).ball(1, 12);
      pupils.push(paint(iris, IRIS), paint(dot, BLACK), paint(glint, WHITE));
    }
    eyes.push(paint(white.at(), WHITE), paint(lid, BROW));

    // body
    body.push(paint(limb(on("card"), [[0, 262, -8, 22], [0, 290, -6, 22], [0, 320, -2, 24], [0, 350, 2, 28]], 16, 28), SKIN));
    body.push(paint(TORSO.mesh(on("tint"), 60, 48), SHIRT));
    const open = on("card").skin(12, 12, (u, v) => { const t = Math.max(0, Math.min(1, v)), x = (u - 0.5) * 2 * 17 * (1 - t), y = 327 + 39 * t; return P(x, y, Math.max(TORSO.z(x, y), 23 + 13 * t) + 1.6 - Math.abs(x) * 0.12); });
    body.push(paint(open, SHADE));
    // collar: a band round the neck that lies down into two points
    const collar = on("tint");
    for (const s of [-1, 1]) collar.skin(44, 10, (u, v) => {
      const q = Math.max(0, Math.min(1, u)), t = Math.max(0, Math.min(1, v)), a = s * (0.32 + q * 2.9);
      const drop = 13 + 27 * (1 - ease(0, 0.34, q)), r0 = 27 + 1.5 * t, fall = t * drop;
      const y = 326 - 4 * ease(0.3, 0.8, q) + 6 * (1 - ease(0, 0.5, q)) + fall;
      const x = Math.sin(a) * (r0 + t * (9 + 14 * (1 - ease(0, 0.4, q)))), z = Math.cos(a) * (r0 + t * 9);
      return P(x, y, (z > 0 ? Math.max(z, TORSO.z(x, y)) + 3.6 : z) + 2.2 * Math.sin(t * Math.PI));
    });
    body.push(paint(collar, TRIM));
    const placket = on("tint").skin(8, 20, (u, v) => { const x = (u - 0.5) * 13, y = 362 + 68 * Math.max(0, Math.min(1, v)), e = Math.min(1, 6 * Math.min(u, 1 - u, v * 4, (1 - v) * 4) + 0.02); return P(x, y, TORSO.z(x, y) + 2.6 * Math.sqrt(Math.max(0, e)) - 0.4); });
    body.push(paint(placket, TRIM));
    const buttons = on("tint");
    for (const y of [384, 410]) buttons.at(move(0, -y, TORSO.z(0, y) + 2.6), rotX(Math.PI / 2)).cyl(3, 2, 0.8, 20);
    body.push(paint(buttons.at(), BUTTON));

    const wave = this.pose === "wave";
    const sleeve = on("tint"), hem = on("tint"), skin = on("card"), strap = on("tint"), dial = on("ink");
    for (const s of [-1, 1]) {
      if (s > 0 && wave) continue;
      limb(sleeve, [[s * 50, 364, -2, 12], [s * 70, 368, -1, 24], [s * 90, 396, 0, 25], [s * 99, 436, 2, 23.5], [s * 103, 473, 3, 22]], 26, 28);
      hem.at(move(s * 103, -472, 3), rotZ(s * -0.06)).ring(21.2, 1.9, 40, 8).at();
      limb(skin, [[s * 101, 456, 3, 17], [s * 103, 490, 4, 17], [s * 101, 530, 7, 14.5], [s * 97, 562, 11, 11.5], [s * 95, 600, 14, 12], [s * 95, 660, 16, 12]], 26, 24);
    }
    if (!wave) {
      strap.at(move(98.5, -548, 9.5), rotZ(0.08), rotX(0.1), size(1, 4.4, 1)).ring(12.6, 1.5, 36, 8);
      dial.at(move(103, -548, 21), rotY(0.42), rotX(Math.PI / 2)).cyl(8, 4, 1, 28);
      strap.at(move(103, -548, 20.6), rotY(0.42), rotX(Math.PI / 2)).cyl(9.4, 3.6, 1, 28);
    }
    body.push(paint(sleeve, SHIRT), paint(hem, HEM), paint(skin, SKIN));
    if (!wave) { body.push(paint(strap.at(), STEEL), paint(dial.at(), DIAL)); return; }

    // the waving arm turns at the elbow
    body.push(paint(limb(on("tint"), [[48, 360, -2, 12], [68, 366, 0, 24], [96, 387, 4, 25], [116, 406, 8, 23]], 20, 28), SHIRT));
    body.push(paint(on("tint").at(move(116.5, -406.5, 8), rotZ(0.78)).ring(22, 1.9, 40, 8).at(), HEM));
    body.push(paint(limb(on("card"), [[100, 392, 5, 16], [114, 403, 8, 17], [127, 411, 11, 17]], 12, 24).at(move(127, -411, 11)).ball(17, 28).at(), SKIN));
    const fore = limb(on("card"), [[127, 411, 11, 16.9], [133, 370, 14, 16], [141, 320, 17, 13.5], [147, 286, 19, 11], [150, 262, 20, 10.5], [151, 246, 20, 8]], 22, 24);
    fore.at(move(150, -250, 20), rotZ(-0.12), size(14.5, 17, 8.5)).ball(1, 24).at();
    ([[-11, -20, 0.22, 17], [-3.6, -24, 0.06, 20], [4.2, -23, -0.1, 19], [11.4, -18, -0.26, 15]] as const).forEach(([x, y, a, l]) => {
      const x0 = 150 + x * 0.86, y0 = 250 + y * 0.5;
      fore.wire([P(x0, y0, 20), P(x0 - Math.sin(a) * l * 0.5, y0 - l * 0.55, 21), P(x0 - Math.sin(a) * l, y0 - l, 22)], 4.1, 12);
    });
    fore.wire([P(140, 256, 22), P(133, 249, 25), P(129.5, 240, 27)], 4.4, 12);
    arm.push(paint(fore, SKIN));
    arm.push(paint(on("tint").at(move(143.5, -307, 18), rotZ(-0.17), size(1, 4.4, 1)).ring(13.4, 1.5, 36, 8).at(move(143.5, -307, 31), rotZ(-0.17), rotX(Math.PI / 2)).cyl(9, 3.4, 1, 28).at(), STEEL));
    arm.push(paint(on("ink").at(move(143.5, -307, 31.6), rotZ(-0.17), rotX(Math.PI / 2)).cyl(7.6, 3.8, 1, 28).at(), DIAL));
  }

  step(t: number, dt: number, look: readonly [number, number], still: boolean) {
    const f = this.frame, r = this.rect;
    onPage(f, r, 0, 300, 1500, 700);
    const [gx, gy] = this.gaze(), k = still ? 1 : 1 - Math.exp(-dt * 4);
    this.g[0] += (Math.max(-1, Math.min(1, gx + look[0] * 0.7)) - this.g[0]) * k;
    this.g[1] += (Math.max(-1, Math.min(1, gy + look[1] * 0.6)) - this.g[1]) * k;
    const [lx, ly] = this.g, s = still ? 0 : 1;
    const turn = lx * 0.42 + s * Math.sin(t * 0.6) * 0.17, nod = ly * 0.16 + s * Math.sin(t * 0.83 + 1) * 0.025, tip = -lx * 0.05 + s * Math.sin(t * 0.47) * 0.02;
    const breath = s * Math.sin(t * 1.37);
    // the whole figure turns a little with the head, so its depth shows
    const all = chain(move(0, -600), rotY(turn * 0.32), move(0, 600));
    const bodyM = chain(all, move(0, -600), size(1, 1 + breath * 0.004, 1 + breath * 0.012), move(0, 600));
    this.body.forEach((p) => { p.m = bodyM; });
    const headM = chain(all, move(0, breath * 1.1), move(0, -300, -6), rotY(turn * 0.68), rotX(nod), rotZ(tip), move(0, 300, 6));
    this.head.forEach((p) => { p.m = headM; });
    // a blink every few seconds
    const c = t % 5.4, shut = still ? 0 : ease(5.0, 5.08, c) * (1 - ease(5.14, 5.26, c));
    const lidM = chain(headM, move(0, -204), size(1, 1 - shut * 0.9, 1), move(0, 204));
    this.eyes.forEach((p) => { p.m = lidM; });
    this.pupils.forEach((p, i) => {
      const e = i < 3 ? -1 : 1, x = e * 24 + lx * 3.6, y = 203 + ly * 1.8, q = Math.min(0.9, Math.abs(lx * 3.6) / 11);
      p.m = chain(lidM, move(x, -y, HEAD.z(24, 203) + 2.7 * Math.sqrt(1 - q * q)), rotY(e * 0.16 + lx * 0.3));
    });
    const swing = s * Math.sin(t * 4.2) * 0.14 + 0.02;
    const armM = chain(bodyM, move(127, -411, 11), rotZ(swing), move(-127, 411, -11));
    this.arm.forEach((p) => { p.m = armM; });
    return !still;
  }
}
