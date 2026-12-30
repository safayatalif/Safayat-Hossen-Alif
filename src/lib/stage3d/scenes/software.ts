import { BRASS, CHROME, glass, glazed, lamp, matte, rubber, STEEL, stone, WOOD, type Kit, type Paint, type Scene, type Skin } from "../kit";
import { hill, I, mix, move, mul, pop, size, step, turn, wave, type V3 } from "../math";
import { mono, rr, say, tick, word } from "../pics";
import { base, ground, pawn, TOP } from "../props";

/** A web app: the database, the API and the interface fit together, and the page appears. */
export const code: Scene = {
  loop: 7, still: 5, yaw: 24, pitch: 26, dist: 10.8, to: [0, 0.95, 0],
  pics: {
    ed: [460, 290, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); [[0, 190], [30, 250], [60, 170], [60, 280], [30, 120], [0, 60], [0, 210]].forEach(([x, w], i) => { rr(g, 28 + x, 30 + i * 35, w * 0.35, 13, 6, c.lite); rr(g, 36 + x + w * 0.35, 30 + i * 35, w * 0.6, 13, 6, c.on); }); }],
    web: [460, 290, (g, W, H, c) => {
      rr(g, 0, 0, W, H, 0, c.card); rr(g, 24, 20, 74, 16, 8, c.ink); [0, 1, 2].forEach((i) => rr(g, 270 + i * 60, 22, 42, 12, 6, c.tint));
      rr(g, 24, 56, 412, 104, 14, c.ac); rr(g, 46, 80, 190, 18, 9, c.on); rr(g, 46, 110, 84, 28, 14, c.lite);
      [0, 1, 2].forEach((i) => { rr(g, 24 + i * 141, 178, 130, 90, 12, c.tint); rr(g, 38 + i * 141, 236, 70, 11, 5, c.dark); });
    }],
    ui: word("UI", "on", 256, 110, 84), ap: word("API", "on", 256, 110, 84), db: word("DB", "on", 256, 110, 84),
  },
  draw(s, t, c) {
    base(s, WOOD, 5, 3.1);
    const k = pop(3.2, 3.9, t) * (1 - step(6.5, 6.9, t));
    s.part(mul(move(-0.75, TOP, -0.2), turn(0, 10, 0)), () => {
      s.box(move(0, 0.07, 0.2), 2.7, 0.13, 1.8, 0.06, STEEL);
      for (let r = 0; r < 4; r++) for (let q = 0; q < 11; q++) s.box(move(-1.1 + q * 0.22, 0.145, -0.38 + r * 0.21), 0.185, 0.045, 0.175, 0.02, rubber(c.ink));
      s.box(move(0, 0.137, 0.72), 0.86, 0.015, 0.5, 0.007, CHROME);
      s.on(mul(move(0, 0.12, -0.7), turn(-16, 0, 0)), () => {
        s.box(move(0, 0.9, 0), 2.7, 1.75, 0.09, 0.045, STEEL);
        s.box(move(0, 0.9, 0.035), 2.58, 1.63, 0.05, 0.02, rubber(c.ink), k > 0.4 ? "web" : "ed");
        if (k > 0.02) { s.box(move(-0.02, 1.14, 0.06 + k * 0.18), 2.3 * Math.min(k, 1), 0.5, 0.07, 0.03, glazed(c.ac)); for (let i = 0; i < 3; i++) s.box(move(-0.78 + i * 0.78, 0.5, 0.06 + pop(3.5 + i * 0.15, 4.2 + i * 0.15, t) * 0.26 * (k > 0.5 ? 1 : 0)), 0.66, 0.42, 0.06, 0.03, glazed(i === 1 ? c.lite : c.card)); }
      });
    });
    const names = ["db", "ap", "ui"], hues = [c.ink, c.dark, c.ac];
    names.forEach((n, i) => {
      const f = step(0.4 + i * 0.75, 1.0 + i * 0.75, t) * (1 - step(6.4, 6.9, t)), hit = hill(1 + i * 0.75, 1.06 + i * 0.75, 1.08 + i * 0.75, 1.3 + i * 0.75, t);
      s.part(mul(move(mix(1.15 + i * 0.36, 1.6, f), TOP + 0.3 + i * 0.56 * f + Math.sin(f * Math.PI) * 0.7, mix(1.1 - i * 0.85, 0.35, f)), turn(0, mix(30 - i * 24, -14, f), 0)), () => s.on(size(1 + hit * 0.05, 1 - hit * 0.12, 1 + hit * 0.05), () => {
        s.box(I, 1.15, 0.52, 0.95, 0.09, glazed(hues[i]), n);
        for (const x of [-0.28, 0.28]) for (const z of [-0.22, 0.22]) s.cyl(move(x, 0.29, z), 0.13, 0.1, glazed(hues[i]), { bevel: 0.025 });
      }));
    });
  },
};

