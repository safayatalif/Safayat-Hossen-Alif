/** Small vector and matrix helpers. A matrix is 12 numbers: three rows of x, y, z and the offset. */
export type V3 = [number, number, number];
export type Mat = number[];

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const mix3 = (a: V3, b: V3, k: number): V3 => [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)];
/** 0 before a, 1 after b, eased between */
export const step = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
/** like step, but it goes a little too far and settles */
export const pop = (a: number, b: number, x: number) => {
  const k = clamp((x - a) / (b - a)) - 1;
  return 1 + 2.2 * k * k * k + 1.2 * k * k;
};
/** up between a and b, down between c and d */
export const hill = (a: number, b: number, c: number, d: number, x: number) => step(a, b, x) * (1 - step(c, d, x));
export const wave = (t: number, s = 1, o = 0) => Math.sin((t * s + o) * Math.PI * 2);

export const I: Mat = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];

export function mul(a: Mat, b: Mat): Mat {
  const o = new Array<number>(12);
  for (let r = 0; r < 3; r++) {
    const x = a[r * 4], y = a[r * 4 + 1], z = a[r * 4 + 2];
    for (let c = 0; c < 4; c++) o[r * 4 + c] = x * b[c] + y * b[4 + c] + z * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0);
  }
  return o;
}

export const move = (x: number, y: number, z: number): Mat => [1, 0, 0, x, 0, 1, 0, y, 0, 0, 1, z];
export const size = (x: number, y = x, z = x): Mat => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0];
/** turn around x, then y, then z, in degrees */
export function turn(x: number, y: number, z: number): Mat {
  const r = Math.PI / 180;
  const cx = Math.cos(x * r), sx = Math.sin(x * r), cy = Math.cos(y * r), sy = Math.sin(y * r), cz = Math.cos(z * r), sz = Math.sin(z * r);
  return [
    cy * cz, sx * sy * cz - cx * sz, cx * sy * cz + sx * sz, 0,
    cy * sz, sx * sy * sz + cx * cz, cx * sy * sz - sx * cz, 0,
    -sy, sx * cy, cx * cy, 0,
  ];
}
export const at = (m: Mat, p: V3): V3 => [
  m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3],
  m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7],
  m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11],
];

export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const unit = (a: V3): V3 => {
  const l = Math.hypot(...a) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

/** 4x4, column by column, as WebGL reads it */
function view(eye: V3, to: V3): number[] {
  const z = unit(sub(eye, to));
  const x = unit(cross(Math.abs(z[1]) > 0.99 ? [0, 0, 1] : [0, 1, 0], z));
  const y = cross(z, x);
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
}
function mul4(a: number[], b: number[]): number[] {
  const o = new Array<number>(16).fill(0);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
}
export function lens(eye: V3, to: V3, fov: number, aspect: number): number[] {
  const f = 1 / Math.tan((fov * Math.PI) / 360), n = 1, z = 60;
  return mul4([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (z + n) / (n - z), -1, 0, 0, (2 * z * n) / (n - z), 0], view(eye, to));
}
/** a lamp's view of the scene: parallel light on a square of 2 * half */
export function lamp(dir: V3, to: V3, half: number): number[] {
  const eye: V3 = [to[0] + dir[0] * 12, to[1] + dir[1] * 12, to[2] + dir[2] * 12];
  const n = 2, z = 22;
  return mul4([1 / half, 0, 0, 0, 0, 1 / half, 0, 0, 0, 0, -2 / (z - n), 0, 0, 0, -(z + n) / (z - n), 1], view(eye, to));
}
