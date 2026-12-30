import { chain, clamp, ease, frustum, mat, mix, move, rotX, rotY, rotZ, size, type V3 } from "./math";
import { Mesh, type Slot } from "./mesh";
import { GLYPHS, WORDS } from "./name-glyphs";
import { paperPlane } from "./paper-plane";
import { orbit, part, type Frame, type Part } from "./scene";

const DEPTH = 0.27, SPACE = 0.36, TRACK = 0.035;

/** which words stand together, back row first */
export type NameLayout = "wide" | "tall";
const ROWS: Record<NameLayout, readonly (readonly number[])[]> = { wide: [[0], [1, 2]], tall: [[0], [1], [2]] };

type Letter = { part: Part; x: number; z: number; lift: number; up: number; speed: number; order: number; hop: number; hopV: number; air: number; spin: boolean };

/**
 * The name as solid letters on the floor of the page. They stand up one after another as the footer
 * comes into view, a ball rolls in as the dot, and the paper plane flies round and lands on the last letter.
 */
export class NameScene {
  readonly frame: Frame;
  private letters: Letter[] = [];
  private ball: Part; private plane: Part;
  private ballX = -9; private planeAt = 0;
  private end: V3; private dotZ: number; private dotX: number;
  private halfW: number; private midZ: number;
  readonly layout: NameLayout;

  constructor(layout: NameLayout) {
    this.layout = layout;
    const rows = ROWS[layout], gap = layout === "wide" ? 1.5 : 1.42;
    let order = 0, widest = 0, lastX = 0;
    const count = rows.flat().reduce((n: number, w) => n + WORDS[w].at.length, 0);
    rows.forEach((row, r) => {
      const words = row.map((w) => WORDS[w]);
      const wide = words.reduce((s, w) => s + w.w / 1000 + w.at.length * TRACK, 0) + (words.length - 1) * SPACE;
      const last = r === rows.length - 1;
      const full = wide + (last ? 0.34 : 0);
      widest = Math.max(widest, full);
      let x = -full / 2;
      const z = (r - (rows.length - 1)) * gap;
      row.forEach((w, k) => {
        const slot: Slot = w === 2 ? "ac" : "dark";
        WORDS[w].at.forEach(([ch, at], n) => {
          const mesh = new Mesh().use(slot);
          let lo = 0, x0 = Infinity, x1 = -Infinity;
          for (const [rings] of GLYPHS[ch]) for (let i = 0; i < rings[0].length; i += 2) {
            lo = Math.min(lo, rings[0][i + 1]);
            x0 = Math.min(x0, rings[0][i]); x1 = Math.max(x1, rings[0][i]);
          }
          // a letter with a tail stands on its tail, a little smaller so its top stays near the others
          const mid = (x0 + x1) / 2000, k0 = lo < -40 ? 0.86 : 1;
          mesh.at(size(k0, k0, 1), move(-mid, 0));
          for (const [rings, tris] of GLYPHS[ch]) {
            const pts = rings.map((q) => Array.from({ length: q.length / 2 }, (_, i) => [q[i * 2] / 1000, q[i * 2 + 1] / 1000] as const));
            mesh.extrude(pts, tris, DEPTH, 0.022);
          }
          this.letters.push({
            part: part(mesh), x: x + at / 1000 + n * TRACK + mid, z, lift: Math.max(0, (-lo / 1000) * k0 - 0.012), up: 0, speed: 0,
            order: order++ / (count - 1), hop: 0, hopV: 0, air: 0, spin: false,
          });
          lastX = x + at / 1000 + n * TRACK + x1 / 1000;
        });
        x += WORDS[w].w / 1000 + WORDS[w].at.length * TRACK + (k < row.length - 1 ? SPACE : 0);
      });
    });
    this.halfW = widest / 2;
    this.midZ = (-(rows.length - 1) * gap) / 2;
    this.dotX = lastX + 0.2; this.dotZ = 0.02;
    // it comes to rest in the free corner: beside the first name, or on a phone beside the last
    this.end = layout === "wide" ? [this.halfW * 0.7, 0.98, -1.5] : [lastX + 0.98, 0.24, -0.12];

    const dot = new Mesh().use("ac").ball(0.115, 36);
    dot.use("lite").ring(0.108, 0.012, 48, 8);
    this.ball = part(dot);
    this.plane = part(paperPlane());
    this.frame = {
      parts: [...this.letters.map((l) => l.part), this.ball, this.plane],
      floors: [{ m: chain(move(0, 0, this.midZ + 0.2), rotX(-Math.PI / 2), size(this.halfW * 1.9, 2.6 + rows.length * 0.7)), strength: 0.42 }],
      view: mat(), proj: mat(), eye: [0, 0, 1], key: [-0.5, 0.9, 0.8], up: [0, 1, 0], front: [0, 0.3, 1],
      around: { at: [0, 0.2, this.midZ], r: this.halfW + 1.1 }, tone: [1.45, 0.66, 1], soft: 0.16,
    };
  }

