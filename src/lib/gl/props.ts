import { chain, clamp, ease, mat, mix, move, mul, rotX, rotY, rotZ, size, type Mat4, type V3 } from "./math";
import { Mesh } from "./mesh";
import { GLYPHS } from "./name-glyphs";
import { part, type Part } from "./scene";

/**
 * Small real objects, one for each part of the home page. Each is about two units wide, faces +z,
 * and moves with p: 0 when it comes into view at the bottom of the screen, 1 when it leaves at the top.
 */
export type Prop = { parts: Part[]; pose: (root: Mat4, p: number) => void };

type Piece = readonly [Mesh, (p: number) => Mat4];
const build = (...pieces: Piece[]): Prop => {
  const parts = pieces.map(([m]) => part(m));
  return { parts, pose: (root, p) => pieces.forEach(([, at], k) => mul(root, at(p), parts[k].m)) };
};
const still = () => mat();
/** comes down from `far` in front of the object and clicks into place around the middle of the way */
const land = (high: number, from: number, x = 0, y = 0, z = 0) => (p: number) => {
  const far = high * 0.6, t = clamp((p - from) / 0.2), back = 1 - t;
  return move(x, y, z + far * back * back * (1 - 1.4 * t * (1 - t)));
};
const RIGHT = Math.PI / 2;

/** Selected work: a page that puts itself together */
export function browser(): Prop {
  const frame = new Mesh();
  frame.use("card").box(2.5, 1.7, 0.16, 0.08, 4);
  frame.at(move(0, 0.71, 0.09)).use("dark").box(2.42, 0.2, 0.05, 0.025);
  (["lite", "tint", "card"] as const).forEach((c, k) => frame.at(move(-1.1 + k * 0.11, 0.71, 0.12)).use(c).ball(0.034, 16));
  frame.at(move(0.12, 0.71, 0.115)).use("ac").box(1.3, 0.1, 0.03, 0.015);

  const pic = new Mesh().use("lite").box(1.12, 0.74, 0.1, 0.05);
  pic.at(move(-0.28, 0.16, 0.06)).use("card").ball(0.09, 20);
  const hill = (w: number, h: number): readonly (readonly [number, number])[] => [[-w, 0], [w, 0], [w * 0.12, h], [-w * 0.12, h]];
  pic.at(move(-0.16, -0.32, 0.075)).use("ac").extrude([hill(0.32, 0.34)], [0, 1, 2, 0, 2, 3], 0.07, 0.02);
  pic.at(move(0.2, -0.32, 0.1)).use("dark").extrude([hill(0.3, 0.48)], [0, 1, 2, 0, 2, 3], 0.07, 0.02);

  const words = new Mesh().use("ink").box(0.86, 0.11, 0.06, 0.03);
  words.at(move(-0.1, -0.18, 0)).box(0.66, 0.11, 0.06, 0.03);
  words.at(move(-0.06, -0.36, 0)).use("tint").box(0.74, 0.06, 0.05, 0.025);
  const button = new Mesh().use("ac").box(0.5, 0.18, 0.1, 0.05);
  const tile = (c: "dark" | "ac" | "lite") => {
    const m = new Mesh().use("tint").box(0.7, 0.36, 0.08, 0.04);
    m.at(move(-0.2, 0, 0.05)).use(c).ball(0.08, 20);
    m.at(move(0.1, 0.05, 0.045)).use("ink").box(0.3, 0.05, 0.03, 0.015);
    m.at(move(0.06, -0.06, 0.045)).use("card").box(0.22, 0.04, 0.03, 0.015);
    return m;
  };
  return build(
    [frame, still],
    [pic, land(1.5, 0.14, -0.58, 0.16, 0.13)],
    [words, land(1.1, 0.2, 0.6, 0.4, 0.11)],
    [button, land(1.4, 0.26, 0.42, -0.14, 0.13)],
    [tile("dark"), land(0.9, 0.22, -0.8, -0.52, 0.12)],
    [tile("ac"), land(1.2, 0.27, 0, -0.52, 0.12)],
    [tile("lite"), land(1.5, 0.32, 0.8, -0.52, 0.12)],
  );
}