/** Many customers in one building. Each has its own floor and its own key. */
export const saas: Scene = {
  loop: 7, still: 3.4, yaw: 30, pitch: 22, dist: 12.6, to: [0, 1.5, 0],
  pics: { core: word("SHARED CORE", "on", 420, 72, 46), t0: word("Tenant A", "on", 230, 60, 40), t1: word("Tenant B", "on", 230, 60, 40), t2: word("Tenant C", "on", 230, 60, 40) },
  draw(s, t, c) {
    base(s, ground(c), 4.6, 3.4);
    s.part(move(0, TOP, 0), () => {
      s.box(move(0, 0.24, 0), 3, 0.48, 2.3, 0.09, glazed(c.ink), "core");
      for (let i = 0; i < 4; i++) s.ball(move(1.51, 0.24, -0.6 + i * 0.4), 0.05, lamp((Math.floor(t * 3) + i) % 4 ? c.lite : c.dark));
    });
    const hues = [c.dark, c.ac, c.lite];
    for (let i = 0; i < 3; i++) {
      const lift = hill(0.8 + i * 0.35, 1.7 + i * 0.35, 4.6 - i * 0.3, 5.4 - i * 0.3, t) * (0.1 + i * 0.16), y = TOP + 0.5 + i * 0.8 + lift;
      s.part(move(0, y, 0), () => {
        s.box(move(0, 0.05, 0), 2.7, 0.11, 2.0, 0.05, glazed(hues[i]));
        s.box(move(0, 0.06, 0.99), 1.1, 0.22, 0.08, 0.035, glazed(i === 2 ? c.ac : hues[i]), "t" + i);
        s.box(move(-0.85, 0.24, -0.4), 0.62, 0.24, 0.42, 0.04, WOOD); s.box(move(-0.85, 0.5, -0.45), 0.4, 0.26, 0.04, 0.015, rubber(c.ink));
        for (let q = 0; q <= i; q++) pawn(s, mul(move(-0.1 + q * 0.42, 0.1, -0.1 + (q % 2) * 0.34), turn(0, 0, wave(t, 0.5, q * 0.3) * 4)), glazed(q % 2 ? c.card : hues[i]), 0.95);
        s.box(move(0.98, 0.32, -0.55), 0.5, 0.42, 0.5, 0.05, glazed(c.card));
        for (const x of [-1.27, 1.27]) for (const z of [-0.92, 0.92]) s.cyl(move(x, 0.4, z), 0.05, 0.62, STEEL);
        s.box(move(0, 0.4, 0), 2.6, 0.6, 1.9, 0.05, glass(c.tint2, 0.94));
        s.on(move(0.98, 0.4, 1.02), () => { s.box(I, 0.26, 0.22, 0.1, 0.035, BRASS); s.on(mul(move(0, 0.13, 0), turn(90, 0, 0)), () => s.ring(I, 0.08, 0.022, STEEL)); });
      });
    }
    s.part(move(0, TOP + 2.92 + hill(1.5, 2.4, 4.0, 4.8, t) * 0.44, 0), () => s.box(I, 2.8, 0.12, 2.1, 0.05, glazed(c.card)));
  },
};

const wheel = (s: Kit, x: number, y: number, z: number, r: number, w: number, spin: number) => s.on(mul(move(x, y, z), mul(turn(90, 0, 0), turn(0, spin, 0))), () => {
  s.cyl(I, r, w, rubber([0.025, 0.025, 0.028]), { bevel: Math.min(0.05, w / 3) });
  s.cyl(I, r * 0.55, w * 1.06, CHROME);
  for (let i = 0; i < 3; i++) s.box(turn(0, i * 60, 0), r * 0.95, w * 1.1, r * 0.13, 0.01, STEEL);
});

