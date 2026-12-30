import { along, CHROME, glass, glazed, lamp, matte, PAPER, rubber, STEEL, WOOD, type Kit, type Paint, type Scene } from "../kit";
import { clamp, hill, I, mix, move, mul, pop, size, step, turn, type V3 } from "../math";
import { mono, rr, say, word } from "../pics";
import { base, bulb, envelope, gear, ground, phone, plate, TOP } from "../props";

/** Work comes in on a belt, is sorted without hands and lands in the right place. */
export const flow: Scene = {
  loop: 6, still: 3.7, yaw: 24, pitch: 25, dist: 11.4,
  pics: {
    form: [180, 180, (g, W, H, c) => { rr(g, 22, 22, 136, 30, 8, c.dark); g.globalAlpha = 0.4; [70, 98, 126].forEach((y, i) => rr(g, 22, y, [136, 100, 120][i], 13, 6, c.ink)); }],
    crm: word("CRM", "on", 260, 80, 52), slack: word("SLACK", "on", 260, 80, 52), ai: word("AI", "on", 160, 110, 84),
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3);
    s.part(move(-0.55, TOP, 0), () => {
      s.box(move(0, 0.42, 0), 4.1, 0.16, 1.0, 0.08, rubber(c.ink));
      for (let i = 0; i < 9; i++) s.cyl(mul(move(-1.9 + i * 0.475, 0.42, 0), mul(turn(90, 0, 0), turn(0, -t * 160, 0))), 0.07, 1.12, STEEL, { bevel: 0.02 });
      for (const z of [-0.53, 0.53]) s.box(move(0, 0.44, z), 4.2, 0.2, 0.07, 0.035, glazed(c.card));
      for (const x of [-1.7, 1.7]) for (const z of [-0.42, 0.42]) s.box(move(x, 0.17, z), 0.13, 0.34, 0.13, 0.03, STEEL);
      for (let i = 0; i < 12; i++) { const x = -2 + ((i / 3 + (t * 2) / 3) % 4); s.box(move(x, 0.505, 0), 0.035, 0.012, 0.86, 0.005, matte(c.dark)); }
    });
    s.part(move(-0.5, TOP, 0), () => {
      s.box(move(0, 1.62, 0), 1.34, 0.66, 1.36, 0.16, glazed(c.ac), "ai");
      for (const z of [-0.6, 0.6]) s.box(move(0, 0.72, z), 1.34, 1.4, 0.16, 0.07, glazed(c.ac));
      gear(s, mul(move(-0.24, 2.08, 0.1), turn(0, t * 60, 0)), 0.36, glazed(c.card));
      gear(s, mul(move(0.36, 2.06, -0.18), turn(0, 14 - t * 90, 0)), 0.24, STEEL, 8);
      bulb(s, [0.5, 1.97, 0.5], 0.08, (t * 1.5) % 1 < 0.5, c);
    });
    const bins: [number, string][] = [[-0.78, "slack"], [0.78, "crm"]];
    bins.forEach(([z, p], i) => s.part(move(2.12, TOP, z), () => {
      const k = glazed(i ? c.ac : c.dark);
      s.box(move(0, 0.04, 0), 0.95, 0.08, 1.05, 0.04, k);
      s.box(move(0, 0.27, 0.5), 0.95, 0.52, 0.07, 0.035, k, p);
      s.box(move(0, 0.27, -0.5), 0.95, 0.52, 0.07, 0.035, k);
      s.box(move(0.45, 0.27, 0), 0.07, 0.52, 1.05, 0.035, k);
      s.box(move(-0.45, 0.18, 0), 0.07, 0.34, 1.05, 0.035, k);
    }));
    for (let i = 0; i < 4; i++) {
      const u = (t / 6 + i / 4) % 1, x = mix(-2.5, 1.5, clamp(u / 0.8)), done = x > -0.5, to = bins[i % 2][0];
      const f = step(0.8, 0.97, u), z = step(0, 0.05, u) * (1 - step(0.985, 1, u));
      if (z < 0.02) continue;
      const p: V3 = [mix(x, 2.12, f), TOP + 0.74 + Math.sin(f * Math.PI) * 0.45 - f * 0.42, f * to];
      s.on(mul(mul(move(...p), turn(0, 0, f * -40)), size(z)), () => {
        if (done) { s.box(I, 0.5, 0.44, 0.5, 0.05, i % 2 ? glazed(c.ac) : glazed(c.dark)); s.box(I, 0.515, 0.455, 0.1, 0.02, PAPER); }
        else if (i % 2) s.box(mul(move(0, -0.16, 0), turn(-90, 0, 0)), 0.6, 0.6, 0.07, 0.03, PAPER, "form");
        else s.on(mul(move(0, -0.16, 0), turn(-90, 0, 0)), () => envelope(s, I, c, 0.72));
      });
    }
  },
};

