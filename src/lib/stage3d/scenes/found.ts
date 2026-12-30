import { BRASS, CHROME, glazed, lamp, matte, PAPER, rubber, STEEL, stone, WOOD, type Scene, type Skin } from "../kit";
import { clamp, I, mix, move, mul, pop, size, step, turn, wave, type V3 } from "../math";
import { rr, say, tick, word } from "../pics";
import { base, ground, lens, TOP, tree } from "../props";

/** Every part of a site is looked at, and what is right gets a mark. */
export const audit: Scene = {
  loop: 8, still: 3.9, yaw: 24, pitch: 31, dist: 10.8, to: [0, 0.65, 0],
  pics: { ok: [96, 96, (g, W, H, c) => tick(g, W / 2, H / 2, 28, c.on, 13)], l0: word("speed", "ink", 200, 60, 40), l1: word("links", "ink", 200, 60, 40), l2: word("sitemap", "ink", 200, 60, 40), l3: word("titles", "ink", 200, 60, 40) },
  draw(s, t, c) {
    base(s, WOOD, 5.2, 3.3);
    s.part(move(-0.1, TOP, -0.05), () => {
      s.box(move(0, 0.07, 0), 4.0, 0.14, 2.75, 0.07, glazed(c.card)); s.box(move(0, 0.12, -1.2), 4.0, 0.1, 0.34, 0.05, glazed(c.dark));
      for (let i = 0; i < 3; i++) s.ball(move(-1.82 + i * 0.16, 0.18, -1.2), 0.045, CHROME); s.box(move(0.3, 0.17, -1.2), 2.6, 0.05, 0.16, 0.025, glazed(c.ac));
    });
    const at: [number, number][] = [[-1.15, -0.45], [0.95, -0.45], [0.95, 0.8], [-1.15, 0.8]];
    const go = (i: number) => step(0.5 + i * 1.5, 1.2 + i * 1.5, t);
    s.part(move(0, TOP + 0.14, 0), () => {
      s.box(move(-1.15, 0.13, -0.45), 1.55, 0.26, 0.85, 0.06, glazed(c.ac)); for (let i = 0; i < 4; i++) s.box(move(-1.68 + i * 0.26, 0.29 + i * 0.05, -0.42), 0.16, 0.12 + i * 0.1, 0.3, 0.03, glazed(i === 3 ? c.lite : c.card));
      s.box(move(0.95, 0.1, -0.45), 1.75, 0.2, 0.85, 0.06, glazed(c.dark)); for (const e of [-0.24, 0.24]) s.on(mul(move(0.95 + e, 0.25, -0.45), turn(e > 0 ? 24 : -8, 0, 0)), () => s.on(size(1.5, 1, 0.9), () => s.ring(I, 0.18, 0.05, CHROME)));
      s.box(move(0.95, 0.07, 0.8), 1.75, 0.14, 0.75, 0.05, glazed(c.lite)); for (const [x, z] of [[0.95, 0.62], [0.45, 0.98], [0.95, 0.98], [1.45, 0.98]] as [number, number][]) s.box(move(x, 0.19, z), 0.3, 0.13, 0.17, 0.035, glazed(c.dark)); s.box(move(0.95, 0.16, 0.8), 1.04, 0.05, 0.04, 0.015, STEEL);
      s.box(move(-1.15, 0.07, 0.8), 1.55, 0.14, 0.75, 0.05, PAPER); [1.2, 0.9, 0.6].forEach((w, i) => s.box(move(-1.8 + w / 2, 0.16, 0.6 + i * 0.19), w, 0.05, i ? 0.07 : 0.11, 0.02, matte(i ? c.ac : c.ink)));
    });
    at.forEach(([x, z], i) => { const k = pop(1.25 + i * 1.5, 1.75 + i * 1.5, t) * (1 - step(7.4, 7.8, t)); if (k > 0.02) s.on(mul(move(x + 0.62, TOP + 0.55, z - 0.26), size(k)), () => { s.cyl(move(0, -0.1, 0), 0.03, 0.5, STEEL); s.on(mul(move(0, 0.3, 0), turn(68, 0, 0)), () => s.cyl(I, 0.25, 0.1, glazed(c.ac), { pic: "ok" })); }); });
    let p: V3 = [2.2, 1.0, 1.1];
    at.forEach(([x, z], i) => { const k = go(i); p = [mix(p[0], x, k), 1.0, mix(p[2], z, k)]; });
    const off = step(6.6, 7.6, t); p = [mix(p[0], 2.2, off), 1.0, mix(p[2], 1.1, off)];
    s.part(mul(move(p[0], p[1] + wave(t, 0.5) * 0.04, p[2]), turn(10, -34, 0)), () => lens(s, I, 0.6, c));
  },
};

