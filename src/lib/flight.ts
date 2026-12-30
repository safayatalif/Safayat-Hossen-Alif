/** Geometry of the line that flies down the home page. No DOM in here, so it can be tested. */

export type Pt = readonly [number, number];
export type Cubic = readonly [Pt, Pt, Pt, Pt];
export type Side = "l" | "r";

/** one stretch of the flight; `keys` say at which reading position it starts and ends */
export type Segment = { curves: Cubic[]; keys: readonly [number, number] };

export type Layout = {
  /** where the plane is thrown from */
  start: Pt;
  /** where it lands */
  end: Pt;
  /** the empty strips between sections, top to bottom: middle, half height, and the side to fly to */
  gaps: { y: number; r: number; to: Side }[];
  left: number;
  right: number;
  vh: number;
  /** a loop in every other gap; left out where a 3D object stands there */
  loops?: boolean;
};

/** down one gutter with a light sway; it always leaves and arrives straight down */
const down = (x: number, y0: number, y1: number, sway: number): Cubic[] => {
  const n = Math.max(2, 2 * Math.round((y1 - y0) / 640));
  const h = (y1 - y0) / n;
  return Array.from({ length: n }, (_, i): Cubic => {
    const a = y0 + i * h, out = i % 2 === 0, s = i % 4 < 2 ? sway : -sway;
    const from = out ? x : x + s, to = out ? x + s : x;
    return [[from, a], [from, a + h * 0.45], [to, a + h * 0.55], [to, a + h]];
  });
};

/** across the page in the gap between two sections, if asked with a loop in the middle */
const cross = (x0: number, x1: number, y: number, r: number, loop: boolean): Cubic[] => {
  const dir = x1 > x0 ? 1 : -1, w = Math.abs(x1 - x0), m = (x0 + x1) / 2;
  const rx = Math.min(w * 0.2, r * 2.4); // how wide the two corners are
  const lift = r * (loop ? 0.2 : 0.55);
  const a: Pt = [x0 + dir * rx, y + lift], b: Pt = [x1 - dir * rx, y - lift];
  const into: Cubic = [[x0, y - r], [x0, y - r * 0.2], [x0 + dir * rx * 0.4, a[1]], a];
  const off: Cubic = [b, [x1 - dir * rx * 0.4, b[1]], [x1, y + r * 0.2], [x1, y + r]];
  if (!loop) return [into, [a, [a[0] + dir * w * 0.28, a[1]], [b[0] - dir * w * 0.28, b[1]], b], off];
  // the curl is one curve with its handles crossed; the lines on both sides meet it at its own angle
  const s = Math.min(r * 0.62, w * 0.09), f = 4.2, up = r * 1.45, base = y + r * 0.5;
  const p: Pt = [m - dir * s, base], q: Pt = [m + dir * s, base];
  const slope = up / ((1 + f) * s), l = Math.min(w * 0.14, r * 1.9);
  return [
    into,
    [a, [a[0] + dir * w * 0.12, a[1]], [p[0] - dir * l, base + l * slope * 0.8], p],
    [p, [m + dir * f * s, base - up], [m - dir * f * s, base - up], q],
    [q, [q[0] + dir * l, base + l * slope * 0.8], [b[0] - dir * w * 0.12, b[1]], b],
    off,
  ];
};

export function buildFlight(L: Layout): Segment[] {
  const sway = Math.min(12, L.left * 0.25);
  const x = (s: Side) => (s === "l" ? L.left : L.right);
  const hold = L.vh * 0.17; // a crossing takes about a third of a screen of scrolling
  const out: Segment[] = [];
  const [sx, sy] = L.start;

  // thrown to the right, over a small rise, then down the right side
  const turn = sy + 96;
  let at = L.right, y = turn, key = L.vh * 0.42;
  out.push({ curves: [[[sx, sy], [sx + (at - sx) * 0.45, sy - 74], [at, sy - 60], [at, turn]]], keys: [0, key] });

  L.gaps.forEach((g, i) => {
    const y0 = Math.max(g.y - g.r, y), k0 = Math.max(g.y - hold, key), k1 = Math.max(g.y + hold, k0 + 1);
    out.push({ curves: down(at, y, y0, sway), keys: [key, k0] });
    out.push({ curves: cross(at, x(g.to), g.y, g.r, !!L.loops && i % 2 === 0), keys: [k0, k1] });
    at = x(g.to); y = g.y + g.r; key = k1;
  });

  const [ex, ey] = L.end;
  const bend = Math.max(y, ey - 150), kb = Math.max(bend, key + 1);
  out.push({ curves: down(at, y, bend, sway), keys: [key, kb] });
  out.push({ curves: [[[at, bend], [at, ey + 48], [ex - 28, ey + 70], [ex, ey]]], keys: [kb, kb + 150] });
  return out;
}

export const toPath = (cs: Cubic[]) =>
  `M${cs[0][0].map((n) => n.toFixed(1)).join(" ")}` +
  cs.map((c) => `C${c.slice(1).map((p) => p.map((n) => n.toFixed(1)).join(" ")).join(" ")}`).join("");

export type Sample = { x: number; y: number; a: number; at: number };

/** points along the curves with the heading, `at` running from 0 to 1 */
export function sample(cs: Cubic[], step = 9): { pts: Sample[]; len: number } {
  const raw: { x: number; y: number; a: number; d: number }[] = [];
  let d = 0, px = cs[0][0][0], py = cs[0][0][1], last = 0;
  cs.forEach(([p0, p1, p2, p3]) => {
    const rough = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) + Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) + Math.hypot(p3[0] - p2[0], p3[1] - p2[1]);
    const n = Math.max(4, Math.ceil(rough / step));
    for (let i = raw.length ? 1 : 0; i <= n; i++) {
      const t = i / n, u = 1 - t;
      const at = (k: 0 | 1) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k];
      const dv = (k: 0 | 1) => u * u * (p1[k] - p0[k]) + 2 * u * t * (p2[k] - p1[k]) + t * t * (p3[k] - p2[k]);
      const x = at(0), y = at(1);
      let a = Math.atan2(dv(1), dv(0));
      // keep the heading continuous, so the plane never spins the long way round
      while (raw.length && a - last > Math.PI) a -= 2 * Math.PI;
      while (raw.length && a - last < -Math.PI) a += 2 * Math.PI;
      d += Math.hypot(x - px, y - py);
      px = x; py = y; last = a;
      raw.push({ x, y, a, d });
    }
  });
  return { pts: raw.map((r) => ({ x: r.x, y: r.y, a: r.a, at: d ? r.d / d : 1 })), len: d };
}
