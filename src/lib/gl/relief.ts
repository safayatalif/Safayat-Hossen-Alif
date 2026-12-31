import { chain, clamp, move, rotZ, size, type Mat4 } from "./math";
import { Mesh } from "./mesh";
import { blank, onPage, part, type Model, type Part, type Rect } from "./scene";
import { area, long, oval, readPath, roundRect, stretch, tidy, triangles, type Line, type P2 } from "./svg-shape";

/** what a drawn shape looks like right now */
export type Look = {
  /** from the shape's own units to those of the drawing, as in SVG: x' = a x + c y + e, y' = b x + d y + f */
  m: readonly [number, number, number, number, number, number];
  /** colours in the shader's own (linear) values with their opacity, or null for none */
  fill: readonly [number, number, number, number] | null;
  stroke: readonly [number, number, number, number] | null;
  /** stroke width and dashes, in the shape's own units; `off` moves the dashes */
  width: number; dash: readonly number[]; off: number;
  /** 0 to 1, with everything around it counted in */
  opacity: number;
};
export type Shape = {
  kind: "rect" | "circle" | "ellipse" | "path" | "line";
  /** x y w h r | cx cy rx ry */
  n: readonly number[];
  d?: string;
  /** a round thing (a tree top) rather than a disc */
  ball?: boolean;
  /** where the shape lies in the drawing before CSS moves it */
  home?: Look["m"];
  look: () => Look;
};

/** how far away the reader is, in widths of the picture */
const FAR = 2.5;
type Rgb = readonly [number, number, number, number];
type Solid = {
  shape: Shape; z: number; deep: number;
  body?: Part; edge?: Part;
  tube?: { chunks: { p: Part; from: number; to: number }[]; len: number };
  dots?: { p: Part[]; line: P2[]; len: number; period: number };
};
const flip = (pts: readonly P2[]): P2[] => pts.map(([x, y]) => [x, -y]);

/**
 * A drawing given depth. Every shape of an SVG becomes a solid piece at the very same place, one laid on the other in the
 * order they were drawn, and follows what CSS does to the drawing: where it moves, its colours, its dashes.
 * Seen from the side a little, so the edges show; the drawing itself does not get distorted.
 */
export class ReliefScene implements Model {
  readonly frame = blank({ key: [-0.62, 0.92, 1.05], front: [0, 0, 1], soft: 0.34, tone: [1.42, 0.64, 1] });
  readonly rect: Rect;
  private k: number;
  private solids: Solid[] = [];

