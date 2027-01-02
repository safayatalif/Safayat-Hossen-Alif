import { chain, clamp, ease, mix, move, rotX, rotZ, size } from "./math";
import { Mesh } from "./mesh";
import { blank, onPage, part, type Floor, type Model, type Part, type Rect } from "./scene";

export type Spot = { x: number; y: number };
export type RailPlan = { rect: Rect; nodes: Spot[]; /** the side branch, as points */ fork: Spot[] };

const HIGH = 11, UP = 30, FAR = 760, R = 19, BEADS = 26;
type Kind = "wait" | "on" | "done";

const coin = (k: Kind) => {
  const m = new Mesh().at(rotX(Math.PI / 2));
  m.use(k === "on" ? "dark" : "card").cyl(R - 1.6, 11, 2.2, 44);
  m.use(k === "wait" ? "metal" : k === "on" ? "lite" : "ac").at(rotX(Math.PI / 2), move(0, 1.5)).lathe([[R - 2.6, -4], [R, -4], [R + 0.9, -2.6], [R + 0.9, 2.6], [R, 4], [R - 2.6, 4]], 48);
  return m;
};
/** one unit long along x, for bars that grow */
const bar = (slot: "metal" | "ac", r: number) => new Mesh().use(slot).at(rotZ(-Math.PI / 2)).lathe([[r, 0], [r, 1]], 16);

/** The stages of a project as coins on a rail. The one that runs comes forward, a stage turns over when its state changes. */
export class RailScene implements Model {
  readonly frame = blank({ key: [-0.42, 0.75, 1.15], soft: 0.45, tone: [1.3, 0.6, 1] });
  private kinds = { wait: coin("wait"), on: coin("on"), done: coin("done") };
  private coins: { p: Part; kind: Kind; next: Kind; flip: number; z: number }[];
  private track: Part; private fill: Part; private head: Part; private beads: Part[]; private dashes: Part[] = [];
  private at = 0; private since = 0; private len: number; private angle: number;
  /** for the icons, which are part of the page: how far each coin is turned (radians) and how much bigger it looks */
  readonly icons: { turn: number; big: number }[];

  readonly plan: RailPlan;
  readonly period: number;
  constructor(plan: RailPlan, period = 2.6) {
    this.plan = plan;
    this.period = period;
    const { nodes, rect } = plan, a = nodes[0], b = nodes[nodes.length - 1];
    this.len = Math.hypot(b.x - a.x, b.y - a.y);
    this.angle = Math.atan2(-(b.y - a.y), b.x - a.x);
    this.coins = nodes.map((_, i) => ({ p: part(this.kinds[i ? "wait" : "on"]), kind: i ? "wait" : "on", next: i ? "wait" : "on", flip: 1, z: i ? 0 : 1 }));
    this.icons = nodes.map(() => ({ turn: 0, big: 1 }));
    this.track = part(bar("metal", 2.1));
    this.fill = part(bar("ac", 3.1));
    this.head = part(new Mesh().use("ac").ball(5.4, 20));
    const dot = new Mesh().use("ac").ball(1.9, 10);
    this.beads = Array.from({ length: BEADS }, () => part(dot));
    if (plan.fork.length) {
      const dash = new Mesh().use("ac").wire([[-2.6, 0, 0], [2.6, 0, 0]], 1.7, 8);
      this.dashes = Array.from({ length: Math.floor(this.along(1e9).total / 13) }, () => part(dash));
    }
    this.frame.parts = [this.track, this.fill, this.head, ...this.dashes, ...this.coins.map((c) => c.p), ...this.beads];
    const floor: Floor = { m: chain(move(rect.l + rect.w / 2, -(rect.t + rect.h / 2)), size(rect.w / 2, rect.h / 2, 1)), strength: 0.3 };
    this.frame.floors = [floor];
    this.frame.around = { at: [rect.l + rect.w / 2, -(rect.t + rect.h / 2), 20], r: Math.hypot(rect.w, rect.h) / 2 + 30 };
  }

