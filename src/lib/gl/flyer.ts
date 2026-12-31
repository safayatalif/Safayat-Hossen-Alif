import { chain, move, rotX, rotY, rotZ, size } from "./math";
import { paperPlane } from "./paper-plane";
import { blank, onPage, part, type Part } from "./scene";

/** The paper plane alone, in a small square picture that travels with it, with its shadow on the page. */
export class FlyerScene {
  readonly frame = blank({ key: [-0.42, 0.7, 1.1], soft: 0.35, tone: [1.3, 0.6, 1] });
  private plane: Part = part(paperPlane());
  /** size: side of the square; s: from the middle of the plane to its nose */
  pose(side: number, s: number, angle: number, bank: number, bob: number) {
    const f = this.frame, h = side / 2, up = s * (0.75 + bob * 0.12);
    onPage(f, { l: -h, t: -h, w: side, h: side }, 0, 0, side * 3.2);
    // seen a little from behind and above, so its wings and belly show
    this.plane.m = chain(move(0, s * 0.12, up), rotX(-0.62), rotZ(-angle), rotY(-0.06 + bob * 0.05), rotX(bank), size(s));
    f.parts = [this.plane];
    f.floors = [{ m: size(h, h, 1), strength: 0.24 }];
    f.around = { at: [0, 0, up * 0.5], r: side * 0.62 };
  }
}