/** What I work on: a chip that closes, for the agents */
export function chip(): Prop {
  const board = new Mesh().use("dark").box(1.72, 1.72, 0.2, 0.07, 4);
  for (let side = 0; side < 4; side++) for (let k = 0; k < 7; k++) {
    const x = (k - 3) * 0.215;
    board.at(rotZ(side * RIGHT), move(x, 0.95, 0), rotX(-0.5)).use("metal").box(0.09, 0.26, 0.05, 0.02, 2);
    board.at(rotZ(side * RIGHT), move(x, 1.08, -0.13)).box(0.09, 0.05, 0.2, 0.02, 2);
    const inner = 0.52, bend = x * 0.72;
    if (k % 2 === 0) board.at(rotZ(side * RIGHT)).use("lite").wire([[x, 0.8, 0.1], [x, 0.72, 0.1], [bend, inner + 0.08, 0.1], [bend, inner, 0.1]], 0.014, 6);
  }
  board.at(move(-0.7, 0.7, 0.1)).use("glow").ball(0.045, 16);
  const plate = new Mesh().use("metal").box(1.06, 1.06, 0.12, 0.05, 4);
  const cap = new Mesh().use("ac").box(0.78, 0.78, 0.16, 0.06, 4);
  const [rings, tris] = GLYPHS.A[0];
  const a = new Mesh().use("card").at(move(-0.235, -0.18, 0), size(0.5, 0.5, 1));
  a.extrude(rings.map((r) => Array.from({ length: r.length / 2 }, (_, i) => [r[i * 2] / 1000, r[i * 2 + 1] / 1000] as const)), tris, 0.08, 0.03);
  return build([board, still], [plate, land(0.7, 0.12, 0, 0, 0.15)], [cap, land(1.3, 0.2, 0, 0, 0.27)], [a, land(1.9, 0.28, 0, 0, 0.37)]);
}

/** What I can build: three keys, pressed one after another */
export function keys(): Prop {
  const base = new Mesh().use("dark").box(3.1, 1.24, 0.24, 0.1, 4);
  base.at(move(1.38, 0.47, 0.12)).use("glow").ball(0.035, 14);
  const key = (slot: "card" | "ac", mark: (m: Mesh) => void) => {
    const m = new Mesh().use(slot).box(0.92, 0.92, 0.46, 0.1, 4, 0.2);
    mark(m.at(move(0, 0, 0.235)));
    return m;
  };
  const less = key("card", (m) => m.use("ink").wire([[0.12, 0.18, 0], [-0.12, 0, 0], [0.12, -0.18, 0]], 0.035, 10));
  const slash = key("ac", (m) => m.use("card").wire([[0.09, 0.2, 0], [-0.09, -0.2, 0]], 0.035, 10));
  const more = key("card", (m) => m.use("ink").wire([[-0.12, 0.18, 0], [0.12, 0, 0], [-0.12, -0.18, 0]], 0.035, 10));
  const press = (k: number) => (p: number) => {
    const d = Math.abs(p - 0.34 - k * 0.12);
    return move((k - 1) * 1.0, 0, 0.42 - 0.22 * (1 - ease(0, 0.08, d)));
  };
  return build([base, still], [less, press(0)], [slash, press(1)], [more, press(2)]);
}

const cog = (n: number, r: number, tall: number) =>
  Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2, w = Math.PI / n;
    return ([[-0.86, r - tall], [-0.56, r - tall], [-0.3, r + tall * 0.85], [0.3, r + tall * 0.85], [0.56, r - tall]] as const)
      .map(([d, q]) => [q * Math.cos(a + d * w), q * Math.sin(a + d * w)] as const);
  }).flat();