/** Each version already gets you there. */
export const mvp: Scene = {
  loop: 8, still: 5.6, yaw: 22, pitch: 23, dist: 11.4, to: [0, 0.95, 0],
  pics: { a: word("first version", "on", 330, 64, 40), b: word("after feedback", "on", 330, 64, 40), d: word("ready to grow", "on", 330, 64, 40) },
  draw(s, t, c) {
    const xs = [-1.75, 0, 1.75], hs = [0.3, 0.52, 0.74], ks = [c.ink, c.dark, c.ac];
    xs.forEach((x, i) => s.part(move(x, 0, 0), () => s.box(move(0, hs[i] / 2, 0), 1.7, hs[i], 2.1, 0.08, glazed(ks[i]), ["a", "b", "d"][i])));
    const out = 1 - step(7.3, 7.8, t);
    xs.forEach((x, i) => {
      const k = pop(0.4 + i * 1.5, 1.0 + i * 1.5, t) * out;
      if (k < 0.02) return;
      const roll = wave(t, 0.28, i * 0.2) * 0.12, spin = -roll * 500;
      s.on(mul(mul(move(x + roll, hs[i] + (1 - k) * 0.6, 0.1), turn(0, -28, 0)), size(k)), () => {
        if (i === 0) {
          s.box(move(0, 0.3, 0), 1.0, 0.07, 0.36, 0.035, WOOD);
          for (const e of [-1, 1]) s.box(mul(move(e * 0.58, 0.345, 0), turn(0, 0, e * 24)), 0.26, 0.07, 0.36, 0.035, WOOD);
          for (const a of [-0.36, 0.36]) { s.box(move(a, 0.2, 0), 0.12, 0.12, 0.2, 0.03, STEEL); for (const z of [-0.15, 0.15]) wheel(s, a, 0.1, z, 0.1, 0.1, spin * 1.6); }
        } else if (i === 1) {
          s.box(move(0.02, 0.24, 0), 0.9, 0.09, 0.26, 0.045, glazed(c.ac));
          wheel(s, -0.56, 0.19, 0, 0.19, 0.1, spin); wheel(s, 0.6, 0.19, 0, 0.19, 0.1, spin);
          s.cyl(mul(move(0.5, 0.78, 0), turn(0, 0, 9)), 0.045, 1.2, CHROME); s.cyl(mul(move(0.41, 1.36, 0), turn(90, 0, 0)), 0.04, 0.66, CHROME);
          for (const z of [-0.3, 0.3]) s.cyl(mul(move(0.41, 1.36, z), turn(90, 0, 0)), 0.065, 0.2, rubber(c.ink));
          s.ball(move(0.55, 1.06, 0), 0.075, lamp(c.lite));
        } else {
          s.box(move(0, 0.4, 0), 1.46, 0.36, 0.78, 0.16, glazed(c.lite)); s.box(move(-0.08, 0.68, 0), 0.82, 0.42, 0.68, 0.17, glazed(c.card));
          s.box(move(-0.08, 0.69, 0), 0.62, 0.24, 0.7, 0.08, { c: c.ink, rough: 0.06, coat: 0.95 }); s.box(move(-0.08, 0.69, 0), 0.84, 0.23, 0.54, 0.07, { c: c.ink, rough: 0.06, coat: 0.95 });
          for (const z of [-0.26, 0.26]) { s.ball(move(0.7, 0.44, z), 0.08, lamp([1, 0.85, 0.55])); s.ball(move(-0.7, 0.44, z), 0.06, lamp([0.8, 0.06, 0.04])); }
          for (const x2 of [-0.44, 0.44]) for (const z of [-0.36, 0.36]) wheel(s, x2, 0.2, z, 0.2, 0.14, spin);
        }
      });
    });
    for (const i of [0, 1]) s.part(move(xs[i] + 0.88, hs[i] + 0.9 + wave(t, 0.4, i / 3) * 0.05, 0.9), () => { s.cyl(turn(0, 0, 90), 0.05, 0.34, glazed(c.ac)); s.cyl(mul(move(0.24, 0, 0), turn(0, 0, -90)), 0.13, 0.2, glazed(c.ac), { top: 0.12, bevel: 0.02 }); });
  },
};