/** Every lead gets a score, and the good ones reach sales first. */
export const leads: Scene = {
  loop: 6, still: 3.2, yaw: 20, pitch: 22, dist: 11.4, to: [0, 1.25, 0],
  pics: { hot: word("SALES", "on", 260, 76, 50), cold: word("LATER", "ink", 260, 76, 50), s0: word("92", "on", 150, 90, 68), s1: word("41", "ink", 150, 90, 68), s2: word("87", "on", 150, 90, 68) },
  draw(s, t, c) {
    base(s, WOOD, 5, 3);
    const top: V3 = [0, 2.75, 0];
    s.part(move(0, TOP, 0), () => {
      for (const a of [90, 210, 330]) s.on(turn(0, a, 0), () => s.box(mul(move(0.82, 1.1, 0), turn(0, 0, 9)), 0.08, 2.2, 0.08, 0.04, STEEL));
      s.ring(move(0, 2.2, 0), 0.98, 0.06, CHROME);
      s.cyl(mul(move(0, 1.78, 0), turn(180, 0, 0)), 0.96, 0.8, glass(c.lite, 0.8), { top: 0.24, bevel: 0.02 });
      s.cyl(move(0, 1.2, 0), 0.25, 0.42, glazed(c.ac), { bevel: 0.05 });
      s.ring(move(0, 1.2, 0), 0.26, 0.03, lamp(c.lite));
    });
    const cup = (x: number, p: string, hot: boolean) => s.part(move(x, TOP, 0.55), () => {
      const k = glazed(hot ? c.ac : c.tint);
      s.box(move(0, 0.05, 0), 1.35, 0.1, 1.1, 0.05, k);
      s.box(move(0, 0.28, 0.52), 1.35, 0.52, 0.08, 0.04, k, p);
      s.box(move(0, 0.28, -0.52), 1.35, 0.52, 0.08, 0.04, k);
      for (const e of [-0.65, 0.65]) s.box(move(e, 0.28, 0), 0.08, 0.52, 1.1, 0.04, k);
      for (let i = 0; i < 3; i++) s.ball(move(-0.38 + i * 0.38, 0.27, (i % 2) * 0.3 - 0.1), 0.18, hot ? glazed(c.ac) : matte(c.card));
    });
    cup(1.6, "hot", true);
    cup(-1.6, "cold", false);
    for (const e of [-1, 1]) s.part(I, () => s.cable([[0, 1.2, 0.1], [e * 0.15, 0.85, 0.4], [e * 0.6, 1.1, 0.5], [e * 1.3, 0.92, 0.55]], 0.05, STEEL));
    for (let i = 0; i < 3; i++) {
      const u = (t / 6 + i / 3) % 1, hot = i !== 1, e = hot ? 1 : -1;
      const k = hot ? glazed(c.ac) : matte(c.card);
      let p: V3;
      if (u < 0.42) { const q = u / 0.42, a = q * 9, r = mix(0.72, 0.12, q); p = [Math.cos(a) * r, mix(top[1] + 0.2, 1.6, q ** 1.3), Math.sin(a) * r]; }
      else if (u < 0.56) p = [0, 1.45 - (u - 0.42) * 0.6, 0.02];
      else p = along([[0, 1.36, 0.1], [e * 0.2, 1.02, 0.42], [e * 0.6, 1.3, 0.55], [e * 1.6, 0.62, 0.55]], step(0.56, 0.84, u));
      const z = step(0, 0.05, u) * (1 - step(0.95, 1, u));
      if (z > 0.02) s.ball(mul(move(...p), size(z)), 0.18, k);
      const show = pop(0.5, 0.57, u) * (1 - step(0.76, 0.82, u));
      if (show > 0.02) s.on(mul(move(0, 1.62, 0.62), size(show)), () => s.box(I, 0.66, 0.42, 0.12, 0.07, hot ? glazed(c.dark) : matte(c.card), "s" + i));
    }
  },
};