  /** a letter jumps when it is touched; x and y run from -1 to 1 over the picture */
  poke(x: number, y: number, hard: boolean) {
    const v = this.frame;
    let best: Letter | undefined, near = hard ? 0.09 : 0.06;
    for (const l of this.letters) {
      const p = this.project([l.x, 0.35, l.z], v), d = Math.hypot((p[0] - x), (p[1] - y) / this.lastAspect);
      if (d < near) { near = d; best = l; }
    }
    if (best && best.hop < 0.02 && best.up > 0.9) {
      best.hopV = hard ? 3.1 : 1.5;
      best.air = 0;
      best.spin = hard;
    }
  }
  private lastAspect = 1;
  private project(p: V3, f: Frame) {
    const a = chain(f.proj, f.view), w = a[3] * p[0] + a[7] * p[1] + a[11] * p[2] + a[15];
    return [(a[0] * p[0] + a[4] * p[1] + a[8] * p[2] + a[12]) / w, (a[1] * p[0] + a[5] * p[1] + a[9] * p[2] + a[13]) / w];
  }

  /**
   * p: how much of the footer has come into view, 0 to 1. dt in seconds; a very large dt puts everything in its final place.
   * Returns false once nothing moves any more.
   */
  step(p: number, dt: number, aspect: number, look: readonly [number, number] = [0, 0]): boolean {
    const jump = dt > 1, d = Math.min(dt, 0.05);
    let busy = false;
    for (const l of this.letters) {
      const to = clamp((p - 0.12 - l.order * 0.5) / 0.2);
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
      const a = (1 - Math.min(l.up, 1.12)) * (Math.PI / 2);
      const turn = l.spin ? ease(0, 0.56, l.air) * Math.PI * 2 : 0;
      l.part.m = chain(move(l.x, l.lift * clamp(l.up) + l.hop + 0.004, l.z), move(0, 0, -DEPTH / 2), rotX(-a), move(0, 0, DEPTH / 2), rotY(turn), rotZ(l.hop * 0.16 * (l.x < 0 ? -1 : 1)));
      l.part.hidden = l.up < 0.004 && to === 0;
    }

    // the dot rolls along the front and stops behind the last letter
    const bx = mix(-this.halfW - 1.4, this.dotX, ease(0.3, 0.92, p));
    this.ballX = jump ? bx : this.ballX + (bx - this.ballX) * (1 - Math.exp(-d * 7));
    if (Math.abs(bx - this.ballX) > 0.002) busy = true;
    const home = ease(this.dotX - 1.5, this.dotX, this.ballX);
    this.ball.m = chain(move(this.ballX, 0.115, mix(0.62, this.dotZ, home)), rotZ(-(this.ballX - this.dotX) / 0.115), rotX(1.1), rotZ(0.4));

    // the plane comes in from the left, goes once round the name and lands
    const t0 = ease(0.1, 1, p);
    this.planeAt = jump ? t0 : this.planeAt + (t0 - this.planeAt) * (1 - Math.exp(-d * 3.4));
    if (Math.abs(t0 - this.planeAt) > 0.0008) busy = true;
    this.plane.m = this.flight(this.planeAt);

    // the camera swings a little with the scroll and the mouse
    const wide = this.layout === "wide";
    this.lastAspect = aspect;
    const fov = 0.46, need = this.halfW * (wide ? 1.13 : 1.07);
    // the whole name fits, whichever side of the picture is the tight one
    const dist = Math.max(need / aspect, wide ? 1.22 : 1.72) / Math.tan(fov / 2) + (wide ? 0.6 : 0.4);
    const cam = orbit([0, wide ? 0.38 : 0.3, this.midZ], dist, mix(-0.16, 0.05, p) + look[0] * 0.07, mix(0.86, 0.53, p) - look[1] * 0.04, fov, aspect);
    this.frame.view = cam.view;
    this.frame.eye = cam.eye;
    this.frame.proj = frustum(-cam.r, cam.r, -cam.t, cam.t, cam.n, cam.f);
    return busy;
  }

  private route(t: number): V3 {
    const w = this.halfW, e = this.end, z = this.midZ;
    const pts: V3[] = [[-w - 2.6, 2.1, z + 1.6], [-w * 0.45, 1.25, 1.15], [w * 0.62, 1.3, 1.0], [w + 0.45, 1.65, z - 0.3], [w * 0.35, 1.95, z - 1.1], [e[0] - 1.5, 1.6, -0.35], e];
    const n = pts.length - 1, s = clamp(t) * n, i = Math.min(n - 1, Math.floor(s)), u = s - i;
    const at = (k: number) => pts[Math.max(0, Math.min(n, k))];
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)) as unknown as V3;
  }

  private flight(t: number) {
    const p = this.route(t), a = this.route(Math.max(0, t - 0.012)), b = this.route(Math.min(1, t + 0.012));
    const f: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const yaw = Math.atan2(-f[2], f[0]), pitch = Math.atan2(f[1], Math.hypot(f[0], f[2]));
    const c = this.route(Math.min(1, t + 0.06)), far = Math.atan2(-(c[2] - p[2]), c[0] - p[0]);
    let bend = t < 0.93 ? far - yaw : 0;
    bend = Math.atan2(Math.sin(bend), Math.cos(bend));
    const land = ease(0.9, 1, t);
    // z is up for the plane, y for the floor; at the end it rests on the letter, nose a little up
    return chain(move(p[0], p[1], p[2]), rotY(mix(yaw, 0.5, land)), rotZ(mix(clamp(pitch, -0.6, 0.6), 0.16, land)), rotX(-clamp(bend * 1.3, -0.9, 0.9) * (1 - land)), rotX(-Math.PI / 2), size(0.5));
  }
}