/** An app that nearly works, taken apart, put right and closed again. */
export const rescue: Scene = {
  loop: 7, still: 1.2, yaw: 26, pitch: 28, dist: 10.8, to: [0, 0.95, 0],
  pics: { bad: [128, 128, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.ink); say(g, "!", W / 2, H / 2 + 6, 100, c.on, { mid: true, w: 700 }); }], ok: [128, 128, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.ac); tick(g, W / 2, H / 2, 38, c.on, 17); }] },
  draw(s, t, c) {
    base(s, WOOD, 5, 3.1);
    const bits: V3[] = [[-1, -1, -1], [1, -1, -1], [-1, 1, -1], [1, 1, -1], [-1, -1, 1], [1, -1, 1], [-1, 1, 1], [1, 1, 1]];
    s.part(move(0, TOP, -0.15), () => {
      s.box(move(0, 0.08, 0), 1.9, 0.16, 1.7, 0.06, rubber(c.ink)); s.ring(move(0, 0.17, 0), 0.6, 0.025, lamp(c.lite));
      s.ball(move(0, 1.0, 0), 0.32 + wave(t, 0.8) * 0.02, lamp(c.lite));
      bits.forEach((b, i) => {
        const k = 1 - step(1.6 + i * 0.28, 2.1 + i * 0.28, t) + step(6.3, 6.9, t), q = k * (0.55 + (i % 3) * 0.12), f = k * wave(t, 0.4, i * 0.21) * 0.05, fixed = k < 0.05;
        s.on(mul(move(b[0] * (0.36 + q * 0.62), 1.0 + b[1] * (0.36 + q * 0.42) + f + (b[1] < 0 ? q * 0.2 : 0), b[2] * (0.36 + q * 0.6)), turn(q * 26 * b[2], q * 34 * b[0], q * 20 * b[1])), () => s.box(I, 0.7, 0.7, 0.7, 0.08, i % 3 === 0 ? glazed(c.dark) : i % 3 === 1 ? glazed(c.ac) : glazed(c.card), i === 7 || i === 6 ? (fixed ? "ok" : i === 7 ? "bad" : undefined) : undefined));
      });
    });
    const w = wave(t, 0.7) * 16 * (t > 1.6 && t < 4.2 ? 1 : 0);
    s.part(mul(move(1.75, TOP + 0.75, 0.55), turn(0, -28, 58 + w)), () => { // wrench
      s.box(move(0, -0.1, 0), 0.17, 1.15, 0.1, 0.05, CHROME); s.on(mul(move(0, 0.56, 0), turn(90, 0, 0)), () => s.on(turn(0, 118, 0), () => s.ring(I, 0.2, 0.075, CHROME, 0.78))); s.on(mul(move(0, -0.76, 0), turn(90, 0, 0)), () => s.ring(I, 0.13, 0.06, CHROME));
    });
    s.part(mul(move(-1.85, TOP + 0.13, 0.75), turn(0, 24, 90)), () => { s.cyl(move(0, 0.42, 0), 0.13, 0.75, glazed(c.ac), { bevel: 0.05 }); s.cyl(move(0, -0.3, 0), 0.045, 0.75, STEEL); s.box(move(0, -0.7, 0), 0.12, 0.12, 0.03, 0.01, STEEL); });
    s.part(move(-1.75, TOP, -0.75), () => { s.box(move(0, 0.2, 0), 1.0, 0.4, 0.62, 0.07, glazed(c.dark)); s.box(move(0, 0.43, 0), 1.02, 0.08, 0.64, 0.03, glazed(c.ac)); s.on(mul(move(0, 0.47, 0), turn(90, 0, 0)), () => s.ring(I, 0.2, 0.035, STEEL, 0.5)); });
    for (let i = 0; i < 4; i++) s.part(move(1.2 + (i % 2) * 0.3, TOP + 0.05, 1.05 + Math.floor(i / 2) * 0.22), () => { s.cyl(I, 0.09, 0.07, BRASS, { bevel: 0.02 }); s.cyl(move(0, 0.05, 0), 0.05, 0.06, STEEL); });
  },
};

