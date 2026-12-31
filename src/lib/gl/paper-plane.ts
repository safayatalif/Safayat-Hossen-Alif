import { Mesh } from "./mesh";

/** A folded paper plane, one unit from middle to nose. Nose along +x, top side along +z. */
export function paperPlane(): Mesh {
  const m = new Mesh();
  const nose = 1.25, tail = -0.95;
  for (const s of [1, -1]) {
    // a wing: a triangle from the nose to the tail edge, lifted towards the tip and a little curled at the back
    const wing = (u: number, v: number, w0: number, w1: number): readonly [number, number, number] => {
      const span = w0 + (w1 - w0) * v; // 0 at the fold, 1 at the tip
      const x = nose + (tail - nose) * u - 0.1 * span * u;
      const y = (0.07 + span * 0.92) * u;
      const z = 0.12 * u + 0.2 * span * u + 0.12 * span * span * u * u - 0.05 * (1 - u) * u;
      return [x, s * y, z];
    };
    const flip = s > 0;
    const strip = (a: number, b: number, n: number) => m.sheet(10, n, (u, v) => wing(u, flip ? 1 - v : v, a, b));
    m.use("card"); strip(0, 0.6, 5);
    m.use("ac"); strip(0.6, 0.74, 2);
    m.use("card"); strip(0.74, 1, 3);
    // the body under the fold
    m.use("lite").sheet(8, 3, (u, v) => {
      const t = flip ? v : 1 - v;
      return [nose + (tail - nose) * u, s * 0.07 * u * (1 - t), (0.12 - 0.05 * (1 - u)) * u * (1 - t) - 0.46 * u * t];
    });
  }
  return m;
}
