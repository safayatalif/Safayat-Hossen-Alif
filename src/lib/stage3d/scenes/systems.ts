import { BRASS, CHROME, glass, glazed, lamp, matte, PAPER, rubber, STEEL, stone, WOOD, type Scene } from "../kit";
import { clamp, hill, I, mix, move, mul, size, step, turn, wave, type V3 } from "../math";
import { rr, say, word } from "../pics";
import { base, bulb, gear, ground, pawn, TOP, tree } from "../props";

const WARM: V3 = [1, 0.6, 0.18], SUN: V3 = [1, 0.46, 0.06];

/** One cabinet for the whole company: every part of the business has its drawer. */
export const erp: Scene = {
  loop: 8, still: 2.0, yaw: 24, pitch: 22, dist: 11, to: [0, 1.25, 0],
  pics: Object.fromEntries(["Sales", "Stock", "Staff", "Accounts", "Purchase", "Reports"].map((n, i) => ["d" + i, word(n, "ink", 260, 72, 42)])),
  draw(s, t, c) {
    base(s, ground(c), 5, 3);
    s.part(move(0, TOP, -0.25), () => {
      s.box(move(0, 1.12, -0.55), 3.3, 2.25, 0.12, 0.05, glazed(c.dark));
      s.box(move(0, 0.08, 0), 3.3, 0.16, 1.25, 0.06, glazed(c.dark));
      s.box(move(0, 2.2, 0), 3.3, 0.14, 1.25, 0.06, glazed(c.dark));
      for (const x of [-1.6, 0, 1.6]) s.box(move(x, 1.12, 0), x ? 0.12 : 0.1, 2.1, 1.25, 0.05, glazed(c.dark));
      for (let i = 0; i < 6; i++) {
        const row = Math.floor(i / 2), x = i % 2 ? 0.8 : -0.8, u = t - i * 1.25, z = hill(0.2, 0.75, 1.1, 1.6, u) * 0.72;
        s.on(move(x, 1.8 - row * 0.66, 0.6 + z), () => {
          s.box(I, 1.46, 0.6, 0.1, 0.05, glazed(i % 3 === 0 ? c.ac : c.card));
          s.box(move(0, 0.1, 0.055), 0.86, 0.24, 0.03, 0.012, PAPER, "d" + i);
          s.box(move(0, -0.16, 0.09), 0.42, 0.06, 0.08, 0.03, BRASS);
          s.box(move(0, -0.25, -0.52), 1.34, 0.05, 1.0, 0.02, WOOD);
          for (const e of [-0.66, 0.66]) s.box(move(e, -0.06, -0.52), 0.05, 0.42, 1.0, 0.02, WOOD);
          if (z > 0.05) for (let q = 0; q < 4; q++) {
            const p = move(-0.45 + q * 0.3, -0.08, -0.24);
            if (i === 1) s.box(p, 0.22, 0.26, 0.26, 0.03, glazed(q % 2 ? c.ac : c.lite));
            else if (i === 2) pawn(s, mul(p, move(0, -0.14, 0)), glazed(q % 2 ? c.ac : c.dark), 0.82);
            else if (i === 3) s.cyl(mul(p, move(0, -0.02, 0)), 0.12, 0.2 + q * 0.05, BRASS, { bevel: 0.02 });
            else if (i === 5) s.box(mul(p, move(0, -0.1 + q * 0.035, 0)), 0.18, 0.14 + q * 0.09, 0.18, 0.03, glazed(c.ac));
            else s.box(mul(p, turn(-8, 0, 0)), 0.05, 0.36, 0.3, 0.015, q % 2 ? matte(c.lite) : PAPER);
          }
        });
      }
      gear(s, mul(move(-0.95, 2.36, 0.1), turn(0, t * 45, 0)), 0.42, glazed(c.ac), 11);
      gear(s, mul(move(-0.28, 2.36, -0.16), turn(0, 10 - t * 61.9, 0)), 0.3, STEEL, 8);
      s.cyl(move(1.05, 2.44, 0), 0.24, 0.36, glazed(c.card), { top: 1.2, bevel: 0.05 });
      for (let i = 0; i < 7; i++) s.box(mul(move(1.05, 2.6, 0), mul(turn(0, i * 51, 0), mul(turn(0, 0, -22 - (i % 3) * 13), move(0, 0.3, 0)))), 0.1, 0.62, 0.03, 0.015, matte(c.ac));
    });
  },
};

