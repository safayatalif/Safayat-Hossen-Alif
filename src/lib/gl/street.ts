import { bezier, chain, clamp, ease, mix, move, rotX, rotY, rotZ, size } from "./math";
import { Mesh } from "./mesh";
import { blank, onPage, part, type Frame, type Model, type Part, type Rect } from "./scene";

/*
 * The three drawings of the closing street, as real things. Units are those of the drawings (340 × 300, y down),
 * so everything stands where it was drawn and the paper plane still hands over to the letter at (26, 122).
 */
const GROUND = 297;
const TAU = Math.PI * 2;

const tree = (x: number, top: number, r: number, z: number): { p: Part; x: number } => {
  const m = new Mesh().use("ink").at(move(0, (GROUND - top) / 2 - 4)).cyl(2.6, GROUND - top + 8, 1, 14);
  m.use("lite");
  const h = GROUND - top;
  for (const [dx, dy, dz, k] of [[0, 0, 0, 1], [-0.52, -0.3, 0.22, 0.62], [0.5, -0.34, 0.12, 0.6], [0.1, 0.48, 0.3, 0.6]]) m.at(move(dx * r, h + dy * r, dz * r)).ball(r * k * 0.93, 26);
  return { p: part(m, move(x, -GROUND, z)), x };
};
const cloud = (k: number): Part => {
  const m = new Mesh().use("card");
  for (const [x, y, z, r] of [[-22, 1, 0, 11], [-6, 6, 3, 16], [13, 3, 0, 13], [27, -1, 2, 9], [2, -2, 10, 11]]) m.at(move(x * k, y * k, z * k)).ball(r * k, 26);
  return part(m);
};
/** trees lean a little in the wind, clouds drift */
const air = (t: number, trees: { p: Part; x: number }[], z: number, c: Part, cx: number, cy: number) => {
  trees.forEach((q, i) => { q.p.m = chain(move(q.x, -GROUND, z), rotZ(Math.sin(t * 0.95 + i) * 0.03)); });
  c.m = chain(move(cx + Math.sin(t * 0.42) * 7, -cy, -40), rotY(Math.sin(t * 0.3) * 0.12));
};

const base = (): Frame => blank({ key: [-0.62, 0.95, 0.9], up: [0, 1, 0], front: [0, 0.1, 1], around: { at: [170, -165, -20], r: 235 }, soft: 0.3, tone: [1.3, 0.6, 1] });
/** the strip of street the things stand on */
const street = (s = 0.36) => ({ m: chain(move(170, -GROUND, -60), rotX(-Math.PI / 2), size(230, 120, 1)), strength: s });

/** Your letter lands in the box and the flag goes up. */
export class MailScene implements Model {
  readonly frame = base();
  private letter: Part; private flag: Part; private cloud = cloud(1); private trees = [tree(64, 236, 24, -46)];
  private dots: Part[];
  private turn = -0.62;

  readonly rect: Rect;
  constructor(rect: Rect) {
    this.rect = rect;
    const post = new Mesh().use("dark").at(move(0, 38)).box(13, 78, 13, 2);
    post.at(move(0, 74)).box(34, 5, 40, 2);
    const arch: [number, number][] = [[-38, 0], [38, 0], [38, 46]];
    for (let k = 1; k <= 22; k++) arch.push([38 * Math.cos((k / 22) * Math.PI), 46 + 38 * Math.sin((k / 22) * Math.PI)]);
    const box = new Mesh().use("card").at(move(0, 0, -6)).plate(arch, 112, 4);
    // the door: a plate of its own with a handle and the slot
    box.use("ac").at(move(0, 1.2, 52), size(0.95, 0.96, 1)).plate(arch, 5, 1.6, "tint");
    box.use("ink").at(move(0, 45, 54.8)).box(40, 6.5, 2.4, 1.2);
    box.use("metal").at(move(0, 71, 57)).ball(4.2, 18);
    box.at(move(0, 8, 56)).box(16, 3, 3, 1.4);
    this.box = part(box);
    const flag = new Mesh().use("metal").at(move(0, 0)).box(4.5, 9, 4.5, 1.5);
    flag.at(move(0, 24)).box(3.6, 50, 3.6, 1.4);
    flag.use("ac").at(move(0, 40, 10.5)).box(3.8, 18, 25, 1.6);
    this.flag = part(flag);
    this.post = part(post);

    const l = new Mesh().use("card").box(52, 35, 5, 2.2);
    for (const [z, sg] of [[2.7, 1], [-2.7, -1]]) {
      l.use("tint").at(move(0, 0, z)).plate([[-24, 15.5], [0, -4.5], [24, 15.5]].reverse() as [number, number][], 1.7, 0.7, "card");
      if (sg > 0) l.use("ac").at(move(0, -2.5, z + 1.6), rotX(Math.PI / 2)).cyl(5.6, 3, 1.1, 24);
    }
    this.letter = part(l);

    // the path it takes, as a string of small beads
    const bead = new Mesh().use("metal").ball(1.5, 10);
    this.dots = Array.from({ length: 23 }, (_, k) => {
      const u = k / 22, v = 1 - u;
      const x = v ** 3 * 26 + 3 * v * v * u * 60 + 3 * v * u * u * 168 + u ** 3 * 200, y = v ** 3 * 122 + 3 * v * v * u * 40 + 3 * v * u * u * 34 + u ** 3 * 158;
      return part(bead, move(x, -y, 4));
    });
    this.frame.floors = [street()];
    this.frame.parts = [this.post, this.box, this.flag, ...this.trees.map((t) => t.p), this.cloud, ...this.dots, this.letter];
  }
  private box: Part; private post: Part;

