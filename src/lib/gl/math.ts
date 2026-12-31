/** Small 4x4 matrix helpers (column by column, like WebGL). No DOM, so scenes can be built and tested anywhere. */

export type Mat4 = Float32Array;
export type V3 = readonly [number, number, number];

export const mat = (): Mat4 => {
  const m = new Float32Array(16);
  m[0] = m[5] = m[10] = m[15] = 1;
  return m;
};

/** a × b, so b happens first */
export const mul = (a: Mat4, b: Mat4, out: Mat4 = new Float32Array(16)): Mat4 => {
  const r = out === a || out === b ? new Float32Array(16) : out;
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) {
    r[c * 4 + i] = a[i] * b[c * 4] + a[4 + i] * b[c * 4 + 1] + a[8 + i] * b[c * 4 + 2] + a[12 + i] * b[c * 4 + 3];
  }
  if (r !== out) out.set(r);
  return out;
};

export const move = (x: number, y: number, z = 0): Mat4 => {
  const m = mat();
  m[12] = x; m[13] = y; m[14] = z;
  return m;
};

export const size = (x: number, y = x, z = x): Mat4 => {
  const m = mat();
  m[0] = x; m[5] = y; m[10] = z;
  return m;
};

const turn = (a: number, i: number, j: number): Mat4 => {
  const m = mat(), c = Math.cos(a), s = Math.sin(a);
  m[i * 5] = c; m[j * 5] = c; m[i * 4 + j] = s; m[j * 4 + i] = -s;
  return m;
};
export const rotX = (a: number) => turn(a, 1, 2);
export const rotY = (a: number) => turn(a, 2, 0);
export const rotZ = (a: number) => turn(a, 0, 1);

/** several steps in reading order: the last one happens first */
export const chain = (...ms: Mat4[]): Mat4 => ms.reduce((a, b) => mul(a, b));

export const norm = (v: V3): [number, number, number] => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
export const cross = (a: V3, b: V3): [number, number, number] => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export const lookAt = (eye: V3, to: V3, up: V3 = [0, 1, 0]): Mat4 => {
  const z = norm([eye[0] - to[0], eye[1] - to[1], eye[2] - to[2]]);
  const x = norm(cross(up, z)), y = cross(z, x);
  return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]);
};

export const frustum = (l: number, r: number, b: number, t: number, n: number, f: number): Mat4 =>
  new Float32Array([(2 * n) / (r - l), 0, 0, 0, 0, (2 * n) / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), (f + n) / (n - f), -1, 0, 0, (2 * f * n) / (n - f), 0]);

export const ortho = (l: number, r: number, b: number, t: number, n: number, f: number): Mat4 =>
  new Float32Array([2 / (r - l), 0, 0, 0, 0, 2 / (t - b), 0, 0, 0, 0, 2 / (n - f), 0, (l + r) / (l - r), (b + t) / (b - t), (n + f) / (n - f), 1]);

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** 0 before a, 1 after b, soft in between */
export const ease = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
/** the CSS timing curve cubic-bezier(a, b, c, d) at time t */
export const bezier = (a: number, b: number, c: number, d: number, t: number) => {
  const at = (p: number, q: number, u: number) => 3 * p * u * (1 - u) ** 2 + 3 * q * u * u * (1 - u) + u ** 3;
  let lo = 0, hi = 1;
  for (let k = 0; k < 18; k++) { const m = (lo + hi) / 2; if (at(a, c, m) < t) lo = m; else hi = m; }
  return at(b, d, (lo + hi) / 2);
};
