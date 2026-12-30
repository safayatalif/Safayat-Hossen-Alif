import { along, BRASS, CHROME, glass, glazed, lamp, matte, PAPER, rubber, stone, WOOD, type Kit, type Paint, type Scene, type Skin } from "../kit";
import { hill, I, mix, move, mul, pop, size, step, turn, wave, type Mat, type V3 } from "../math";
import { mono, rr, say, tick, word } from "../pics";
import { base, bulb, ground, TOP, tree } from "../props";

const DARK_GLASS = (c: Paint): Skin => ({ c: c.ink, rough: 0.08, coat: 0.9 });
const WARM: V3 = [1, 0.6, 0.18];

/** A shop front, a parcel and a card that goes through. */
export const shop: Scene = {
  loop: 7, still: 4.2, yaw: 24, pitch: 22, dist: 11.4, to: [0, 1.2, 0],
  pics: {
    name: word("SHOP", "on", 330, 84, 60), open: word("OPEN", "on", 150, 60, 38),
    pay: [220, 150, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "$ 49.00", W / 2, 50, 40, c.on, { mid: true }); say(g, "tap card", W / 2, 108, 28, c.lite, { mid: true, mono: true }); }],
    paid: [220, 150, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.lite); tick(g, 52, 76, 24, c.ink, 11); say(g, "Paid", 90, 78, 46, c.ink, { w: 700 }); }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5.2, 3.4);
    s.part(move(-0.75, TOP, -0.75), () => {
      s.box(move(0, 1.05, 0), 3, 2.1, 1.2, 0.05, stone(c.card));
      s.box(move(0, 2.2, 0), 3.14, 0.16, 1.34, 0.05, glazed(c.dark));
      s.box(move(0, 1.86, 0.63), 1.9, 0.4, 0.1, 0.045, glazed(c.ac), "name");
      s.box(move(-0.5, 0.82, 0.6), 1.55, 0.98, 0.06, 0.02, lamp(WARM)); s.box(move(-0.5, 0.82, 0.64), 1.55, 0.98, 0.04, 0.015, glass(c.tint2, 0.75));
      for (let i = 0; i < 3; i++) s.box(move(-1 + i * 0.5, 0.5 + (i % 2) * 0.05, 0.68), 0.26, 0.3 + (i % 2) * 0.1, 0.06, 0.03, glazed([c.ac, c.dark, c.lite][i]));
      s.box(move(-0.5, 0.29, 0.7), 1.7, 0.09, 0.22, 0.03, WOOD);
      s.box(move(0.85, 0.68, 0.61), 0.66, 1.36, 0.08, 0.03, glazed(c.dark)); s.box(move(0.85, 0.86, 0.65), 0.46, 0.7, 0.03, 0.01, DARK_GLASS(c)); s.ball(move(0.6, 0.62, 0.68), 0.045, BRASS);
      s.on(mul(move(0.85, 0.95, 0.69), turn(0, 0, wave(t, 0.4) * 5)), () => s.box(I, 0.34, 0.14, 0.03, 0.012, glazed(c.ac), "open"));
      for (let i = 0; i < 8; i++) s.on(mul(move(-1.32 + i * 0.377, 1.6, 0.6), turn(28, 0, 0)), () => { const k = i % 2 ? glazed(c.card) : glazed(c.ac); s.box(move(0, 0, 0.36), 0.372, 0.06, 0.78, 0.02, k); s.cyl(mul(move(0, -0.06, 0.74), turn(90, 0, 0)), 0.184, 0.05, k, { bevel: 0.02 }); });
    });
    const paid = t > 2.6 && t < 6.5, put = step(3.2, 4, t) * (1 - step(6.5, 7, t));
    s.part(move(1.3, TOP, 0.85), () => { s.box(move(0, 0.3, 0), 2.0, 0.6, 0.95, 0.06, glazed(c.dark)); s.box(move(0, 0.63, 0), 2.14, 0.09, 1.06, 0.04, WOOD); });
    s.part(mul(move(1.85, TOP + 0.68, 0.9), turn(0, -10, 0)), () => {
      s.box(mul(move(0, 0.12, 0), turn(24, 0, 0)), 0.56, 0.16, 0.76, 0.06, rubber(c.ink)); s.box(mul(move(0, 0.29, -0.1), turn(-62, 0, 0)), 0.48, 0.34, 0.04, 0.015, rubber(c.ink), paid ? "paid" : "pay"); bulb(s, [0.18, 0.13, 0.28], 0.035, paid, c);
    });
    const tap = hill(1.4, 2.4, 2.9, 3.6, t);
    s.part(mul(move(mix(1.95, 1.87, tap), TOP + mix(2.0, 1.12, tap), mix(1.35, 1.0, tap)), turn(mix(-30, -62, tap), -18, 8)), () => { s.box(I, 0.78, 0.5, 0.03, 0.012, glazed(c.ac)); s.box(move(-0.2, 0.05, 0.018), 0.14, 0.11, 0.012, 0.005, BRASS); s.box(move(0.02, -0.14, 0.018), 0.5, 0.04, 0.008, 0.003, matte(c.on)); });
    for (let i = 0; i < 3; i++) if (tap > 0.9) { const k = (t * 1.6 + i / 3) % 1; s.on(mul(move(1.86, TOP + 1.0 + k * 0.3, 0.92), turn(20, 0, 0)), () => s.ring(I, 0.1 + k * 0.2, 0.014 * (1 - k), lamp(c.lite))); }
    s.part(move(mix(0.75, 0.75, put), TOP + 0.68 + (1 - put) * 0.0, 0.85), () => { s.box(move(0, 0.27, 0), 0.68, 0.54, 0.6, 0.03, { c: [0.42, 0.27, 0.14], rough: 0.8, grain: 2 }); s.box(move(0, 0.275, 0), 0.13, 0.55, 0.61, 0.01, glazed(put > 0.5 ? c.lite : c.ac)); if (put > 0.02) s.on(mul(move(0, 0.58, 0), size(put)), () => { for (const e of [-1, 1]) s.on(mul(move(e * 0.13, 0.05, 0), turn(90, 0, e * 26)), () => s.ring(I, 0.1, 0.035, glazed(c.lite))); s.ball(move(0, 0.03, 0), 0.055, glazed(c.lite)); }); });
    tree(s, -2.35, 0.75, 0.85, c);
  },
};