  step(t: number, _dt: number, look: readonly [number, number], still: boolean) {
    const f = this.frame;
    onPage(f, this.rect, 170 + look[0] * 26, 150 + look[1] * 14, 760);
    const c = still ? 0.7 : (t / 7) % 1;
    // the box nods when the letter drops in
    const knock = c > 0.44 && c < 0.6 ? Math.sin((c - 0.44) * 90) * Math.exp(-(c - 0.44) * 34) * 0.05 : 0;
    const stand = chain(move(238, -GROUND, -44), rotY(this.turn + look[0] * 0.07));
    this.post.m = stand;
    this.box.m = chain(stand, move(0, 76), rotX(-knock), move(0, 0));
    const up = c < 0.44 ? 0 : c < 0.5 ? bezier(0.42, 0, 0.58, 1, (c - 0.44) / 0.06) : c < 0.92 ? 1 : 1 - bezier(0.42, 0, 0.58, 1, (c - 0.92) / 0.08);
    this.flag.m = chain(this.box.m, move(40.5, 34, 10), rotX(-(1 - up) * (Math.PI / 2)));

    const x = 26 + 178 * clamp((c - 0.06) / 0.4);
    const y = c < 0.06 ? 122 : c < 0.26 ? mix(122, 64, bezier(0.2, 0.6, 0.4, 1, (c - 0.06) / 0.2)) : mix(64, 172, bezier(0.6, 0, 0.8, 0.4, clamp((c - 0.26) / 0.2)));
    const roll = c < 0.26 ? mix(-10, 8, ease(0.06, 0.26, c)) : mix(8, 16, ease(0.26, 0.42, c));
    const big = Math.min(ease(0, 0.06, c), 1 - ease(0.425, 0.465, c));
    this.letter.hidden = big < 0.02;
    const near = ease(0.26, 0.44, c);
    this.letter.m = chain(move(x, -y, mix(24, 8, near)), rotZ((-roll * Math.PI) / 180), rotY(mix(0.5 * Math.sin(c * TAU * 2.2), this.turn, near)), rotX(mix(-0.25, -0.1, near)), size(Math.max(0.02, big)));
    air(still ? 0 : t, this.trees, -46, this.cloud, 240, 50);
    return !still;
  }
}

/** The page is put together block by block, then it is live. */
export class SiteScene implements Model {
  readonly frame = base();
  private screen: Part; private badge: Part; private cloud = cloud(0.82); private trees = [tree(304, 248, 18, -50)];
  private blocks: { p: Part; x: number; y: number }[];

  readonly rect: Rect;
  constructor(rect: Rect) {
    this.rect = rect;
    // middle of the screen is the origin; it stands on three legs
    const s = new Mesh().use("card").box(254, 160, 13, 5);
    s.use("dark").at(move(0, 68, 5.4)).box(252, 23, 4.5, 2);
    s.use("ac").at(move(-111, 68, 7.6)).ball(3.3, 14);
    s.use("lite").at(move(-98, 68, 7.6)).ball(3.3, 14);
    s.use("tint").at(move(-85, 68, 7.6)).ball(3.3, 14);
    s.use("tint").at(move(26, 68, 7.2)).box(150, 10, 3, 1.4);
    s.use("ink");
    s.at().wire([[-76, -76, -5], [-90, -139, 8]], 3.4, 10).wire([[76, -76, -5], [90, -139, 8]], 3.4, 10).wire([[0, -70, -9], [0, -139, -62]], 3.4, 10);
    this.screen = part(s);
    const put = (x: number, y: number, w: number, h: number, slot: "lite" | "ink" | "tint" | "ac", d: number, r = 3) =>
      ({ p: part(new Mesh().use(slot).box(w, h, d, r)), x: x + w / 2 - 157, y: 158 - y - h / 2 });
    const pic = put(44, 118, 116, 54, "lite", 9);
    pic.p.mesh.use("card").at(move(-30, 8, 5)).ball(8, 20);
    pic.p.mesh.use("ac").at(move(6, -10, 4.4)).plate([[-42, -12], [44, -12], [18, 18], [4, 4], [-14, 22]].map(([x, y]) => [x, y] as [number, number]).sort((a, b) => Math.atan2(a[1] + 2, a[0]) - Math.atan2(b[1] + 2, b[0])).filter((_, k) => k !== 9), 4, 1.2);
    const cards = [0, 1, 2].map((i) => {
      const c = put(44 + i * 76, 184, 68, 40, "tint", 8);
      c.p.mesh.use("ac").at(move(-20, 6, 5)).box(14, 14, 4, 2).use("ink").at(move(9, 9, 4.6)).box(30, 4.5, 2.4, 1.2).at(move(4, 0, 4.6)).box(20, 4.5, 2.4, 1.2);
      return c;
    });
    this.blocks = [pic, put(174, 122, 92, 9, "ink", 6, 2.6), put(174, 155, 50, 17, "ac", 10, 5), ...cards];
    this.lines = put(174, 139, 74, 7, "tint", 5, 2.2);
    const b = new Mesh().use("ac").at(rotX(Math.PI / 2)).cyl(25, 11, 3, 48);
    b.use("lite").ring(23.6, 1.5, 48, 8);
    b.use("card").at(move(0, 0, 7)).wire([[-10.5, -0.5, 0], [-3, -8.5, 0], [12, 8.5, 0]], 2.9, 10);
    this.badge = part(b);
    this.frame.floors = [street()];
    this.frame.parts = [this.screen, ...this.blocks.map((q) => q.p), this.lines.p, ...this.trees.map((q) => q.p), this.cloud, this.badge];
  }
  private lines: { p: Part; x: number; y: number };