/** Old blocks out, new blocks in, and the wall never comes down. */
export const modernize: Scene = {
  loop: 9, still: 5.05, yaw: 27, pitch: 22, dist: 10.8, to: [0, 1.15, 0],
  pics: { b0: word("Orders", "on", 250, 90, 56), b1: word("Billing", "on", 250, 90, 56), b2: word("Reports", "on", 250, 90, 56), b3: word("Users", "ink", 250, 90, 56), o0: word("Orders", "ink", 250, 90, 56), o1: word("Billing", "ink", 250, 90, 56), o2: word("Reports", "ink", 250, 90, 56), o3: word("Users", "ink", 250, 90, 56) },
  draw(s, t, c) {
    base(s, ground(c), 5, 3.2);
    const spots: [number, number, number][] = [[-0.98, 0, 1.24], [0.32, 0, 1.24], [1.36, 0, 0.72], [-1.24, 1, 0.72], [-0.2, 1, 1.24], [1.1, 1, 1.24], [-0.98, 2, 1.24], [0.32, 2, 1.24], [1.36, 2, 0.72]];
    const turnAt = [6, 1, 4, 3, 0, 5, 2, 7, 8], names: Record<number, string> = { 0: "0", 1: "1", 4: "2", 5: "3" };
    const old: Skin = { ...WOOD, c: [0.2, 0.125, 0.065], coat: 0 };
    spots.forEach(([x, r, w], i) => {
      const n = turnAt[i], a = 0.4 + n * 0.8, out = step(a, a + 0.4, t), inn = step(a + 0.35, a + 0.8, t), back = step(8.4, 8.95, t), y = TOP + 0.3 + r * 0.6;
      const label = names[i];
      s.part(move(x, y, -0.1), () => {
        if (out < 1 || back > 0) { const q = back > 0 ? 1 - back : out; s.on(mul(move(0, -q * q * (y - 0.45), -q * 1.35), mul(turn(-q * 50, 0, 0), size(1 - 0.35 * q * (q > 0.9 ? 1 : 0.4)))), () => { if (q < 0.98) s.box(I, w, 0.56, 0.85, 0.03, old, label && "o" + label); }); }
        if (inn > 0 && back < 1) s.on(move(0, (1 - inn) * 0.18, (1 - inn) * 1.9 + back * 1.9), () => s.on(size(step(0, 0.3, inn) * (1 - back)), () => s.box(I, w, 0.56, 0.85, 0.09, glazed(i % 3 === 0 ? c.ac : i % 3 === 1 ? c.dark : c.lite), label && "b" + label)));
      });
    });
    s.part(move(0, TOP + 1.88, -0.1), () => { s.box(move(0.08, 0.05, 0), 3.6, 0.1, 1.05, 0.04, stone(c.card)); for (let i = 0; i < 4; i++) pawn(s, mul(move(-1.1 + ((i * 0.75 + t * 0.12) % 2.6), 0.1, 0.05), turn(0, 0, wave(t, 1.1, i / 4) * 5)), glazed(i % 2 ? c.ac : c.dark)); });
  },
};

