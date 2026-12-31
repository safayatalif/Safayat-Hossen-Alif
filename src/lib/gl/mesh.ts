import { cross, mat, mul, norm, type Mat4, type V3 } from "./math";

/** Which material a face is made of. The colours come from the theme (see palette.ts). */
export const SLOT = { card: 0, ac: 1, lite: 2, dark: 3, tint: 4, ink: 5, metal: 6, glow: 7 } as const;
export type Slot = keyof typeof SLOT;

type P2 = readonly [number, number];
const TAU = Math.PI * 2;

/** One solid object, put together from rounded shapes. Everything added goes through the current placement (`at`). */
export class Mesh {
  /** x y z, normal x y z, material */
  readonly v: number[] = [];
  readonly i: number[] = [];
  private m: Mat4 = mat();
  private s = 0;

  /** where the next shapes go; no argument: back to the middle */
  at(...ms: Mat4[]) {
    this.m = ms.length ? ms.reduce((a, b) => mul(a, b)) : mat();
    return this;
  }
  use(slot: Slot) {
    this.s = SLOT[slot];
    return this;
  }

  private put(p: V3, n: V3) {
    const m = this.m;
    const q = norm([m[0] * n[0] + m[4] * n[1] + m[8] * n[2], m[1] * n[0] + m[5] * n[1] + m[9] * n[2], m[2] * n[0] + m[6] * n[1] + m[10] * n[2]]);
    this.v.push(
      m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
      q[0], q[1], q[2], this.s,
    );
    return this.v.length / 7 - 1;
  }

  /** a flat triangle, seen from the side its corners run anticlockwise on */
  tri(a: V3, b: V3, c: V3) {
    const n = norm(cross([b[0] - a[0], b[1] - a[1], b[2] - a[2]], [c[0] - a[0], c[1] - a[1], c[2] - a[2]]));
    this.i.push(this.put(a, n), this.put(b, n), this.put(c, n));
    return this;
  }