/** One hospital, and a light on in every department. */
export const hospital: Scene = {
  loop: 8, still: 5.6, yaw: 27, pitch: 25, dist: 11.8, to: [0, 1.15, 0],
  pics: {
    name: word("HOSPITAL", "on", 360, 72, 48),
    ecg: [330, 190, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); g.strokeStyle = c.lite; g.lineWidth = 8; g.lineJoin = g.lineCap = "round"; g.beginPath(); [[16, 110], [90, 110], [112, 84], [136, 150], [164, 36], [192, 130], [212, 110], [314, 110]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); say(g, "72", 20, 40, 40, c.on, { w: 700 }); }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3.5);
    s.part(I, () => { s.box(move(0, TOP + 0.01, 1.15), 5.1, 0.03, 0.72, 0.01, matte([0.09, 0.1, 0.1])); for (let i = 0; i < 7; i++) s.box(move(-2.1 + i * 0.7, TOP + 0.03, 1.15), 0.34, 0.012, 0.05, 0.004, matte(c.card)); });
    const on = (i: number) => t > 0.6 + ((i * 7) % 18) * 0.24 && t < 7.7;
    const win = (x: number, y: number, z: number, i: number) => s.box(move(x, y, z), 0.25, 0.27, 0.05, 0.02, on(i) ? lamp(WARM) : { c: c.dark, rough: 0.1, coat: 0.9 });
    s.part(move(-0.35, TOP, -0.6), () => {
      s.box(move(0, 1.15, 0), 1.95, 2.3, 1.2, 0.06, stone(c.card));
      s.box(move(0, 2.33, 0), 2.08, 0.1, 1.32, 0.04, glazed(c.ac));
      for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) win(-0.66 + q * 0.44, 0.95 + r * 0.42, 0.6, r * 4 + q);
      for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) s.on(mul(move(0.975, 0, 0), turn(0, 90, 0)), () => win(-0.25 + q * 0.5, 0.95 + r * 0.42, 0, 12 + r + q));
      s.box(move(0, 0.3, 0.62), 0.62, 0.56, 0.06, 0.02, glass(c.lite, 0.6));
      s.box(move(0, 0.66, 0.78), 1.35, 0.24, 0.5, 0.05, glazed(c.ac), "name");
      s.on(move(0, 2.86, 0.1), () => { const z = 1 + 0.06 * Math.max(0, wave(t, 1.2)); s.on(size(z), () => { s.box(I, 0.86, 0.28, 0.22, 0.05, glazed(c.ac)); s.box(I, 0.28, 0.86, 0.22, 0.05, glazed(c.ac)); }); });
    });
    s.part(move(-1.95, TOP, -0.5), () => { s.box(move(0, 0.6, 0), 1.2, 1.2, 1.15, 0.06, stone(c.card)); s.box(move(0, 1.22, 0), 1.3, 0.08, 1.25, 0.035, glazed(c.dark)); for (let i = 0; i < 4; i++) win(-0.28 + (i % 2) * 0.56, 0.36 + Math.floor(i / 2) * 0.46, 0.58, 13 + i); });
    s.part(mul(move(1.75, TOP, -0.55), turn(-6, -16, 0)), () => { s.box(move(0, 1.05, 0), 1.5, 0.95, 0.12, 0.06, rubber(c.ink), "ecg"); s.cyl(move(0, 0.3, -0.05), 0.05, 0.6, STEEL); s.cyl(move(0, 0.04, -0.05), 0.36, 0.08, STEEL); s.ball(move(mix(-0.6, 0.6, (t * 0.7) % 1), 1.0 + ecg((t * 0.7) % 1) * 0.42, 0.08), 0.045, lamp(c.lite)); });
    const x = mix(-3.0, 0.95, step(0.2, 3.2, t)) + 2.4 * step(6.4, 8, t), z = clamp(Math.min((x + 2.7) * 3, (2.75 - x) * 3));
    if (z > 0.02) s.on(mul(move(x, TOP + 0.03, 1.15), size(z)), () => {
      s.box(move(-0.12, 0.42, 0), 0.92, 0.56, 0.52, 0.08, glazed(c.card)); s.box(move(0.5, 0.33, 0), 0.42, 0.38, 0.5, 0.09, glazed(c.card));
      s.box(move(0.52, 0.42, 0), 0.3, 0.2, 0.52, 0.05, { c: c.ink, rough: 0.08, coat: 0.9 }); s.box(move(-0.1, 0.32, 0), 0.96, 0.1, 0.535, 0.02, glazed(c.ac));
      s.box(move(-0.14, 0.54, 0.262), 0.24, 0.07, 0.02, 0.008, glazed(c.ac)); s.box(move(-0.14, 0.54, 0.262), 0.07, 0.24, 0.02, 0.008, glazed(c.ac));
      bulb(s, [0.12, 0.71, 0], 0.055, (t * 3) % 1 < 0.5, c);
      for (const w of [-0.36, 0.46]) for (const e of [-0.24, 0.24]) s.on(mul(move(w, 0.13, e), mul(turn(90, 0, 0), turn(0, -x * 440, 0))), () => { s.cyl(I, 0.13, 0.1, rubber([0.03, 0.03, 0.03]), { bevel: 0.03 }); s.cyl(I, 0.06, 0.115, CHROME); });
    });
    tree(s, 2.35, 0.35, 0.95, c); tree(s, -2.45, 0.45, 0.75, c); tree(s, 0.95, -1.3, 1.1, c);
  },
};
const ecg = (u: number) => (u < 0.3 || u > 0.68 ? 0 : [0.08, 0.3, -0.45, 1.15, 0.6, -0.25, 0][Math.floor(((u - 0.3) / 0.38) * 6.99)]);