const windowBox = (s: Kit, w: number, h: number, bar: Skin, body: Skin) => {
  s.box(move(0, h / 2, 0), w, h, 0.14, 0.06, body);
  s.box(move(0, h - 0.13, 0.05), w, 0.26, 0.1, 0.05, bar);
  for (let i = 0; i < 3; i++) s.ball(move(-w / 2 + 0.16 + i * 0.13, h - 0.13, 0.1), 0.038, CHROME);
};

/** The old site's parts are carried over one by one, and every address goes along. */
export const migrate: Scene = {
  loop: 8, still: 4.4, yaw: 20, pitch: 23, dist: 11.6, to: [0, 1.05, 0],
  pics: { old: word("old site", "ink", 260, 72, 44), neu: word("new site", "on", 260, 72, 44), url: mono("/about", "on", 200, 60, 34), ok: mono("no broken links", "on", 360, 70, 34) },
  draw(s, t, c) {
    base(s, ground(c), 5.5, 3);
    const spots: [number, number, number, number][] = [[0, 1.32, 1.6, 0.36], [-0.43, 0.82, 0.74, 0.44], [0.43, 0.82, 0.74, 0.44], [-0.43, 0.32, 0.74, 0.36], [0.43, 0.32, 0.74, 0.36]];
    const mess: [number, number, number][] = [[0.12, 1.22, -9], [-0.5, 0.92, 12], [0.48, 0.8, -16], [-0.3, 0.34, 7], [0.52, 0.3, 14]];
    const ks = [glazed(c.ac), glazed(c.dark), glazed(c.lite), glazed(c.card), glazed(c.ac)];
    const L = mul(move(-1.55, TOP + 0.1, -0.45), turn(-6, 12, 2.5)), R = mul(move(1.55, TOP + 0.1, -0.45), turn(-6, -12, 0));
    s.part(L, () => { windowBox(s, 2.05, 1.95, { c: [0.2, 0.2, 0.19], rough: 0.8 }, stone([0.36, 0.35, 0.32])); for (let i = 0; i < 6; i++) s.box(mul(move(-0.7 + ((i * 0.53) % 1.5), 0.26 + ((i * 0.37) % 1.2), 0.09), turn(0, 0, (i * 41) % 30 - 15)), 0.26, 0.07, 0.04, 0.015, matte([0.24, 0.23, 0.21])); });
    s.part(R, () => { windowBox(s, 2.05, 1.95, glazed(c.dark), glazed(c.card)); spots.forEach(([x, y, w, h]) => s.box(move(x, y, 0.075), w, h, 0.02, 0.008, matte(mixc(c)))); });
    s.part(move(-1.55, TOP, 0.55), () => s.box(mul(move(0, 0.15, 0), turn(-20, 0, 0)), 1.15, 0.28, 0.09, 0.04, matte(c.card), "old"));
    s.part(move(1.55, TOP, 0.55), () => s.box(mul(move(0, 0.15, 0), turn(-20, 0, 0)), 1.15, 0.28, 0.09, 0.04, glazed(c.ac), "neu"));
    const back = step(7.4, 8, t);
    spots.forEach(([x, y, w, h], i) => {
      const u = step(0.4 + i * 1.05, 1.7 + i * 1.05, t) * (1 - back), [mx, my, mr] = mess[i];
      const pt = (m: Mat, p: V3): V3 => { const q = mul(m, move(...p)); return [q[3], q[7], q[11]]; };
      const a = pt(L, [mx, my, 0.16]), b = pt(R, [x, y, 0.13]);
      const p = along([a, [a[0] + 0.5, a[1] + 1.1, a[2] + 0.9], [b[0] - 0.5, b[1] + 1.1, b[2] + 0.9], b], u);
      s.part(mul(move(...p), mul(turn(-6 + Math.sin(u * Math.PI) * 16, mix(12, -12, u) + Math.sin(u * Math.PI) * 40, 0), turn(0, 0, mr * (1 - u)))), () => { s.box(I, w, h, 0.12, 0.05, ks[i]); if (i === 0) s.box(move(-0.4, 0, 0.065), 0.5, 0.07, 0.02, 0.008, matte(c.on)); if (u > 0.05 && u < 0.95) s.box(move(0, h / 2 + 0.13, 0), 0.52, 0.17, 0.07, 0.03, glazed(c.dark), "url"); });
    });
    const k = pop(6.1, 6.6, t) * (1 - back);
    if (k > 0.02) s.on(mul(move(1.55, 2.5, -0.3), size(k)), () => s.box(I, 1.7, 0.34, 0.12, 0.06, glazed(c.ac), "ok"));
  },
};
const mixc = (c: Paint): V3 => [0, 1, 2].map((i) => c.tint[i] * 0.8) as V3;

