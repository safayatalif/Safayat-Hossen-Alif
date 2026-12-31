import { bezier, chain, clamp, mix, move, rotX, rotY, rotZ, size } from "./math";
import { Mesh } from "./mesh";
import { blank, onPage, part, type Model, type Part, type Rect } from "./scene";
import { triangles, type P2 } from "./svg-shape";

const W = 180, H = 116;
/** 0 to 1 with a soft start and end */
const soft = (t: number) => bezier(0.42, 0, 0.58, 1, clamp(t));

/** An open envelope with two letters that come up out of it, and three small tiles around it. Middle of the envelope at (0, 0). */
export class EnvelopeScene implements Model {
  readonly frame = blank({ key: [-0.6, 0.9, 1], soft: 0.4, tone: [1.32, 0.62, 1] });
  readonly rect: Rect;
  private body: Part; private front: Part; private flap: Part; private cards: Part[]; private tiles: { p: Part; x: number; y: number; off: number }[];

  constructor(rect: Rect) {
    this.rect = rect;
    this.body = part(new Mesh().use("dark").at(move(0, 0, -6)).box(W, H, 6, 2.6));
    const cut: P2[] = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2 - 2], [4, -8], [-4, -8], [-W / 2, H / 2 - 2]];
    this.front = part(new Mesh().use("ac").at(move(0, 0, 10)).extrude([cut], triangles(cut), 5, 1.8, 3, "lite"));
    const lid: P2[] = [[-W / 2 + 1, 0], [-7, -66], [7, -66], [W / 2 - 1, 0]];
    this.flap = part(new Mesh().use("ac").extrude([lid], triangles(lid), 4, 1.5, 3, "lite"));
    this.cards = [0, 1].map((k) => {
      const m = new Mesh().use("card").box(W - 28, 96, 3.4, 1.6);
      m.use("tint").at(move(0, 28, 2)).box(W - 60, 7, 2.2, 1);
      m.at(move(-14, 13, 2)).box(W - 88, 7, 2.2, 1);
      m.use("ac").at(move(-34, -2, 2)).box(W - 128, 7, 2.2, 1);
      return part(m, move(0, 0, k * 4));
    });
    const tile = () => new Mesh().use("card").box(42, 42, 11, 3.5);
    const at = tile().use("ac").at(move(0, 0, 6.5), rotX(Math.PI / 2)).ring(5.4, 1.7, 36, 10);
    at.at().wire([[5.4, 5, 6.5], [5.6, -3, 6.5], [8.4, -5.4, 6.5], [11.6, -2.4, 6.5], [12.2, 1, 6.5], [10.6, 6.6, 6.5], [6, 10.8, 6.5], [0, 12.2, 6.5], [-6, 10.8, 6.5], [-10.6, 6.2, 6.5], [-12.2, 0, 6.5], [-10.6, -6.4, 6.5], [-6, -10.8, 6.5], [0, -12.2, 6.5], [6, -11.2, 6.5]], 1.6, 10);
    const mail = tile().use("ac").at(move(0, 0, 6)).box(25, 17, 3, 1.4);
    mail.use("card").at(move(0, 0, 8)).wire([[-10.5, 6, 0], [0, -1.5, 0]], 1.1, 8).wire([[0, -1.5, 0], [10.5, 6, 0]], 1.1, 8);
    const ok = tile().use("ac").at(move(0, 0, 6.5)).wire([[-9, 0, 0], [-2.5, -7, 0]], 2.4, 10).wire([[-2.5, -7, 0], [10, 7.5, 0]], 2.4, 10);
    this.tiles = [{ m: at, x: -130, y: -28, off: 0 }, { m: mail, x: 130, y: -68, off: 2.5 }, { m: ok, x: 140, y: 52, off: 5 }].map(({ m, ...q }) => ({ p: part(m), ...q }));
    this.frame.parts = [this.body, this.front, this.flap, ...this.cards, ...this.tiles.map((q) => q.p)];
    this.frame.floors = [{ m: chain(move(20, -20, -46), size(230, 150, 1)), strength: 0.2 }];
    this.frame.around = { at: [0, 0, 0], r: 235 };
  }

  step(t: number, _dt: number, look: readonly [number, number], still: boolean) {
    if (still) t = 2.6;
    onPage(this.frame, this.rect, look[0] * 40, look[1] * 26, 760);
    const sway = Math.sin((t / 10) * Math.PI * 2);
    const pose = chain(move(0, 4 + 4 * sway), rotY(-sway * 0.36 + 0.06), rotX(0.16));
    this.body.m = pose;
    this.front.m = pose;
    const u = (t / 5) % 1;
    const open = u < 0.2 ? 0 : u < 0.45 ? soft((u - 0.2) / 0.25) : u < 0.7 ? 1 : 1 - soft((u - 0.7) / 0.3);
    this.flap.m = chain(pose, move(0, H / 2 - 2, -7), rotX(-mix(2.35, 2.75, open)));
    this.cards.forEach((c, k) => {
      const v = (((t - k * 0.25) / 5) % 1 + 1) % 1;
      const up = v < 0.15 ? 0 : v < 0.4 ? soft((v - 0.15) / 0.25) : v < 0.75 ? 1 : 1 - soft((v - 0.75) / 0.25);
      c.m = chain(pose, move(k * 5 - 2, -4 + up * (62 - k * 12), 4 - k * 4.6), rotZ((k ? -0.035 : 0.02) * up));
    });
    for (const q of this.tiles) {
      const s = Math.sin(((t + q.off) / 8) * Math.PI * 2);
      q.p.m = chain(move(q.x, -q.y + s * 7, 14), rotZ(s * 0.1), rotY(0.34 * Math.cos(((t + q.off) / 8) * Math.PI * 2)), rotX(-0.12));
    }
    return !still;
  }
}