  /** a sheet through a grid of points, smooth across the grid */
  sheet(nu: number, nv: number, f: (u: number, v: number) => V3) {
    const base = this.v.length / 7, e = 1e-3;
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) {
      const u = a / nu, v = b / nv, p = f(u, v);
      const d = (x: V3, y: V3): V3 => [x[0] - y[0], x[1] - y[1], x[2] - y[2]];
      this.put(p, norm(cross(d(f(u + e, v), f(u - e, v)), d(f(u, v + e), f(u, v - e)))));
    }
    for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) {
      const o = base + a * (nv + 1) + b, q = o + nv + 1;
      this.i.push(o, q, o + 1, o + 1, q, q + 1);
    }
    return this;
  }

  /** like `sheet`, but quicker: each point is worked out once and the shading comes from its neighbours. `round` says which way the sheet closes on itself. */
  skin(nu: number, nv: number, f: (u: number, v: number) => V3, round?: "u" | "v") {
    const base = this.v.length / 7, w = nv + 1, p: V3[] = [];
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) p.push(f(a / nu, b / nv));
    const near = (k: number, n: number, loop: boolean) => (loop ? [k ? k - 1 : n - 1, k < n ? k + 1 : 1] : [Math.max(0, k - 1), Math.min(n, k + 1)]);
    for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) {
      const [a0, a1] = near(a, nu, round === "u"), [b0, b1] = near(b, nv, round === "v");
      const x = p[a1 * w + b], y = p[a0 * w + b], c = p[a * w + b1], d = p[a * w + b0];
      this.put(p[a * w + b], norm(cross([x[0] - y[0], x[1] - y[1], x[2] - y[2]], [c[0] - d[0], c[1] - d[1], c[2] - d[2]])));
    }
    for (let a = 0; a < nu; a++) for (let b = 0; b < nv; b++) {
      const o = base + a * w + b, q = o + w;
      this.i.push(o, q, o + 1, o + 1, q, q + 1);
    }
    return this;
  }

  /** a box with rounded edges; w h d are the full outer sizes. `taper` makes the front face (+z) that much smaller. */
  box(w: number, h: number, d: number, r = 0.05, seg = 3, taper = 0) {
    const half = [w / 2, h / 2, d / 2] as const;
    r = Math.min(r, ...half);
    const arc = Array.from({ length: seg + 1 }, (_, k) => Math.tan((k / seg) * (Math.PI / 4)) * r);
    const line = (x: number) => [...arc.map((a) => -(x - r) - a).reverse(), ...arc.map((a) => x - r + a)];
    for (let ax = 0; ax < 3; ax++) for (const sg of [1, -1]) {
      const u = (ax + 1) % 3, w2 = (ax + 2) % 3;
      const lu = line(half[u]), lv = line(half[w2]), base = this.v.length / 7;
      for (const a of lu) for (const b of lv) {
        const p = [0, 0, 0];
        p[ax] = sg * half[ax]; p[u] = a; p[w2] = b;
        const inner = p.map((x, k) => Math.max(-half[k] + r, Math.min(half[k] - r, x)));
        const n = norm([p[0] - inner[0], p[1] - inner[1], p[2] - inner[2]]);
        const z = inner[2] + n[2] * r, k = 1 - taper * (z / d + 0.5);
        this.put([(inner[0] + n[0] * r) * k, (inner[1] + n[1] * r) * k, z], taper ? norm([n[0], n[1], n[2] + ((taper * w) / 2 / d) * Math.hypot(n[0], n[1])]) : n);
      }
      const nv = lv.length;
      for (let a = 0; a < lu.length - 1; a++) for (let b = 0; b < nv - 1; b++) {
        const o = base + a * nv + b;
        if (sg > 0) this.i.push(o, o + nv, o + 1, o + 1, o + nv, o + nv + 1);
        else this.i.push(o, o + 1, o + nv, o + 1, o + nv + 1, o + nv);
      }
    }
    return this;
  }

  /** a turned shape around the y axis. `line` runs from bottom to top as [radius, y]; corners sharper than about 30° stay sharp. */
  lathe(line: readonly P2[], seg = 40) {
    const dirs = line.slice(1).map((p, k): P2 => {
      const dx = p[0] - line[k][0], dy = p[1] - line[k][1], l = Math.hypot(dx, dy) || 1;
      return [dy / l, -dx / l];
    });
    for (let k = 0; k < dirs.length; k++) {
      const soft = (j: number): P2 => {
        const a = dirs[k], b = dirs[j];
        if (!b || a[0] * b[0] + a[1] * b[1] < 0.86) return a;
        const l = Math.hypot(a[0] + b[0], a[1] + b[1]);
        return [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
      };
      const n0 = soft(k - 1), n1 = soft(k + 1), base = this.v.length / 7;
      for (let t = 0; t <= seg; t++) {
        const c = Math.cos((t / seg) * TAU), s = Math.sin((t / seg) * TAU);
        this.put([line[k][0] * c, line[k][1], line[k][0] * s], [n0[0] * c, n0[1], n0[0] * s]);
        this.put([line[k + 1][0] * c, line[k + 1][1], line[k + 1][0] * s], [n1[0] * c, n1[1], n1[0] * s]);
      }
      for (let t = 0; t < seg; t++) {
        const o = base + t * 2;
        this.i.push(o, o + 1, o + 2, o + 2, o + 1, o + 3);
      }
    }
    return this;
  }

  /** a disc or post standing on the y axis, its rims rounded by b */
  cyl(r: number, h: number, b = 0.04, seg = 40) {
    const arc = [0, 1, 2, 3].map((k) => (k / 3) * (Math.PI / 2));
    b = Math.min(b, r, h / 2);
    return this.lathe([
      [0, -h / 2],
      ...arc.map((a): P2 => [r - b + b * Math.sin(a), -h / 2 + b - b * Math.cos(a)]),
      ...arc.map((a): P2 => [r - b + b * Math.cos(a), h / 2 - b + b * Math.sin(a)]),
      [0, h / 2],
    ], seg);
  }

  ball(r: number, seg = 28) {
    const n = Math.max(6, seg >> 1);
    return this.lathe(Array.from({ length: n + 1 }, (_, k): P2 => [r * Math.sin((k / n) * Math.PI), -r * Math.cos((k / n) * Math.PI)]), seg);
  }

  /** a ring lying flat around the y axis */
  ring(R: number, r: number, seg = 64, sides = 10) {
    return this.lathe(Array.from({ length: sides + 1 }, (_, k): P2 => [R + r * Math.sin((k / sides) * TAU), -r * Math.cos((k / sides) * TAU)]), seg);
  }

  /** a round wire along points, with round ends */
  wire(pts: readonly V3[], r: number, sides = 8) {
    const base = this.v.length / 7;
    let side: V3 = [0, 0, 0];
    pts.forEach((p, k) => {
      const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)];
      const t = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const ref: V3 = k ? side : Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0];
      const up = norm(cross(t, cross(ref, t))), w = cross(t, up);
      side = up;
      for (let s = 0; s <= sides; s++) {
        const c = Math.cos((s / sides) * TAU), d = Math.sin((s / sides) * TAU);
        const n: V3 = [up[0] * c + w[0] * d, up[1] * c + w[1] * d, up[2] * c + w[2] * d];
        this.put([p[0] + n[0] * r, p[1] + n[1] * r, p[2] + n[2] * r], n);
      }
    });
    for (let k = 0; k < pts.length - 1; k++) for (let s = 0; s < sides; s++) {
      const o = base + k * (sides + 1) + s, q = o + sides + 1;
      this.i.push(o, o + 1, q, o + 1, q + 1, q);
    }
    const keep = this.m;
    for (const p of [pts[0], pts[pts.length - 1]]) {
      const m = mat();
      m[12] = p[0]; m[13] = p[1]; m[14] = p[2];
      this.m = mul(keep, m);
      this.ball(r, sides);
    }
    this.m = keep;
    return this;
  }

  /** a flat outline given thickness along z, with a rounded edge on both faces; `face` is the material of the two flat sides. `only` makes just those, or just the edge. Outer rings run anticlockwise, holes clockwise. */
  extrude(rings: readonly (readonly P2[])[], tris: readonly number[], depth: number, bevel = 0.03, steps = 3, face?: Slot, only?: "cap" | "rim") {
    const D = depth / 2;
    const cap: P2[] = [];
    for (const ring of rings) {
      const n = ring.length;
      const seg = ring.map((p, k): P2 => {
        const q = ring[(k + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1;
        return [dy / l, -dx / l];
      });
      const mid = ring.map((_, k) => {
        const a = seg[(k + n - 1) % n], b = seg[k], c = a[0] * b[0] + a[1] * b[1];
        const l = Math.hypot(a[0] + b[0], a[1] + b[1]) || 1;
        const d: P2 = [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
        return { d, far: 1 / Math.max(0.45, d[0] * b[0] + d[1] * b[1]), soft: c > 0.8 };
      });
      const inset = (k: number, by: number): P2 => [ring[k][0] - mid[k].d[0] * mid[k].far * by, ring[k][1] - mid[k].d[1] * mid[k].far * by];
      ring.forEach((_, k) => cap.push(inset(k, bevel)));
      if (only === "cap") continue;
      // from the front face round the edge, down the side, round the back edge
      const prof: { by: number; z: number; o: number; f: number }[] = [];
      for (let s = 0; s <= steps; s++) {
        const a = (s / steps) * (Math.PI / 2);
        prof.push({ by: bevel * (1 - Math.sin(a)), z: D - bevel + bevel * Math.cos(a), o: Math.sin(a), f: Math.cos(a) });
      }
      for (const p of [...prof].reverse()) prof.push({ ...p, z: -p.z, f: -p.f });
      for (let k = 0; k < n; k++) {
        const j = (k + 1) % n, base = this.v.length / 7;
        const na = mid[k].soft ? mid[k].d : seg[k], nb = mid[j].soft ? mid[j].d : seg[k];
        for (const p of prof) {
          const a = inset(k, p.by), b = inset(j, p.by);
          this.put([a[0], a[1], p.z], norm([na[0] * p.o, na[1] * p.o, p.f]));
          this.put([b[0], b[1], p.z], norm([nb[0] * p.o, nb[1] * p.o, p.f]));
        }
        for (let s = 0; s < prof.length - 1; s++) {
          const o = base + s * 2;
          this.i.push(o, o + 2, o + 1, o + 1, o + 2, o + 3);
        }
      }
    }
    if (only === "rim") return this;
    if (face) this.use(face);
    for (const sg of [1, -1]) {
      const base = this.v.length / 7;
      for (const p of cap) this.put([p[0], p[1], sg * D], [0, 0, sg]);
      for (let k = 0; k < tris.length; k += 3) {
        const [a, b, c] = [tris[k], tris[k + 1], tris[k + 2]].map((t) => cap[t]);
        const ccw = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0;
        if (ccw === sg > 0) this.i.push(base + tris[k], base + tris[k + 1], base + tris[k + 2]);
        else this.i.push(base + tris[k], base + tris[k + 2], base + tris[k + 1]);
      }
    }
    return this;
  }

  /** a filled shape without dents (its rim runs anticlockwise), given thickness along z */
  plate(rim: readonly P2[], depth: number, bevel = 0.03, face?: Slot) {
    const tris = rim.slice(2).flatMap((_, k) => [0, k + 1, k + 2]);
    return this.extrude([rim], tris, depth, bevel, 3, face);
  }

  /** a disc with any rim and a round hole, both walked with the same number of points: gears, washers */
  wheel(rim: readonly P2[], hole: number, depth: number, bevel = 0.03) {
    const n = rim.length;
    const inner = rim.map(([x, y]): P2 => { const l = Math.hypot(x, y); return [(x / l) * hole, (y / l) * hole]; });
    const tris: number[] = [];
    // holes run clockwise, so the k-th rim point faces hole point n-1-k
    for (let k = 0; k < n; k++) {
      const j = (k + 1) % n, a = n + (n - 1 - k), b = n + (n - 1 - j);
      tris.push(k, j, a, j, b, a);
    }
    return this.extrude([rim, [...inner].reverse()], tris, depth, bevel);
  }
}