/** How a project runs: gears that turn with the scroll */
export function gears(): Prop {
  const gear = (n: number, r: number, slot: "dark" | "ac" | "lite", hole: number) => {
    const m = new Mesh().use(slot).wheel(cog(n, r, 0.1), hole, 0.3, 0.03);
    m.at(rotX(RIGHT)).use("metal").cyl(hole * 1.02, 0.4, 0.04, 36);
    m.at(move(0, 0, 0.14), rotX(RIGHT)).use(slot === "lite" ? "dark" : "lite").ring((r + hole) / 2, 0.022, 48, 8);
    m.at(move(0, 0, 0.2), rotZ(0.4)).use("dark").box(hole * 0.95, hole * 0.26, 0.04, 0.015, 2);
    return m;
  };
  const turn = (p: number) => p * 3.4;
  const far = (dir: number, r0: number, r1: number, x = 0, y = 0): V3 => [x + Math.cos(dir) * (r0 + r1), y + Math.sin(dir) * (r0 + r1), 0];
  // the smaller wheels turn faster and always meet a gap with a tooth
  const n0 = 14, r0 = 0.82, r1 = (r0 * 9) / n0, r2 = (r0 * 7) / n0, d1 = 0.55, d2 = -1.05;
  const c: V3 = [-0.42, -0.1, 0], c1 = far(d1, r0, r1, c[0], c[1]), c2 = far(d2, r0, r2, c[0], c[1]);
  const meet = (d: number, n: number) => (p: number) => d + Math.PI + Math.PI / n - ((turn(p) - d) * n0) / n;
  return build(
    [gear(n0, r0, "dark", 0.24), (p) => chain(move(...c), rotZ(turn(p)))],
    [gear(9, r1, "ac", 0.17), (p) => chain(move(...c1), rotZ(meet(d1, 9)(p)))],
    [gear(7, r2, "lite", 0.13), (p) => chain(move(...c2), rotZ(meet(d2, 7)(p)))],
  );
}

/** Core stack: three layers that close onto each other. Lies flat, seen from above. */
export function layers(): Prop {
  const flat = rotX(-RIGHT);
  const plate = (slot: "ac" | "card" | "dark") => new Mesh().at(flat).use(slot).box(1.9, 1.9, 0.24, 0.1, 4);
  const top = plate("card");
  top.at(move(0, 0.13, -0.62), flat).use("ac").box(1.5, 0.28, 0.06, 0.03);
  top.at(move(-0.38, 0.13, 0.16), flat).use("lite").box(0.74, 0.92, 0.07, 0.03);
  top.at(move(0.42, 0.13, -0.14), flat).use("tint").box(0.66, 0.32, 0.05, 0.025);
  top.at(move(0.42, 0.13, 0.36), flat).use("tint").box(0.66, 0.5, 0.05, 0.025);
  const middle = plate("ac");
  for (let i = 0; i < 9; i++) middle.at(move(((i % 3) - 1) * 0.52, 0.14, (Math.floor(i / 3) - 1) * 0.52)).use(i === 4 ? "card" : "lite").cyl(0.15, 0.1, 0.03, 24);
  const bottom = plate("dark");
  for (const x of [-0.42, 0.42]) for (let k = 0; k < 2; k++) bottom.at(move(x, 0.19 + k * 0.13, 0.1)).use(k ? "metal" : "lite").cyl(0.32, 0.11, 0.03, 32);
  const open = (p: number) => mix(1.05, 0.5, ease(0.2, 0.55, p));
  return build([bottom, (p) => move(0, -open(p), 0)], [middle, still], [top, (p) => move(0, open(p) * 0.86, 0)]);
}

/** 1100 points spread evenly over a globe; a bit is set where there is land (from Natural Earth, public domain) */
const LAND = "0242138934042e7b7b53339ddc9cece567272b3179c988ce56623273139498ac846525292939414a4a0e5250309094940424a12101280a085153428252541000a0851500282045400e2a2050108280941400a02105002888e1450a022051510a88144040a20311102880804002002010008000040000000100000000000000000000000000000000000";
const DHAKA = { lat: (23.8 * Math.PI) / 180, lon: (90.4 * Math.PI) / 180 };
/** from the middle of the globe out through a place */
const out = (lat: number, lon: number) => chain(rotY(lon), rotX(-lat + RIGHT));