/** A machine hand does the copying out of a web page. */
export const browser: Scene = {
  loop: 5, still: 2.2, yaw: 22, pitch: 23, dist: 11, to: [0, 1.1, 0],
  pics: {
    page: [460, 330, (g, W, H, c) => {
      rr(g, 0, 0, W, H, 0, c.card); rr(g, 0, 0, W, 50, 0, c.dark);
      [0, 1, 2].forEach((i) => rr(g, 18 + i * 24, 18, 14, 14, 7, c.lite)); rr(g, 110, 13, 330, 24, 12, c.ac);
      for (let i = 0; i < 5; i++) { g.globalAlpha = i % 2 ? 0.28 : 0.5; rr(g, 22, 70 + i * 50, 416, 38, 9, c.lite); g.globalAlpha = 1; rr(g, 36, 82 + i * 50, 14, 14, 7, c.dark); }
    }],
    row: [380, 70, (g, W, H, c) => { rr(g, 16, 16, 38, 38, 19, c.lite); rr(g, 72, 18, 170, 13, 6, c.on); rr(g, 72, 40, 110, 11, 5, c.on); rr(g, 290, 22, 72, 26, 13, c.lite); }],
    data: word("DATA", "on", 200, 66, 46),
  },
  draw(s, t, c) {
    base(s, ground(c), 5.2, 3);
    s.part(mul(move(-1.05, TOP, -0.55), turn(-6, 10, 0)), () => {
      s.box(move(0, 1.12, 0), 2.7, 1.95, 0.14, 0.07, glazed(c.card), "page");
      s.box(move(0, 0.06, 0), 1.5, 0.12, 0.6, 0.06, STEEL);
    });
    const u = t / 5, open = 0.62;
    s.part(mul(move(1.6, TOP, -0.35), turn(0, -14, 0)), () => {
      s.box(move(0, 0.98, -0.1), 1.3, 1.95, 0.95, 0.07, glazed(c.dark));
      for (let i = 0; i < 3; i++) {
        const z = i === 1 ? open : 0;
        s.on(move(0, 1.6 - i * 0.61, 0.4 + z), () => {
          s.box(I, 1.14, 0.52, 0.09, 0.045, glazed(c.ac), i === 1 ? "data" : undefined);
          s.box(move(0, -0.16, 0.07), 0.36, 0.06, 0.07, 0.03, CHROME);
          if (z) { s.box(move(0, -0.22, -z / 2 - 0.05), 1.05, 0.05, z, 0.02, STEEL); for (const e of [-0.52, 0.52]) s.box(move(e, -0.06, -z / 2 - 0.05), 0.04, 0.36, z, 0.02, STEEL);
            for (let q = 0; q < 4; q++) s.box(mul(move(0, 0.02, -0.14 - q * 0.12), turn(-10, 0, 0)), 0.92, 0.4, 0.03, 0.012, PAPER); }
        });
      }
    });
    // gantry: a rail, a trolley and two fingers
    const go = step(0.22, 0.5, u) - step(0.72, 0.97, u), x = mix(-1.0, 1.52, go), dip = Math.max(hill(0, 0.12, 0.14, 0.22, u), hill(0.5, 0.6, 0.62, 0.7, u)), y = 2.28 - dip * 0.55, z = mix(-0.2, 0.42, go), grab = u > 0.12 && u < 0.61;
    s.part(I, () => { for (const e of [-2.42, 2.42]) s.box(move(e, 1.62, 0.1), 0.12, 2.9, 0.12, 0.05, STEEL); s.box(move(0, 3.08, 0.1), 4.96, 0.13, 0.2, 0.05, STEEL); });
    s.part(I, () => {
      s.box(move(x, 3.08, z / 2 + 0.1), 0.46, 0.26, Math.abs(z) + 0.5, 0.08, glazed(c.ac));
      s.cyl(move(x, (y + 3.05) / 2 + 0.1, z), 0.05, 3.0 - y, CHROME);
      s.box(move(x, y + 0.12, z), 0.62, 0.16, 0.24, 0.07, glazed(c.dark));
      for (const e of [-1, 1]) s.box(mul(move(x + e * (grab ? 0.24 : 0.36), y - 0.08, z), turn(0, 0, e * -8)), 0.08, 0.34, 0.16, 0.035, rubber(c.ink));
      if (grab) s.box(move(x, y - 0.24, z), 1.12, 0.24, 0.07, 0.03, glazed(c.dark), "row");
    });
  },
};

const lights = (s: Kit, p: [V3, V3, V3, V3], t: number, c: Paint, back = false, o = 0) => {
  for (let i = 0; i < 2; i++) { const u = (t * 0.55 + i / 2 + o) % 1; s.ball(move(...along(p, back ? 1 - u : u)), 0.085, lamp(c.lite)); }
};