  /** rect: the canvas in the drawing's pixels; k: pixels for one unit of the drawing */
  constructor(shapes: Shape[], rect: Rect, k: number, fromRight = false) {
    this.rect = rect;
    this.k = k;
    const tops: { box: [number, number, number, number]; z: number }[] = [];
    this.side = fromRight ? 1 : -1;
    for (const shape of shapes) {
      const lk = shape.look(), lines = this.lines(shape);
      if (!lines.length) continue;
      const box = this.box(lines.flatMap((l) => l.pts), shape.home ?? lk.m);
      const grow = Math.max(0.0001, Math.min(box[2] - box[0], box[3] - box[1]));
      const under = tops.reduce((z, t) => (t.box[0] < box[2] - 0.4 && box[0] < t.box[2] - 0.4 && t.box[1] < box[3] - 0.4 && box[1] < t.box[3] - 0.4 ? Math.max(z, t.z) : z), 0);
      const solid: Solid = { shape, z: under, deep: 0 };
      const w = lk.width, filled = !!lk.fill && shape.kind !== "line" && lines.some((l) => l.pts.length > 2 && Math.abs(area(l.pts)) > 0.5);
      if (filled) {
        const deep = (solid.deep = clamp(grow * 0.3, 3, 17));
        const m = new Mesh(), rim = new Mesh();
        if (shape.ball) {
          const [cx, cy, r] = shape.n;
          m.use("tint").at(move(cx, -cy, 0)).ball(r, 34);
          solid.deep = r * 0.9; solid.z = Math.max(under, r * 0.7);
        } else for (const l of lines) {
          let p = flip(tidy(l.pts, true, 0.12));
          if (p.length < 3) continue;
          if (area(p) < 0) p = p.reverse();
          const cut = triangles(p), bevel = Math.min(deep * 0.42, grow * 0.16, lk.stroke ? Math.max(1.2, w * 0.95) : 1.5);
          m.use("tint").at(move(0, 0, deep / 2)).extrude([p], cut, deep, bevel, 3, undefined, "cap");
          rim.use("tint").at(move(0, 0, deep / 2)).extrude([p], cut, deep, bevel, 3, undefined, "rim");
        }
        solid.body = part(m);
        if (!shape.ball) tops.push({ box, z: under + deep });
        // the pen line of the drawing becomes the edge of the piece
        if (rim.i.length) solid.edge = part(rim);
      } else if (lk.stroke && w > 0) {
        const r = Math.max(0.55, w * 0.62), all = lines.map((l) => (l.closed || shape.kind === "circle" || shape.kind === "ellipse" || shape.kind === "rect" ? [...l.pts, l.pts[0]] : l.pts));
        const total = all.reduce((s, l) => s + long(l), 0), period = lk.dash.reduce((s, x) => s + x, 0) * (lk.dash.length % 2 ? 2 : 1);
        solid.z = under + r * 0.7; solid.deep = r;
        if (period > 0 && period < total * 0.4 && lines.length < 12) {
          // small dashes: each one a bead or a short stick that travels along the line
          const on = lk.dash[0], stick = new Mesh().use("ink"), line = all.length === 1 ? all[0] : all.flat();
          const half = Math.max(0, on / 2 - 0.1);
          stick.wire(half > 0.3 ? [[-half, 0, 0], [half, 0, 0]] : [[-0.05, 0, 0], [0.05, 0, 0]], r, 8);
          solid.dots = { p: Array.from({ length: Math.min(90, Math.ceil(long(line) / period) + 1) }, () => part(stick)), line, len: long(line), period };
        } else {
          const cut = lk.dash.length ? 28 : 1, chunks: { p: Part; from: number; to: number }[] = [];
          let d = 0;
          for (const l of all) {
            const len = long(l);
            for (let c = 0; c < cut; c++) {
              const from = (c / cut) * len, to = ((c + 1) / cut) * len, pts = cut === 1 ? l : stretch(l, from, to);
              if (pts.length < 2 && len > 0.2) continue;
              const m = new Mesh().use("ink");
              this.pipe(m, pts, r, 0);
              chunks.push({ p: part(m), from: d + from, to: d + to });
            }
            d += len;
          }
          solid.tube = { chunks, len: d };
        }
        if (grow > 6) tops.push({ box, z: under + r * 1.2 });
      }
      this.solids.push(solid);
    }
    this.frame.parts = this.solids.flatMap((s) => [s.body, s.edge, ...(s.tube?.chunks.map((c) => c.p) ?? []), ...(s.dots?.p ?? [])]).filter((p): p is Part => !!p);
    const { l, t, w, h } = rect;
    this.frame.floors = [{ m: chain(move(l + w / 2, -(t + h / 2), -0.5), size(w / 2, h / 2, 1)), strength: 0.26 }];
    this.frame.around = { at: [l + w / 2, -(t + h / 2), 8], r: Math.hypot(w, h) / 2 + 12 };
  }
  private side: number;

  /** where the reader stands, up and to one side */
  private from(look: readonly [number, number]): [number, number] {
    const { l, t, w, h } = this.rect, wide = Math.max(w, h);
    return [l + w / 2 + (this.side * 0.92 + look[0] * 0.5) * wide, t + h / 2 - (0.95 + look[1] * 0.3) * wide];
  }
  /** how many pixels something that lies on the drawing at (x, y) has to move to stay on top of it, as the reader sees it from the front */
  shift(x: number, y: number): [number, number] {
    const { rect: { w, h }, k } = this;
    let z = 0;
    for (const s of this.solids) if (s.body && !s.shape.ball) {
      const b = this.box(this.lines(s.shape).flatMap((q) => q.pts), s.shape.home ?? s.shape.look().m);
      if (b[0] < x && x < b[2] && b[1] < y && y < b[3]) z = Math.max(z, s.z + s.deep);
    }
    const D = Math.max(w, h) * FAR, [cx, cy] = this.from([0, 0]), g = (z * k) / (D - z * k);
    return [(x * k - cx) * g, (y * k - cy) * g];
  }