/** Finished work is packed, lifted and shipped, the same way every time. */
export const deploy: Scene = {
  loop: 8, still: 2.7, yaw: 26, pitch: 24, dist: 11.8, to: [0, 1.25, 0],
  pics: { v: word("v2.4", "on", 220, 90, 62), app: word("APP", "on", 220, 90, 62), ok: mono("tests passed", "on", 300, 70, 34) },
  draw(s, t, c) {
    s.part(I, () => { s.box(move(-1.5, 0.22, 0), 2.6, 0.44, 3.1, 0.07, stone(c.card)); s.box(move(1.4, 0.08, 0), 3.0, 0.16, 3.1, 0.07, { c: mix3w(c), rough: 0.12, coat: 0.95 }); });
    for (let i = 0; i < 4; i++) s.on(move(0.6 + i * 0.55, 0.165, -1.0 + ((i * 0.9 + t * 0.12) % 2.2)), () => s.box(I, 0.5, 0.015, 0.05, 0.007, matte(c.card)));
    const box = (m: ReturnType<typeof move>, k: Skin, pic?: string) => s.on(m, () => { s.box(I, 1.0, 0.5, 0.52, 0.03, k, pic); for (let i = 0; i < 8; i++) s.box(move(-0.43 + i * 0.123, 0, -0.262), 0.05, 0.42, 0.02, 0.008, k); for (const e of [-0.25, 0.25]) for (const y of [-0.24, 0.24]) s.box(move(0, y, e), 1.04, 0.07, 0.07, 0.02, k); });
    s.part(I, () => { box(move(-2.05, 0.7, -0.75), glazed(c.dark)); box(move(-2.05, 1.21, -0.75), glazed(c.ac)); box(move(-0.95, 0.7, -0.95), glazed(c.lite)); });
    const go = step(1.6, 3.2, t), gone = step(4.9, 7.0, t), x = mix(-1.55, 1.35, go), y = mix(0.7, 2.0, step(0.7, 1.5, t)) - step(3.3, 4.1, t) * 0.98, onShip = t > 4.1, bob = wave(t, 0.4) * 0.03;
    s.part(I, () => {
      for (const p of [-2.55, 2.55]) { s.box(move(p, p < 0 ? 1.75 : 1.62, 0.55), 0.13, p < 0 ? 2.7 : 2.96, 0.13, 0.04, glazed(c.ac)); s.box(move(p, p < 0 ? 0.5 : 0.22, 0.55), 0.3, 0.14, 0.3, 0.04, rubber(c.ink)); }
      s.box(move(0, 3.1, 0.55), 5.3, 0.2, 0.24, 0.05, glazed(c.ac)); for (const e of [-1, 1]) s.box(mul(move(e * 2.3, 2.85, 0.55), turn(0, 0, e * 45)), 0.6, 0.08, 0.1, 0.03, STEEL);
      s.box(move(x, 2.95, 0.55), 0.46, 0.22, 0.4, 0.06, glazed(c.card));
      const h = t < 4.2 ? y + 0.3 : mix(1.32, 2.2, step(4.3, 5, t));
      for (const e of [-0.32, 0.32]) s.cyl(move(x + e, (h + 2.9) / 2, 0.55), 0.016, 2.9 - h, rubber(c.ink));
      s.box(move(x, h, 0.55), 0.92, 0.07, 0.3, 0.03, STEEL);
      if (!onShip) box(move(x, y, 0.55), glazed(c.ac), "app");
    });
    const back = step(7.5, 8, t), slide = gone * 3.4 * (1 - back), sz = (1 - step(6.4, 7, t)) + back;
    if (sz > 0.02) s.part(mul(mul(move(1.35, 0.16 + bob, 0.55), turn(0, 0, bob * 30)), size(Math.min(sz, 1))), () => s.on(move(slide * 0.55, 0, 0), () => {
      s.box(move(-0.12, 0.22, 0), 1.75, 0.42, 0.85, 0.09, glazed(c.dark)); s.on(mul(move(0.78, 0.24, 0), turn(0, 45, 0)), () => s.box(I, 0.58, 0.38, 0.58, 0.09, glazed(c.dark))); s.box(move(-0.12, 0.1, 0), 1.77, 0.1, 0.87, 0.04, glazed(c.ac));
      s.box(move(-0.8, 0.72, 0), 0.32, 0.6, 0.6, 0.06, glazed(c.card)); s.box(move(-0.8, 0.86, 0), 0.34, 0.14, 0.5, 0.03, { c: c.ink, rough: 0.08, coat: 0.9 }); s.cyl(move(-0.86, 1.16, 0), 0.09, 0.34, glazed(c.ac));
      if (onShip) box(move(0.02, 0.7, 0), glazed(c.ac), "app");
    }));
    const k = pop(4.3, 4.8, t) * (1 - step(7.2, 7.6, t));
    if (k > 0.02) s.on(mul(move(-1.5, 2.3, 0.75), size(k)), () => s.box(I, 1.5, 0.36, 0.12, 0.06, glazed(c.dark), "ok"));
  },
};
const mix3w = (c: Paint): V3 => [0, 1, 2].map((i) => c.ac[i] * 0.35 + c.tint[i] * 0.3) as V3;