/** A clear page moves up the results, one step at a time. */
export const serp: Scene = {
  loop: 7, still: 4.9, yaw: 26, pitch: 21, dist: 11.6, to: [0, 1.3, 0],
  pics: {
    q: [420, 80, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); g.strokeStyle = c.ac; g.lineWidth = 8; g.beginPath(); g.arc(44, 36, 14, 0, 7); g.stroke(); g.beginPath(); g.moveTo(55, 48); g.lineTo(68, 61); g.stroke(); say(g, "roof repair near me", 88, 42, 32, c.ink, { max: 316 }); }],
    me: [300, 130, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.ac); say(g, "Your page", 22, 44, 40, c.on, { w: 700 }); rr(g, 22, 82, 220, 13, 6, c.lite); }],
    o: [300, 130, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); g.globalAlpha = 0.5; rr(g, 22, 30, 160, 20, 9, c.ink); g.globalAlpha = 0.25; rr(g, 22, 68, 240, 12, 6, c.ink); rr(g, 22, 92, 190, 12, 6, c.ink); }],
    n1: word("1", "on", 100, 100, 82), n2: word("2", "on", 100, 100, 82), n3: word("3", "on", 100, 100, 82), n4: word("4", "on", 100, 100, 82),
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3);
    const h = [1.72, 1.26, 0.8, 0.34], x = (i: number) => 1.75 - i * 1.18;
    h.forEach((y, i) => s.part(move(x(i), TOP, -0.35), () => s.box(move(0, y / 2, 0), 1.14, y, 1.5, 0.06, glazed([c.ac, c.dark, c.dark, c.ink][i])))); 
    h.forEach((y, i) => s.part(move(x(i), TOP + y - 0.17, 0.41), () => s.box(I, 0.3, 0.3, 0.05, 0.02, glazed([c.ac, c.dark, c.dark, c.ink][i]), "n" + (i + 1))));
    const up = (k: number) => step(1.0 + k * 1.1, 1.75 + k * 1.1, t), pos = 3 - up(0) - up(1) - up(2) + 3 * step(6.3, 6.9, t);
    const spot = (q: number): V3 => { const i = clamp(q, 0, 3), a = Math.floor(i), f = i - a, y = mix(h[a], h[Math.min(3, a + 1)], f); return [x(i), TOP + y, -0.3]; };
    const card = (q: number, pic: string, k: Skin, jump: number, side: number) => { const p = spot(q); s.part(mul(move(p[0], p[1] + jump, p[2] + side), turn(-8, -6, 0)), () => { s.box(move(0, 0.29, 0), 1.06, 0.5, 0.09, 0.04, k, pic); s.box(move(0, 0.03, -0.04), 0.5, 0.06, 0.3, 0.025, STEEL); }); };
    const f = pos % 1, air = Math.sin(f * Math.PI);
    card(pos, "me", glazed(c.ac), air * 0.55, 0.12 + air * 0.2);
    for (let i = 0; i < 3; i++) { const q = i + clamp(i + 1 - pos); card(q, "o", matte(c.card), 0, -0.1 - Math.sin(clamp(i + 1 - pos) * Math.PI) * 0.45); }
    const win = pop(4.1, 4.6, t) * (1 - step(6.1, 6.4, t));
    if (win > 0.02) s.on(mul(move(x(0), TOP + h[0] + 0.98 + wave(t, 0.6) * 0.03, -0.25), mul(size(win), turn(0, t * 70, 0))), () => { s.cyl(move(0, -0.2, 0), 0.17, 0.07, BRASS); s.cyl(move(0, -0.08, 0), 0.04, 0.24, BRASS); s.cyl(move(0, 0.18, 0), 0.13, 0.34, BRASS, { top: 1.75, bevel: 0.03 }); for (const e of [-1, 1]) s.on(mul(move(e * 0.2, 0.2, 0), turn(90, 0, 0)), () => s.ring(I, 0.1, 0.025, BRASS)); });
    s.part(mul(move(-0.8, TOP, 1.2), turn(-30, 4, 0)), () => { s.box(move(0, 0.24, 0), 2.7, 0.46, 0.14, 0.07, glazed(c.card), "q"); });
  },
};