  step(t: number, _dt: number, look: readonly [number, number], still: boolean) {
    const f = this.frame;
    onPage(f, this.rect, 170 + look[0] * 26, 150 + look[1] * 14, 760);
    const pose = chain(move(157, -158, -26), rotY(0.4 + look[0] * 0.08 + (still ? 0 : Math.sin(t * 0.5) * 0.05)), rotX(-0.05));
    this.screen.m = pose;
    const c = still ? 0.6 : (t / 9) % 1;
    const drop = (q: { p: Part; x: number; y: number }, i: number) => {
      const u = still ? 0.5 : (((t - i * 0.35) / 9) % 1 + 1) % 1;
      // each block comes flying in from in front of the page, and leaves the same way
      const inn = bezier(0.2, 0.9, 0.3, 1, clamp(u / 0.08)), out = ease(0.84, 0.9, u), away = 1 - inn + out;
      q.p.hidden = away > 0.98 || (!still && t < i * 0.35);
      q.p.m = chain(pose, move(q.x, q.y + (1 - inn) * 66 - out * 14, 9 + (1 - inn) * 70 + out * 26), rotX((1 - inn) * 0.9), size(Math.max(0.02, 1 - out)));
    };
    this.blocks.forEach(drop);
    drop(this.lines, 1);
    const pop = c < 0.3 ? 0 : c < 0.35 ? ((c - 0.3) / 0.05) * 1.15 : c < 0.38 ? mix(1.15, 1, (c - 0.35) / 0.03) : c < 0.86 ? 1 : c < 0.91 ? 1 - (c - 0.86) / 0.05 : 0;
    this.badge.hidden = pop < 0.03;
    this.badge.m = chain(pose, move(123, 79, 17), rotY(ease(0.3, 0.42, c) * TAU + Math.sin(t * 0.9) * 0.16), size(Math.max(0.03, pop)));
    air(still ? 0 : t, this.trees, -50, this.cloud, 54, 62);
    return !still;
  }
}

/** The laptop in front of the cartoon. 220 × 110 in the drawing. */
export class LaptopScene implements Model {
  readonly frame = blank({ key: [-0.62, 0.95, 0.9], around: { at: [110, -60, 0], r: 135 }, soft: 0.4, tone: [1.3, 0.6, 1] });
  private lid: Part; private foot: Part;
  readonly rect: Rect;
  constructor(rect: Rect) {
    this.rect = rect;
    const lid = new Mesh().use("dark").box(140, 92, 6, 2.8);
    lid.use("lite").at(move(0, 0, 3.4)).wire([[-12, 13, 0], [-26, 0, 0], [-12, -13, 0]], 2.5, 10).wire([[12, 13, 0], [26, 0, 0], [12, -13, 0]], 2.5, 10);
    this.lid = part(lid, chain(move(110, -98, 4), rotX(-0.2), move(0, 46, 0)));
    const foot = new Mesh().use("metal").box(184, 7, 62, 3);
    foot.use("ink").at(move(0, 0.4, 30.6)).box(40, 3, 2, 1);
    this.foot = part(foot, move(110, -103, 14));
    this.frame.parts = [this.lid, this.foot];
  }
  step(_t: number, _dt: number, look: readonly [number, number]) {
    onPage(this.frame, this.rect, 110 + look[0] * 40, 20 + look[1] * 14, 620);
    return false;
  }
}