/** The sun moves, the panels follow and the battery fills. */
export const solar: Scene = {
  loop: 9, still: 4.4, yaw: 26, pitch: 22, dist: 12.4, to: [0, 1.4, 0],
  pics: {
    kwh: [260, 150, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "today", 22, 36, 26, c.lite, { mono: true, w: 500 }); say(g, "38.4 kWh", 22, 92, 48, c.on, { w: 700, max: 216 }); }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3.3);
    const u = t / 9, a = mix(-62, 62, u), rad = (a * Math.PI) / 180;
    const sun: V3 = [Math.sin(rad) * 2.5, 0.75 + Math.cos(rad) * 2.2, -1.35], z = step(0, 0.06, u) * (1 - step(0.94, 1, u));
    if (z > 0.02) s.on(mul(move(...sun), size(z)), () => { s.ball(I, 0.34, lamp(SUN)); for (let i = 0; i < 10; i++) s.on(turn(0, 0, i * 36 + t * 14), () => s.box(move(0.55, 0, 0), 0.2, 0.06, 0.06, 0.03, lamp(SUN))); });
    s.part(move(-1.15, TOP, -0.3), () => {
      s.box(move(0, 0.52, 0), 2.1, 1.04, 1.5, 0.05, stone(c.card));
      for (const e of [-1, 1]) s.box(mul(move(e * 0.6, 1.28, 0), turn(0, 0, e * -28)), 1.45, 0.1, 1.8, 0.04, glazed(c.dark));
      s.box(mul(mul(move(0, 1.02, 0), size(1, 0.53, 1)), turn(0, 0, 45)), 1.45, 1.45, 1.46, 0.03, stone(c.card));
      s.box(move(-0.55, 0.42, 0.76), 0.46, 0.84, 0.06, 0.025, glazed(c.ac)); s.ball(move(-0.4, 0.42, 0.81), 0.035, BRASS);
      s.box(move(0.45, 0.58, 0.76), 0.66, 0.46, 0.05, 0.02, u > 0.72 || u < 0.08 ? lamp(WARM) : { c: c.ink, rough: 0.08, coat: 0.9 });
      for (const e of [-1, 1]) s.on(mul(move(e * 0.62, 1.36, 0), turn(0, 0, e * -28)), () => panel(s, 1.15, 1.45, c.ink));
    });
    for (let i = 0; i < 2; i++) s.part(move(0.95 + i * 1.15, TOP, -0.65), () => {
      s.cyl(move(0, 0.45, 0), 0.06, 0.9, STEEL); s.cyl(move(0, 0.03, 0), 0.24, 0.06, STEEL);
      s.on(mul(move(0, 1.0, 0), mul(turn(38, 0, 0), turn(0, 0, a * -0.55))), () => { s.box(move(0, -0.07, 0), 0.7, 0.06, 0.1, 0.02, STEEL); panel(s, 1.02, 0.95, c.ink); });
    });
    const full = clamp((u - 0.08) / 0.72);
    s.part(move(0.75, TOP, 0.85), () => {
      s.box(move(0, 0.55, 0), 0.72, 1.1, 0.55, 0.09, glazed(c.card)); s.box(move(0, 1.13, 0), 0.26, 0.09, 0.22, 0.03, STEEL);
      for (let i = 0; i < 4; i++) s.box(move(0, 0.21 + i * 0.23, 0.27), 0.5, 0.17, 0.05, 0.03, full > (i + 0.6) / 4.4 ? lamp(c.lite) : { c: c.dark, rough: 0.2, coat: 0.8 });
    });
    s.part(mul(move(1.95, TOP, 0.8), turn(-10, -12, 0)), () => { s.box(move(0, 0.42, 0), 1.25, 0.74, 0.12, 0.06, rubber(c.ink), "kwh"); s.box(move(0, 0.04, -0.06), 0.6, 0.07, 0.36, 0.03, STEEL); });
    s.part(I, () => s.cable([[0.4, TOP + 0.2, 0.85], [0.1, 0.24, 1.0], [-0.1, 0.24, 0.9], [-0.1, TOP + 0.3, 0.4]], 0.035, rubber(c.ink)));
    tree(s, -2.4, 0.95, 0.8, c);
  },
};
function panel(s: Parameters<Scene["draw"]>[0], w: number, d: number, ink: V3) {
  s.box(I, w, 0.07, d, 0.02, STEEL);
  const n = 3, m = 3;
  for (let x = 0; x < n; x++) for (let z = 0; z < m; z++) s.box(move((x - 1) * (w / n) * 0.96, 0.035, (z - 1) * (d / m) * 0.96), (w / n) * 0.88, 0.03, (d / m) * 0.88, 0.01, { c: [ink[0] * 0.5 + 0.004, ink[1] * 0.6 + 0.01, ink[2] + 0.06], rough: 0.08, coat: 0.95 });
}