/** In use today: a globe with a pin on Dhaka */
export function globe(): Prop {
  const n = 1100, ball = new Mesh().use("tint").ball(0.95, 56);
  for (let i = 0; i < n; i++) {
    if (!((parseInt(LAND[i >> 2], 16) >> (3 - (i & 3))) & 1)) continue;
    const lat = Math.asin(1 - (2 * (i + 0.5)) / n), lon = (((i * 137.50776405) % 360) - 180) * (Math.PI / 180);
    ball.at(out(lat, lon), move(0, 0.95, 0)).use("ac").cyl(0.046, 0.05, 0.014, 8);
  }
  const pin = (lat: number, lon: number, h: number, r: number, slot: "ink" | "lite") => {
    ball.at(out(lat, lon), move(0, 0.95 + h / 2, 0)).use("metal").cyl(0.014, h, 0.005, 10);
    ball.at(out(lat, lon), move(0, 0.95 + h, 0)).use(slot).ball(r, 20);
  };
  pin(DHAKA.lat, DHAKA.lon, 0.3, 0.085, "ink");
  pin(0.89, -0.002, 0.18, 0.05, "lite");
  pin(0.71, -1.29, 0.18, 0.05, "lite");
  pin(-0.55, 2.02, 0.18, 0.05, "lite");
  const orbit = new Mesh().use("metal").ring(1.32, 0.014, 96, 8);
  const sat = new Mesh().use("card").box(0.11, 0.11, 0.14, 0.025);
  sat.at(move(0.15, 0, 0)).use("ac").box(0.16, 0.02, 0.11, 0.008, 2);
  sat.at(move(-0.15, 0, 0)).box(0.16, 0.02, 0.11, 0.008, 2);
  const tilt = chain(rotZ(-0.42), rotX(0.34));
  return build(
    [ball, (p) => chain(rotZ(-0.2), rotX(0.5), rotY(-DHAKA.lon + 0.7 - p * 2.2))],
    [orbit, () => tilt],
    [sat, (p) => chain(tilt, rotY(p * 5 + 0.4), move(1.32, 0, 0))],
  );
}

/** Latest articles: a pencil writing on a pad */
export function pencil(): Prop {
  const pad = new Mesh().use("dark").box(1.76, 2.06, 0.1, 0.05);
  pad.at(move(0.02, -0.02, 0.09)).use("card").box(1.66, 1.94, 0.12, 0.03);
  for (let k = 0; k < 8; k++) pad.at(move((k - 3.5) * 0.2, 0.96, 0.08), rotZ(RIGHT)).use("metal").ring(0.11, 0.016, 28, 8);
  for (let k = 0; k < 6; k++) pad.at(move(0, 0.58 - k * 0.25, 0.151)).use("tint").box(1.4, 0.014, 0.006, 0.002, 1);
  const lines = [1.2, 1.32, 0.95, 1.1];
  const y = (k: number) => 0.62 - k * 0.25;
  // each line grows from its left end
  const line = (w: number) => new Mesh().use("ink").at(move(w / 2, 0, 0)).box(w, 0.05, 0.02, 0.01, 2);
  const at = (p: number) => clamp((p - 0.2) / 0.5) * lines.length;
  const grown = (k: number) => (p: number) => chain(move(-0.66, y(k), 0.158), size(Math.max(0.001, clamp(at(p) - k)), 1, 1));

  const pen = new Mesh(), hex = Array.from({ length: 6 }, (_, k) => [0.12 * Math.cos((k * Math.PI) / 3), 0.12 * Math.sin((k * Math.PI) / 3)] as const);
  pen.at(move(0, 0, 1.12)).use("ac").extrude([hex], [0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 5], 1.5, 0.012);
  pen.at(rotX(RIGHT)).use("tint").lathe([[0.034, 0.1], [0.116, 0.37], [0, 0.38]], 28);
  pen.at(rotX(RIGHT)).use("ink").lathe([[0, 0], [0.012, 0.012], [0.035, 0.105]], 20);
  pen.at(move(0, 0, 1.93), rotX(RIGHT)).use("metal").cyl(0.125, 0.16, 0.015, 28);
  pen.at(move(0, 0, 2.06), rotX(RIGHT)).use("lite").cyl(0.115, 0.18, 0.05, 28);
  return build(
    [pad, still],
    ...lines.map((w, k): Piece => [line(w), grown(k)]),
    [pen, (p) => {
      const a = at(p), k = Math.min(lines.length - 1, Math.floor(a)), t = clamp(a - k);
      const going = p > 0.2 && p < 0.7 ? Math.sin(a * 46) * 0.018 : 0;
      return chain(move(-0.66 + lines[k] * t, y(k) + going, 0.165), rotZ(-0.55), rotX(-0.72), size(0.86));
    }],
  );
}