  private along(d: number) {
    const f = this.plan.fork;
    let total = 0;
    for (let i = 1; i < f.length; i++) {
      const dx = f[i].x - f[i - 1].x, dy = f[i].y - f[i - 1].y, l = Math.hypot(dx, dy) || 1;
      if (total + l >= d) { const k = (d - total) / l; return { x: f[i - 1].x + dx * k, y: f[i - 1].y + dy * k, a: Math.atan2(-dy, dx), total }; }
      total += l;
    }
    const e = f[f.length - 1];
    return { x: e.x, y: e.y, a: 0, total };
  }

  /** the stage that runs; one more than the last means all are done */
  active = 0;
  step(t: number, dt: number, look: readonly [number, number], still: boolean) {
    const { rect, nodes } = this.plan, n = nodes.length, act = this.active;
    onPage(this.frame, rect, rect.l + rect.w / 2, rect.t + rect.h / 2, FAR);
    this.frame.key = [-0.42 - look[0] * 0.25, 0.75 - look[1] * 0.2, 1.15];
    const d = still ? 9 : dt, k = 1 - Math.exp(-d * 5.5);
    const to = Math.min(1, act / (n - 1));
    this.at += (to - this.at) * k;
    const base = chain(move(nodes[0].x, -nodes[0].y, HIGH), rotZ(this.angle));
    this.track.m = chain(base, size(this.len, 1, 1));
    this.fill.m = chain(base, size(Math.max(0.01, this.len * this.at), 1, 1));
    this.head.m = chain(base, move(this.len * this.at, 0));
    this.coins.forEach((c, i) => {
      const kind: Kind = i === act ? "on" : i < act ? "done" : "wait";
      if (kind !== c.next) { c.next = kind; c.flip = 0; if (i === act) this.since = t; }
      c.flip = Math.min(1, c.flip + d / 0.62);
      if (c.flip >= 0.5) c.kind = c.next;
      c.p.mesh = this.kinds[c.kind];
      c.z += ((c.next === "on" ? 1 : 0) - c.z) * k;
      const e = ease(0, 1, c.flip), turn = e < 0.5 ? e * Math.PI : (e - 1) * Math.PI;
      const z = HIGH + c.z * UP + Math.sin(e * Math.PI) * 16;
      // straight in front of its own place, wherever the reader looks from
      const s = 1 - z / FAR, cx = rect.l + rect.w / 2, cy = rect.t + rect.h / 2;
      c.p.m = chain(move(cx + (nodes[i].x - cx) * s, -(cy + (nodes[i].y - cy) * s), z), rotX(turn));
      this.icons[i].turn = turn;
      this.icons[i].big = 1 / (1 - (z + 6) / FAR) - 1 / (1 - HIGH / FAR) + 1;
    });
    // a ring of beads fills up around the stage that runs
    // past the last stage nothing runs: all coins are done
    const on = this.coins[Math.min(act, n - 1)], part0 = still ? 1 : clamp((t - this.since) / this.period);
    this.beads.forEach((b, j) => {
      const full = clamp(part0 * BEADS - j);
      b.hidden = full < 0.05 || on.kind !== "on";
      const a = Math.PI / 2 - (j / BEADS) * Math.PI * 2, r = R + 8;
      b.m = chain(move(on.p.m[12] + Math.cos(a) * r, on.p.m[13] + Math.sin(a) * r, on.p.m[14] - 4), size(Math.max(0.05, full)));
    });
    this.dashes.forEach((p, j) => {
      const run = still ? 0 : (t * 15.7) % 13, q = this.along(j * 13 + run);
      const rise = mix(HIGH, 20, Math.sin(clamp((j * 13 + run) / (this.dashes.length * 13)) * Math.PI));
      p.m = chain(move(q.x, -q.y, rise), rotZ(q.a));
    });
    return !still;
  }
}