/** A layout comes up off the drawing board as the pencil passes. */
export const design: Scene = {
  loop: 8, still: 4.9, yaw: 24, pitch: 33, dist: 10.8, to: [0, 0.7, 0],
  pics: { grid: [512, 340, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); g.strokeStyle = c.ac; g.globalAlpha = 0.28; g.lineWidth = 2; for (let x = 0; x <= W; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); } for (let y = 4; y <= H; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); } }], aa: word("Aa", "on", 150, 110, 84) },
  draw(s, t, c) {
    base(s, WOOD, 5.2, 3.3);
    const tip = (u: number): V3 => { const r = Math.min(3, Math.floor(u * 4)), q = u * 4 - r; return [mix(-1.85, 0.75, r % 2 ? 1 - q : q), 0.34, -1.0 + r * 0.6]; };
    const u = Math.min(0.999, Math.max(0, (t - 0.5) / 4.6)), p = tip(u), end = step(5.1, 5.7, t), back = step(7.4, 7.9, t);
    s.part(move(-0.5, TOP, 0), () => { s.box(move(0, 0.06, 0), 3.5, 0.12, 2.6, 0.06, rubber(c.ink)); s.on(mul(move(0, 0.115, 0), turn(-90, 0, 0)), () => s.box(I, 3.32, 2.42, 0.03, 0.012, matte(c.card), "grid")); });
    const parts: [number, number, number, number, Skin, number][] = [[-0.55, -0.98, 2.9, 0.26, glazed(c.ink), 0.1], [-0.55, -0.32, 2.9, 0.82, glazed(c.ac), 0.42], [-1.52, 0.62, 0.96, 0.78, glazed(c.card), 0.68], [-0.52, 0.62, 0.92, 0.78, glazed(c.lite), 0.76], [0.46, 0.62, 0.94, 0.78, glazed(c.dark), 0.84]];
    parts.forEach(([x, z, w, d, k, at], i) => { const e = pop(0.5 + at * 4.6, 1.1 + at * 4.6, t) * (1 - back), up = end * (1 - back) * (0.08 + i * 0.035); if (e > 0.02) { s.on(mul(move(x, TOP + 0.17 + up, z), size(1, Math.max(e, 0.05), 1)), () => { s.box(I, w, 0.11, d, 0.05, k); if (i === 1) { s.box(move(-0.75, 0.065, -0.14), 1.0, 0.03, 0.12, 0.012, matte(c.on)); s.box(move(-0.98, 0.065, 0.16), 0.52, 0.05, 0.18, 0.024, glazed(c.lite)); } if (i > 1) { s.box(move(0, 0.065, -0.14), w * 0.78, 0.03, 0.3, 0.012, matte(i === 2 ? mixc(c) : c.on)); s.box(move(-w * 0.12, 0.065, 0.2), w * 0.54, 0.03, 0.08, 0.012, matte(i === 2 ? c.ink : c.on)); } }); } });
    const rest: V3 = [1.72, 0.32, -0.2], q: V3 = [mix(p[0], rest[0], end), p[1] + end * -0.02 + Math.sin(end * Math.PI) * 0.6, mix(p[2], rest[2], end)];
    s.part(mul(move(...q), mul(turn(0, mix(24, 80, end), 0), turn(0, 0, mix(-34, -84, end) + wave(t, 2.2) * 2.5 * (1 - end)))), () => {
      s.cyl(move(0, 0.12, 0), 0.1, 0.24, { ...WOOD, c: [0.55, 0.38, 0.2] }, { bevel: 0.005 }); s.cyl(mul(move(0, 0.115, 0), turn(180, 0, 0)), 0.115, 0.24, { ...WOOD, c: [0.6, 0.42, 0.24] }, { top: 0.16, bevel: 0.004 });
      s.cyl(move(0, 0.95, 0), 0.115, 1.44, glazed(c.ac), { bevel: 0.01 }); s.cyl(move(0, 1.74, 0), 0.12, 0.16, CHROME, { bevel: 0.01 }); s.cyl(move(0, 1.89, 0), 0.115, 0.2, rubber([0.75, 0.3, 0.28]), { bevel: 0.05 });
    });
    [c.ink, c.dark, c.ac, c.lite, c.tint].forEach((h, i) => s.part(mul(mul(move(1.75, TOP + 0.03 + i * 0.035, 1.25), turn(0, -28 + i * 17, 0)), move(0, 0, -0.45)), () => { s.box(I, 0.34, 0.03, 1.1, 0.012, glazed(h)); s.box(move(0, 0.002, 0.42), 0.34, 0.032, 0.24, 0.012, PAPER); }));
    s.part(mul(move(1.95, TOP + 0.24, -1.15), turn(0, -18, 0)), () => s.box(I, 0.72, 0.48, 0.48, 0.08, glazed(c.ac), "aa"));
  },
};
