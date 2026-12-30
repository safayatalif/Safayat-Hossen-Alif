import { lookAt, mat, mul, norm, ortho, type Mat4, type V3 } from "./math";
import { Mesh } from "./mesh";

/** one rigid piece: move it by writing to `m` */
export type Part = { mesh: Mesh; m: Mat4; tint?: readonly [number, number, number, number]; hidden?: boolean };
/** a piece of page or floor that catches the shadows: maps the square -1..1 (x, y) onto it */
export type Floor = { m: Mat4; strength?: number };

/** Everything the GPU needs for one picture. Plain data, so it can also be drawn and checked without a browser. */
export type Frame = {
  parts: Part[];
  floors: Floor[];
  view: Mat4; proj: Mat4; eye: V3;
  /** towards the key light, up, and towards the viewer */
  key: V3; up: V3; front: V3;
  /** the ball that holds everything that throws or catches a shadow */
  around: { at: V3; r: number };
  /** key light, fill light, exposure */
  tone?: readonly [number, number, number];
  /** 0 crisp to 1 very soft */
  soft?: number;
};

export const part = (mesh: Mesh, m: Mat4 = mat()): Part => ({ mesh, m });

/** the light's own view of the scene */
export function sunOf(f: Frame): Mat4 {
  const { at, r } = f.around, k = norm(f.key);
  const up: V3 = Math.abs(k[1]) > 0.95 ? [0, 0, 1] : [0, 1, 0];
  return mul(ortho(-r, r, -r, r, r * 0.2, r * 4), lookAt([at[0] + k[0] * r * 2, at[1] + k[1] * r * 2, at[2] + k[2] * r * 2], at, up));
}

/** a camera that looks at a point: distance, turn and height in radians, and the opening angle */
export function orbit(to: V3, dist: number, turn: number, high: number, fov: number, aspect: number) {
  const eye: V3 = [to[0] + dist * Math.sin(turn) * Math.cos(high), to[1] + dist * Math.sin(high), to[2] + dist * Math.cos(turn) * Math.cos(high)];
  const n = dist * 0.1, t = n * Math.tan(fov / 2);
  return { eye, view: lookAt(eye, to), n, f: dist * 4, t, r: t * aspect };
}
