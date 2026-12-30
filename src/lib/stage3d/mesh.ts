/**
 * Four base shapes. Sizes and corner radii are set per object in the vertex shader,
 * so one mesh serves every box, ball, disc, ring and cable and the bevels never stretch.
 * Each vertex holds two groups of four numbers, a and b.
 */
export type Mesh = { v: Float32Array; i: Uint16Array };
export const BOX = 0, CYL = 1, RING = 2, TUBE = 3;

function grid(nu: number, nv: number, f: (u: number, v: number) => number[], base: number, v: number[], i: number[]) {
  for (let y = 0; y <= nv; y++) for (let x = 0; x <= nu; x++) v.push(...f(x, y));
  for (let y = 0; y < nv; y++)
    for (let x = 0; x < nu; x++) {
      const k = base + y * (nu + 1) + x;
      i.push(k, k + 1, k + nu + 1, k + 1, k + nu + 2, k + nu + 1);
    }
  return base + (nu + 1) * (nv + 1);
}
const done = (v: number[], i: number[]): Mesh => ({ v: new Float32Array(v), i: new Uint16Array(i) });

/** a: outward direction, b: which corner it belongs to */
function box(s: number): Mesh {
  const v: number[] = [], i: number[] = [];
  let base = 0;
  const side = (k: number) => (k <= s ? -1 : 1);
  const lean = (k: number) => Math.tan(((k <= s ? k / s - 1 : (k - s - 1) / s) * Math.PI) / 4);
  for (let a = 0; a < 3; a++)
    for (const d of [1, -1]) {
      const u = (a + 1) % 3, w = (a + 2) % 3;
      base = grid(2 * s + 1, 2 * s + 1, (x, y) => {
        const n = [0, 0, 0], c = [0, 0, 0];
        n[a] = d; n[u] = lean(x) * d; n[w] = lean(y);
        c[a] = d; c[u] = side(x) * d; c[w] = side(y);
        const l = Math.hypot(...n);
        return [n[0] / l, n[1] / l, n[2] / l, 0, c[0], c[1], c[2], 0];
      }, base, v, i);
    }
  return done(v, i);
}

/** a: outward direction, b: x is 0 at the axis and 1 at the rim, y is the end it belongs to, z and w the way out from the axis */
function cylinder(n: number, s: number): Mesh {
  const v: number[] = [], i: number[] = [];
  const prof: number[][] = [[0, -1, 0, -1]];
  for (const e of [-1, 1])
    for (let k = 0; k <= s; k++) {
      const q = ((e < 0 ? k / s - 1 : k / s) * Math.PI) / 2;
      prof.push([Math.cos(q), Math.sin(q), 1, e]);
    }
  prof.push([0, 1, 0, 1]);
  grid(n, prof.length - 1, (x, y) => {
    const q = (x / n) * Math.PI * 2, p = prof[y], c = Math.cos(q), z = -Math.sin(q);
    return [p[0] * c, p[1], p[0] * z, 0, p[2], p[3], c, z];
  }, 0, v, i);
  return done(v, i);
}

/** a: x is the place along the ring or cable (0 to 1), y and z the way out of its skin */
function hose(n: number, m: number): Mesh {
  const v: number[] = [], i: number[] = [];
  grid(m, n, (x, y) => {
    const q = (x / m) * Math.PI * 2;
    return [y / n, Math.cos(q), Math.sin(q), 0, 0, 0, 0, 0];
  }, 0, v, i);
  return done(v, i);
}

/** the full shapes, and coarse ones for the shadow passes */
export const meshes = (): [Mesh[], Mesh[]] => [
  [box(5), cylinder(48, 4), hose(64, 14), hose(40, 10)],
  [box(2), cylinder(20, 2), hose(28, 6), hose(16, 5)],
];