/** Separate machines that talk through one hub. */
export const api: Scene = {
  loop: 7.272, still: 1.7, yaw: 26, pitch: 28, dist: 11.4, to: [0, 0.85, 0],
  pics: {
    app: [230, 420, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); rr(g, 18, 26, 194, 120, 14, c.ac); rr(g, 18, 164, 90, 80, 12, c.tint); rr(g, 122, 164, 90, 80, 12, c.lite); rr(g, 18, 262, 194, 18, 9, c.tint); rr(g, 18, 350, 194, 46, 23, c.dark); say(g, "Pay", W / 2, 375, 26, c.on, { mid: true }); }],
    hub: word("API", "on", 256, 256, 104),
    pay: [220, 130, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "$ 49.00", W / 2, 48, 38, c.on, { mid: true }); say(g, "approved", W / 2, 96, 27, c.lite, { mid: true, mono: true }); }],
    db: mono("orders", "ink", 200, 56, 32),
  },
  draw(s, t, c) {
    base(s, ground(c), 5.4, 3.4);
    s.part(move(0, TOP, 0.2), () => {
      s.cyl(move(0, 0.2, 0), 0.82, 0.4, glazed(c.dark), { bevel: 0.1 });
      s.ring(move(0, 0.41, 0), 0.68, 0.035, lamp(c.lite));
      s.cyl(move(0, 0.5, 0), 0.56, 0.24, glazed(c.ac), { bevel: 0.07, pic: "hub" });
    });
    const y = TOP + 0.2;
    const A: [V3, V3, V3, V3] = [[-1.75, y, 0.45], [-1.4, 0.24, 0.9], [-1.2, 0.24, 0.5], [-0.76, y, 0.3]];
    const B: [V3, V3, V3, V3] = [[1.45, y, -0.6], [1.1, 0.24, -0.2], [1.05, 0.24, 0.1], [0.76, y, 0.15]];
    const C: [V3, V3, V3, V3] = [[1.5, y, 1.0], [1.15, 0.22, 1.15], [0.95, 0.24, 0.7], [0.68, y, 0.55]];
    const D: [V3, V3, V3, V3] = [[-0.75, y, -1.0], [-0.55, 0.26, -0.7], [-0.4, 0.26, -0.8], [-0.25, y, -0.5]];
    const cord = { ...glass(c.ac, 0.5), rough: 0.2 };
    s.part(I, () => [A, B, C, D].forEach((p) => { s.cable(p, 0.115, cord); for (const e of [p[0], p[3]]) s.ball(move(...e), 0.15, STEEL); }));
    lights(s, A, t, c); lights(s, B, t, c, true, 0.2); lights(s, C, t, c, true, 0.4); lights(s, D, t, c, false, 0.3);
    s.part(mul(move(-2.0, TOP, 0.3), turn(-6, 14, 0)), () => phone(s, size(1.1), "app", rubber(c.ink)));
    s.part(move(1.75, TOP, -0.85), () => { for (let i = 0; i < 3; i++) { s.cyl(move(0, 0.26 + i * 0.47, 0), 0.62, 0.41, glazed(i === 1 ? c.ac : c.card), { bevel: 0.08 }); bulb(s, [0.42, 0.26 + i * 0.47, 0.44], 0.045, (t * 1.1 + i / 3) % 1 < 0.6, c); } plate(s, move(0, 0.0, 0.68), 0.86, 0.26, "db", matte(c.card)); });
    s.part(mul(move(1.95, TOP, 1.0), turn(0, -22, 0)), () => {
      s.box(mul(move(0, 0.2, 0), turn(16, 0, 0)), 0.85, 0.26, 1.15, 0.09, glazed(c.ink));
      s.box(mul(move(0, 0.42, -0.28), turn(-58, 0, 0)), 0.7, 0.42, 0.06, 0.03, rubber(c.ink), "pay");
      for (let i = 0; i < 6; i++) s.box(mul(move(-0.2 + (i % 3) * 0.2, 0.3 - Math.floor(i / 3) * 0.05, 0.16 + Math.floor(i / 3) * 0.2), turn(16, 0, 0)), 0.15, 0.08, 0.13, 0.03, matte(c.card));
    });
    s.part(mul(move(-1.05, TOP, -1.15), turn(0, 12, 0)), () => { s.box(move(0, 0.75, 0), 0.9, 1.5, 0.6, 0.06, glazed(c.ink)); for (let i = 0; i < 4; i++) { s.box(move(0, 0.3 + i * 0.32, 0.3), 0.76, 0.22, 0.05, 0.02, STEEL); for (const q of [0, 1]) s.ball(move(-0.28 + q * 0.12, 0.3 + i * 0.32, 0.335), 0.03, lamp((Math.floor(t * 4) + i + q) % 3 ? c.lite : c.dark)); } });
  },
};
