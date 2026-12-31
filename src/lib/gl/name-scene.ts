import { chain, clamp, ease, mat, mix, move, rotX, rotY, rotZ, size, type V3 } from "./math";
import { Mesh } from "./mesh";
import { GLYPHS, WORDS } from "./name-glyphs";
import { onPage, part, type Frame, type Part } from "./scene";

const DEPTH = 0.17, SPACE = 0.3, TRACK = -0.004;

type Letter = { part: Part; x: number; lift: number; up: number; speed: number; order: number; hop: number; hopV: number; air: number; spin: boolean };

/** The name on one line, as solid letters on the floor of the page. They stand up one after another as the footer comes into view. */
export class NameScene {
  readonly frame: Frame;
  /** the width of the whole line; one unit is the font size */
  readonly wide: number;
  private letters: Letter[] = [];
  private cam: Frame | null = null;
  private aspect = 1;

  constructor() {
    const full = WORDS.reduce((s, w) => s + w.w / 1000 + w.at.length * TRACK, 0) + (WORDS.length - 1) * SPACE;
    const count = WORDS.reduce((n, w) => n + w.at.length, 0);
    this.wide = full;
    let x = -full / 2, order = 0;
    for (const w of WORDS) {
      w.at.forEach(([ch, at], n) => {
        const mesh = new Mesh();
        let lo = 0, x0 = Infinity, x1 = -Infinity;
        for (const [rings] of GLYPHS[ch]) for (let i = 0; i < rings[0].length; i += 2) {
          lo = Math.min(lo, rings[0][i + 1]);
          x0 = Math.min(x0, rings[0][i]); x1 = Math.max(x1, rings[0][i]);
        }
        const mid = (x0 + x1) / 2000;
        mesh.at(move(-mid, 0));
        for (const [rings, tris] of GLYPHS[ch]) {
          const pts = rings.map((q) => Array.from({ length: q.length / 2 }, (_, i) => [q[i * 2] / 1000, q[i * 2 + 1] / 1000] as const));
          // pale faces with coloured edges: the outlined name of the footer, only solid
          mesh.use("ac").extrude(pts, tris, DEPTH, 0.024, 3, "card");
        }
        // the tail of the y hangs below the line, over the front edge of the floor
        this.letters.push({ part: part(mesh), x: x + at / 1000 + n * TRACK + mid, lift: lo < -40 ? 0 : Math.max(0, -lo / 1000 - 0.012), up: 0, speed: 0, order: order++ / (count - 1), hop: 0, hopV: 0, air: 0, spin: false });
      });
      x += w.w / 1000 + w.at.length * TRACK + SPACE;
    }
    this.frame = {
      parts: this.letters.map((l) => l.part),
      floors: [{ m: chain(move(0, 0, -0.35), rotX(-Math.PI / 2), size(full * 0.62, 1.5, 1)), strength: 0.42 }],
      view: mat(), proj: mat(), eye: [0, 0, 1], key: [-0.55, 0.95, 0.75], up: [0, 1, 0], front: [0, 0.2, 1],
      around: { at: [0, 0.2, -0.2], r: full / 2 + 0.7 }, tone: [1.4, 0.64, 1], soft: 0.12,
    };
  }

  /** a letter jumps when it is touched; x and y run from -1 to 1 over the picture */
  poke(x: number, y: number, hard: boolean) {
    if (!this.cam) return;
    let best: Letter | undefined, near = hard ? 0.05 : 0.034;
    for (const l of this.letters) {
      const p = this.project([l.x, 0.35, 0]), d = Math.hypot(p[0] - x, (p[1] - y) / this.aspect / 2);
      if (d < near) { near = d; best = l; }
    }
    if (best && best.hop < 0.02 && best.up > 0.9) {
      best.hopV = hard ? 2.5 : 1.35;
      best.air = 0;
      best.spin = hard;
    }
  }
  private project(p: V3) {
    const f = this.frame, a = chain(f.proj, f.view), w = a[3] * p[0] + a[7] * p[1] + a[11] * p[2] + a[15];
    return [(a[0] * p[0] + a[4] * p[1] + a[8] * p[2] + a[12]) / w, (a[1] * p[0] + a[5] * p[1] + a[9] * p[2] + a[13]) / w];
  }

  /**
   * p: how much of the footer has come into view, 0 to 1. dt in seconds; a very large dt puts everything in its final place.
   * share: how much of the picture's width the name takes. Returns false once nothing moves any more.
   */
  step(p: number, dt: number, aspect: number, look: readonly [number, number] = [0, 0], share = 0.96): boolean {
    const jump = dt > 1, d = Math.min(dt, 0.05);
    let busy = false;
    for (const l of this.letters) {
      const to = clamp((p - 0.1 - l.order * 0.5) / 0.22);
      if (jump) { l.up = to; l.speed = 0; } else {
        l.speed += ((to - l.up) * 190 - l.speed * 15) * d;
        l.up += l.speed * d;
      }
      l.hopV -= 11 * d;
      l.hop += l.hopV * d;
      l.air += d;
      if (l.hop <= 0) { l.hop = 0; l.hopV = l.hopV < -1 ? -l.hopV * 0.28 : 0; }
      if (Math.abs(to - l.up) > 0.001 || Math.abs(l.speed) > 0.01 || l.hop > 0) busy = true;
      // lying on its back at first, it swings up around its lower back edge
      const a = (1 - Math.min(l.up, 1.1)) * (Math.PI / 2);
      const turn = l.spin ? ease(0, 0.5, l.air) * Math.PI * 2 : 0;
      l.part.m = chain(move(l.x, l.lift * clamp(l.up) + l.hop + 0.004, -DEPTH / 2), rotX(-a), move(0, 0, DEPTH / 2), rotY(turn), rotZ(l.hop * 0.16 * (l.x < 0 ? -1 : 1)));
    }
    this.aspect = aspect;
    // seen from above and a little from the left, but always square to the line: it stays level and undistorted
    const w = this.wide / share, h = w / aspect, D = w * 3;
    onPage(this.frame, { l: -w / 2, t: -0.36 - h / 2, w, h }, D * (mix(-0.75, -0.42, p) + look[0] * 0.2), -D * (mix(1.1, 0.72, p) - look[1] * 0.15), D, w);
    this.cam = this.frame;
    return busy;
  }
}