/** An assistant answers, and names your page as its source. */
export const answer: Scene = {
  loop: 7, still: 4.7, yaw: 22, pitch: 21, dist: 11.2, to: [0, 1.2, 0],
  pics: {
    ask: [420, 90, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "Who fixes old websites?", W / 2, H / 2 + 2, 33, c.on, { mid: true, max: 390 }); }],
    ans: [420, 300, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); say(g, "AI answer", 72, 44, 34, c.ac, { w: 700 }); g.fillStyle = c.ac; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, r = i % 2 ? 6 : 20; g.lineTo(40 + Math.cos(a) * r, 42 + Math.sin(a) * r); } g.fill(); g.globalAlpha = 0.32; [86, 120, 154].forEach((y, i) => rr(g, 26, y, [368, 340, 230][i], 15, 7, c.ink)); g.globalAlpha = 1; rr(g, 26, 204, 230, 60, 30, c.tint); rr(g, 36, 212, 44, 44, 22, c.ac); say(g, "1", 58, 236, 30, c.on, { mid: true, w: 700 }); say(g, "yoursite.com", 92, 236, 25, c.ink, { max: 152 }); }],
    site: [280, 360, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); rr(g, 0, 0, W, 42, 0, c.ac); say(g, "yoursite.com", 18, 23, 24, c.on); g.globalAlpha = 0.32; [70, 100].forEach((y, i) => rr(g, 22, y, [210, 160][i], 14, 7, c.ink)); g.globalAlpha = 1; rr(g, 14, 138, 252, 96, 12, c.lite); [156, 182, 208].forEach((y, i) => rr(g, 28, y, [220, 200, 130][i], 13, 6, c.dark)); g.globalAlpha = 0.32; [262, 292, 322].forEach((y, i) => rr(g, 22, y, [226, 190, 140][i], 14, 7, c.ink)); }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3);
    s.part(mul(move(1.6, TOP, 0.1), turn(-8, -18, 0)), () => { s.box(move(0, 1.05, 0), 1.55, 2.0, 0.12, 0.05, rubber(c.ink), "site"); s.box(move(0, 0.04, 0.05), 0.95, 0.08, 0.6, 0.035, STEEL); });
    const on = pop(1.6, 2.2, t) * (1 - step(6.4, 6.8, t));
    s.part(mul(move(-1.1, TOP, -0.35), turn(-4, 12, 0)), () => { s.box(move(0, 0.05, 0), 1.7, 0.1, 0.8, 0.045, glazed(c.dark)); s.ring(move(0.62, 0.11, 0.2), 0.09, 0.02, lamp(c.lite)); });
    if (on > 0.02) s.on(mul(mul(move(-1.1, TOP + 0.1, -0.35), turn(-4, 12, 0)), size(on)), () => { s.box(move(0, 0.95, 0), 2.35, 1.66, 0.16, 0.08, glazed(c.card), "ans"); s.box(mul(move(-0.7, 0.13, 0), turn(0, 0, 45)), 0.3, 0.3, 0.13, 0.04, glazed(c.card)); });
    const ask = pop(0.3, 0.8, t) * (1 - step(6.6, 6.9, t));
    if (ask > 0.02) s.on(mul(mul(move(-0.85, TOP + 2.25, 0.1), turn(-4, 6, 0)), size(ask)), () => { s.box(I, 2.35, 0.5, 0.16, 0.08, glazed(c.dark), "ask"); s.box(mul(move(0.85, -0.24, 0), turn(0, 0, 45)), 0.22, 0.22, 0.12, 0.03, glazed(c.dark)); });
    const link = step(2.6, 3.6, t) * (1 - step(6.2, 6.6, t)), P: [V3, V3, V3, V3] = [[-1.42, 0.62, 0.05], [-1.0, 0.2, 1.5], [0.6, 0.3, 1.7], [1.35, 1.12, 0.32]];
    if (link > 0.02) { s.cable(P, 0.045, glazed(c.ac), link); s.ball(move(...P[0]), 0.09, BRASS); if (link > 0.97) s.ball(move(...P[3]), 0.1 + 0.015 * wave(t, 1), lamp(c.lite)); }
  },
};

