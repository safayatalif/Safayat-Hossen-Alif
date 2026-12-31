import { chain, move, ortho, rotX, rotZ, size } from "./math";
import { Mesh } from "./mesh";
import { roundRect } from "./svg-shape";
import { blank, part, type Model, type Part, type Rect } from "./scene";

export type Tile = { x: number; y: number; w: number; order: number; tint: readonly [number, number, number] };
const TIP = (58 * Math.PI) / 180, TURN = Math.PI / 4;

/**
 * One plate of the core stack, with a block under each logo. It is seen exactly as the page sees the logos
 * (turned 45°, tipped 58°, no perspective), so they stay on top of their blocks. Middle of the plate at (0, 0).
 */
export class PlateScene implements Model {
  readonly frame = blank({ soft: 0.55, tone: [1.3, 0.62, 1] });
  private blocks: Part[];
  /** how high each logo is right now, in pixels */
  readonly high: number[];

  readonly rect: Rect;
  readonly s: number;
  readonly tiles: Tile[];
  constructor(rect: Rect, s: number, tiles: Tile[], slot: "card" | "tint" | "lite") {
    this.rect = rect;
    this.s = s;
    this.tiles = tiles;
    const d = Math.max(9, s * 0.075);
    const m = new Mesh().use(slot).at(move(0, 0, -d / 2)).box(s, s, d, s * 0.045, 5);
    m.use("ac").at(move(0, 0, -d - s * 0.012)).box(s * 0.965, s * 0.965, s * 0.03, s * 0.012);
    const corner = roundRect(-0.5, -0.5, 1, 1, 0.22);
    this.blocks = tiles.map((q) => ({ ...part(new Mesh().use("card").at(move(0, 0, -0.5)).plate(corner, 1, 0.025)), tint: [...q.tint, 1] as const }));
    this.high = tiles.map(() => 4);
    this.frame.parts = [part(m), ...this.blocks];
    this.frame.floors = [{ m: chain(move(-s * 0.06, -s * 0.06, -s * 0.42), size(s * 1.05, s * 1.05, 1)), strength: 0.26 }];
    const view = chain(rotX(-TIP), rotZ(TURN));
    view[14] = -s * 4;
    // directions as the reader sees them, turned into the plate's own space
    const back = (x: number, y: number, z: number): [number, number, number] => [view[0] * x + view[1] * y + view[2] * z, view[4] * x + view[5] * y + view[6] * z, view[8] * x + view[9] * y + view[10] * z];
    const f = this.frame, e = back(0, 0, s * 60);
    f.view = view;
    f.eye = e;
    f.key = back(-0.75, 1.25, 0.55);
    f.up = [0, 0, 1];
    f.front = back(0, 0, 1);
    f.proj = ortho(rect.l, rect.l + rect.w, -(rect.t + rect.h), -rect.t, 1, s * 8);
    f.around = { at: [0, 0, -s * 0.15], r: s * 1.05 };
  }

  step(t: number, _dt: number, _look: readonly [number, number], still: boolean) {
    const { s, tiles } = this;
    tiles.forEach((q, i) => {
      const u = still ? 0.5 : (((t - q.order * 0.42) / 6) % 1 + 1) % 1;
      const wave = u < 0.22 ? Math.sin((u / 0.22) * Math.PI) ** 2 : 0;
      const h = (this.high[i] = s * 0.055 + wave * s * 0.13);
      this.blocks[i].m = chain(move(q.x, -q.y, h), size(q.w, q.w, h + 1));
    });
    return !still;
  }
}