  private pipe(m: Mesh, pts: readonly P2[], r: number, z: number) {
    const p = tidy(flip(pts), false, 0.1);
    // a dot drawn as a line of no length
    if (p.length < 2 || long(p) < 0.4 * r) { m.at(move(pts[0][0], -pts[0][1], z)).ball(r, 12); return; }
    // sharp corners get a ball, so the wire never thins out there
    const run: [number, number, number][][] = [[]];
    p.forEach((q, i) => {
      run[run.length - 1].push([q[0], q[1], z]);
      const a = p[i - 1], b = p[i + 1];
      if (a && b) {
        const u = [q[0] - a[0], q[1] - a[1]], v = [b[0] - q[0], b[1] - q[1]], c = (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]) || 1);
        if (c < 0.7) run.push([[q[0], q[1], z]]);
      }
    });
    m.at();
    for (const q of run) if (q.length > 1) m.wire(q, r, 8);
  }

  private lines({ kind, n, d }: Shape): Line[] {
    if (kind === "rect") return [{ pts: roundRect(n[0], n[1], n[2], n[3], n[4]), closed: true }];
    if (kind === "circle") return [{ pts: oval(n[0], n[1], n[2], n[2]), closed: true }];
    if (kind === "ellipse") return [{ pts: oval(n[0], n[1], n[2], n[3]), closed: true }];
    return readPath(d ?? "").filter((l) => l.pts.length > 1);
  }
  private box(pts: readonly P2[], m: Look["m"]): [number, number, number, number] {
    const b: [number, number, number, number] = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [x, y] of pts) {
      const u = m[0] * x + m[2] * y + m[4], v = m[1] * x + m[3] * y + m[5];
      b[0] = Math.min(b[0], u); b[1] = Math.min(b[1], v); b[2] = Math.max(b[2], u); b[3] = Math.max(b[3], v);
    }
    return b;
  }

  /** the shape's flat placement, lifted to its height */
  private place(m: Look["m"], z: number, k: number, zoom: number): Mat4 {
    const s = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])) || 0.001;
    return new Float32Array([m[0] * k, -m[1] * k, 0, 0, -m[2] * k, m[3] * k, 0, 0, 0, 0, s * k * zoom, 0, m[4] * k, -m[5] * k, z * k, 1]);
  }
  private paint(p: Part, c: Rgb) {
    p.tint = [c[0], c[1], c[2], 1];
  }

  step(_t: number, _dt: number, look: readonly [number, number], still: boolean) {
    const { rect: { w, h }, k } = this, wide = Math.max(w, h);
    onPage(this.frame, this.rect, ...this.from(look), wide * FAR);
    for (const s of this.solids) {
      const q = s.shape.look(), det = Math.abs(q.m[0] * q.m[3] - q.m[1] * q.m[2]);
      const gone = det < 0.0004 || q.opacity < 0.05;
      // something that fades in comes down onto the drawing
      const lift = (1 - clamp(q.opacity * 1.2)) * 9, m = this.place(q.m, s.z + lift, k, 1);
      if (s.body) {
        s.body.hidden = gone || !q.fill || q.fill[3] < 0.04;
        s.body.m = m;
        if (q.fill) this.paint(s.body, q.fill);
      }
      if (s.edge) {
        s.edge.hidden = s.body!.hidden;
        s.edge.m = m;
        const f = q.fill, e = q.stroke;
        if (f) this.paint(s.edge, e ? [e[0] * 0.8 + f[0] * 0.1, e[1] * 0.8 + f[1] * 0.1, e[2] * 0.8 + f[2] * 0.1, 1] : [f[0] * 0.62, f[1] * 0.62, f[2] * 0.62, 1]);
      }
      if (s.tube) for (const c of s.tube.chunks) {
        let on = true;
        if (q.dash.length) {
          const period = q.dash.reduce((a, b) => a + b, 0) * (q.dash.length % 2 ? 2 : 1);
          const at = ((((c.from + c.to) / 2 + q.off) % period) + period) % period;
          let d = 0;
          on = true;
          for (let i = 0; i < 12; i++) { d += q.dash[i % q.dash.length]; if (at < d) { on = i % 2 === 0; break; } }
        }
        c.p.hidden = gone || !on || !q.stroke;
        c.p.m = m;
        if (q.stroke) this.paint(c.p, q.stroke);
      }
      if (s.dots) {
        const { line, len, period } = s.dots, start = ((((q.dash[0] ?? 0) / 2 - q.off) % period) + period) % period;
        let i = 1, d = 0;
        s.dots.p.forEach((p, j) => {
          const at = start + j * period;
          p.hidden = gone || at > len || !q.stroke;
          if (p.hidden) return;
          while (i < line.length - 1 && d + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]) < at) { d += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]); i++; }
          const a = line[i - 1], b = line[i], u = (at - d) / (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1);
          p.m = chain(m, move(a[0] + (b[0] - a[0]) * u, -(a[1] + (b[1] - a[1]) * u)), rotZ(Math.atan2(a[1] - b[1], b[0] - a[0])));
          if (q.stroke) this.paint(p, q.stroke);
        });
      }
    }
    return !still;
  }
}