/** One page for each place you work in. */
export const places: Scene = {
  loop: 7, still: 4.6, yaw: 28, pitch: 32, dist: 11.2, to: [0, 0.8, 0],
  pics: { p0: word("North", "ink", 190, 66, 42), p1: word("Harbor", "ink", 190, 66, 42), p2: word("Old Town", "ink", 190, 66, 40), p3: word("West", "ink", 190, 66, 42) },
  draw(s, t, c) {
    base(s, ground(c), 5.3, 3.6);
    const road = matte(c.card), y = TOP + 0.012;
    s.part(I, () => { s.box(move(0, y, 0.12), 5.2, 0.03, 0.3, 0.01, road); s.box(move(-0.85, y, 0), 0.3, 0.03, 3.5, 0.01, road); s.box(mul(move(1.1, y, 0), turn(0, 22, 0)), 0.26, 0.03, 3.6, 0.01, road); s.box(mul(move(2.05, y, -1.15), turn(0, -34, 0)), 1.35, 0.03, 0.62, 0.014, { c: [c.ac[0] * 0.5 + 0.05, c.ac[1] * 0.6 + 0.12, c.ac[2] * 0.6 + 0.24], rough: 0.08, coat: 0.95 }); });
    const homes: [number, number, number, number][] = [[-2.1, -1.1, 0.5, 0], [-1.5, -0.55, 0.42, 1], [-2.0, 0.85, 0.46, 2], [-1.4, 1.35, 0.4, 0], [0.0, -1.2, 0.62, 2], [0.35, -0.5, 0.42, 1], [-0.25, 0.8, 0.5, 1], [0.2, 1.4, 0.4, 0], [1.9, 0.85, 0.52, 2], [2.2, 1.45, 0.4, 1], [1.7, -0.35, 0.4, 0]];
    homes.forEach(([x, z, h, k]) => s.part(mul(move(x, TOP, z), turn(0, (x * 37) % 24, 0)), () => { s.box(move(0, h * 0.4, 0), h, h * 0.8, h * 0.9, 0.03, stone(c.card)); s.box(mul(mul(move(0, h * 0.8, 0), size(1, 0.72, 1)), turn(0, 0, 45)), h * 0.78, h * 0.78, h * 0.98, 0.03, glazed([c.ac, c.dark, c.lite][k])); s.box(move(0, h * 0.24, h * 0.455), h * 0.22, h * 0.42, 0.02, 0.006, matte(c.ink)); }));
    tree(s, -0.35, -0.35, 0.6, c); tree(s, 0.75, 0.75, 0.55, c); tree(s, -2.35, 0.35, 0.5, c); tree(s, 1.45, 1.4, 0.6, c);
    const pins: [number, number][] = [[-1.75, -0.9], [1.55, -0.75], [-0.35, 1.05], [2.0, 0.45]];
    pins.forEach(([x, z], i) => {
      const a = 0.5 + i * 0.85, f = clamp((t - a) / 0.45), out = step(6.3, 6.8, t), b = t > a + 0.45 ? Math.abs(Math.sin((t - a - 0.45) * 7)) * Math.exp(-(t - a - 0.45) * 3.4) * 0.35 : 0;
      if (f <= 0 || out >= 1) return;
      s.on(mul(mul(move(x, TOP + 0.03 + (1 - f * f) * 2.2 + b, z), turn(0, 24, 0)), size(1 - out)), () => {
        s.cyl(mul(move(0, 0.42, 0), turn(180, 0, 0)), 0.27, 0.84, glazed(c.ac), { top: 0.06, bevel: 0.01 }); s.ball(move(0, 0.92, 0), 0.32, glazed(c.ac)); s.on(mul(move(0, 0.94, 0.27), turn(80, 0, 0)), () => s.cyl(I, 0.15, 0.12, matte(c.card), { bevel: 0.03 }));
        const k = pop(a + 0.5, a + 0.95, t); if (k > 0.02) s.on(mul(mul(move(0, 1.48, 0), turn(-10, 0, 0)), size(k)), () => s.box(I, 0.95, 0.32, 0.1, 0.05, matte(c.card), "p" + i));
      });
      const r = clamp((t - a - 0.42) / 0.8); if (r > 0 && r < 1) s.ring(move(x, TOP + 0.05, z), 0.1 + r * 0.6, 0.02 * (1 - r), lamp(c.lite));
    });
  },
};
