import { along, BRASS, CHROME, glass, glazed, lamp, matte, PAPER, rubber, STEEL, WOOD, type Scene } from "../kit";
import { clamp, hill, I, mix, move, mul, pop, size, step, turn, wave, type V3 } from "../math";
import { mono, rr, say, tick, word } from "../pics";
import { base, bulb, envelope, ground, lens, phone, TOP } from "../props";

/** A call comes in and becomes a booked slot. */
export const call: Scene = {
  loop: 7, still: 5.2, yaw: 22, pitch: 24, dist: 11,
  pics: {
    scr: [300, 130, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "Incoming call", 20, 40, 25, c.lite, { mono: true, w: 500 }); say(g, "Friday, 4 pm?", 20, 88, 34, c.on); }],
    scr2: [300, 130, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.dark); say(g, "Agent", 20, 40, 25, c.lite, { mono: true, w: 500 }); say(g, "Booked for 4 pm", 20, 88, 34, c.on, { max: 264 }); }],
    top: [420, 80, (g, W, H, c) => { say(g, "This week", 24, H / 2 + 2, 42, c.on, { w: 700 }); }],
    ok: [96, 96, (g, W, H, c) => tick(g, W / 2, H / 2, 30, c.on, 13)],
    pad: [300, 220, (g, W, H, c) => { ["1", "2", "3", "4", "5", "6", "7", "8", "9"].forEach((n, i) => say(g, n, 50 + (i % 3) * 100, 38 + Math.floor(i / 3) * 72, 34, c.ink, { mid: true })); }],
  },
  draw(s, t, c) {
    base(s, WOOD, 5, 2.9);
    const ring = t < 2.6 ? Math.max(0, wave(t, 0.9)) : 0, up = step(2.5, 2.95, t) * (1 - step(6.3, 6.8, t));
    s.part(mul(move(-1.15, TOP, 0.25), turn(0, 14, 0)), () => {
      s.on(mul(move(0, 0.12, 0), turn(16, 0, 0)), () => {
        s.box(move(0, 0.3, 0.05), 1.95, 0.34, 1.5, 0.14, glazed(c.dark));
        s.box(mul(move(0.34, 0.5, -0.36), turn(-90, 0, 0)), 1.12, 0.46, 0.04, 0.02, rubber(c.ink), up > 0.5 ? "scr2" : "scr");
        for (let i = 0; i < 9; i++) s.box(move(0.02 + (i % 3) * 0.32, 0.5, 0.06 + Math.floor(i / 3) * 0.24), 0.25, 0.09, 0.17, 0.035, glazed(c.card));
        bulb(s, [0.88, 0.47, 0.62], 0.05, up > 0.5 || ring > 0.4, c);
        const shake = ring * wave(t, 13) * 2.4;
        s.on(mul(move(-0.62, 0.62 + up * 0.75, 0.05), turn(up * -14, 0, shake + up * 16)), () => {
          s.box(move(0, 0.06, 0), 0.3, 0.17, 1.5, 0.085, glazed(c.ac));
          for (const z of [-0.6, 0.6]) s.cyl(move(0, -0.05, z), 0.2, 0.2, glazed(c.ac), { bevel: 0.06 });
        });
      });
    });
    for (let i = 0; i < 3; i++) {
      const k = (t * 0.9 + i / 3) % 1;
      if (ring > 0 || up > 0.5) s.on(mul(move(-1.75, 1.5 + up * 0.5, 0.3), mul(turn(0, 0, 90), turn(0, 0, 0))), () => s.ring(I, 0.35 + k * 0.75, 0.022 * (1 - k), lamp(c.lite)));
    }
    s.part(mul(move(1.3, TOP, -0.25), turn(-9, -10, 0)), () => {
      s.box(move(0, 0.95, 0), 1.9, 1.75, 0.1, 0.05, PAPER);
      s.box(move(0, 1.72, 0.02), 1.9, 0.34, 0.12, 0.05, glazed(c.ac), "top");
      for (const x of [-0.6, 0.6]) s.on(mul(move(x, 1.9, 0), turn(0, 0, 90)), () => s.ring(I, 0.1, 0.022, CHROME));
      const hit = pop(3.3, 3.9, t) * (1 - step(6.4, 6.9, t));
      for (let i = 0; i < 20; i++) {
        const x = -0.72 + (i % 5) * 0.36, y = 1.32 - Math.floor(i / 5) * 0.34, on = i === 14;
        s.box(move(x, y, 0.07 + (on ? hit * 0.09 : 0)), 0.29, 0.27, 0.06 + (on ? hit * 0.1 : 0), 0.03, on && hit > 0.2 ? glazed(c.ac) : matte([3, 6, 7, 11].includes(i) ? c.tint : c.tint2), on && hit > 0.5 ? "ok" : undefined);
      }
    });
  },
};

/** Three chat apps, one tray. */
export const inbox: Scene = {
  loop: 6, still: 1.5, yaw: 20, pitch: 27, dist: 11.6, to: [0, 1, 0],
  pics: {
    ...Object.fromEntries([["wa", "WhatsApp"], ["ig", "Instagram"], ["ms", "Messenger"]].map(([k, n], i) => [k, [230, 420, (g: CanvasRenderingContext2D, W: number, H: number, c: Record<string, string>) => {
      rr(g, 0, 0, W, H, 0, c.card);
      rr(g, 0, 0, W, 76, 0, [c.ac, c.dark, c.ink][i]);
      say(g, n, W / 2, 42, 34, c.on, { mid: true, max: 200 });
      rr(g, 18, 100, 150, 46, 22, c.tint); rr(g, 62, 164, 150, 46, 22, c.lite); rr(g, 18, 228, 120, 46, 22, c.tint); rr(g, 18, 350, 194, 46, 23, c.tint2);
    }]])) as Record<string, never>,
    tray: word("ONE INBOX", "on", 420, 72, 46),
    dots: [150, 90, (g, W, H, c) => [0, 1, 2].forEach((i) => rr(g, 30 + i * 36, 34, 20, 20, 10, c.on))],
    text: [150, 90, (g, W, H, c) => { rr(g, 24, 26, 100, 13, 6, c.on); rr(g, 24, 52, 66, 13, 6, c.on); }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5.2, 3.2);
    const xs = [-1.55, 0, 1.55], ks = [glazed(c.ac), glazed(c.dark), glazed(c.ink)];
    ["wa", "ig", "ms"].forEach((p, i) => s.part(mul(move(xs[i], TOP, -0.85), turn(-7, xs[i] * -7, 0)), () => phone(s, size(1.15), p, rubber(c.ink))));
    s.part(move(0, TOP, 0.75), () => {
      s.box(move(0, 0.05, 0), 3, 0.1, 1.1, 0.05, glazed(c.ac));
      s.box(move(0, 0.2, 0.52), 3, 0.42, 0.08, 0.04, glazed(c.ac), "tray");
      s.box(move(0, 0.26, -0.52), 3, 0.5, 0.08, 0.04, glazed(c.ac));
      for (const x of [-1.47, 1.47]) s.box(move(x, 0.22, 0), 0.08, 0.44, 1.1, 0.04, glazed(c.ac));
    });
    const bubble = (m: number[], i: number, z: number) => s.on(mul(m, size(z)), () => {
      s.box(I, 0.72, 0.42, 0.16, 0.08, ks[i], i === 1 ? "text" : "dots");
      s.box(mul(move(-0.2, -0.21, 0), turn(0, 0, 45)), 0.16, 0.16, 0.12, 0.03, ks[i]);
    });
    for (let i = 0; i < 3; i++) {
      const u = (t / 2 + 1 - i / 3) % 1, a: V3 = [xs[i], 1.5, -0.66];
      const p = along([a, [xs[i], 2.7, 0], [xs[i] * 0.62, 2.4, 0.75], [xs[i] * 0.62, 0.62, 0.72]], step(0.05, 0.75, u));
      const z = step(0, 0.12, u) * (1 - step(0.93, 1, u));
      if (z > 0.02) bubble(mul(move(...p), turn(-18 * step(0.5, 0.75, u), 0, wave(u) * 6)), i, z);
    }
    for (let i = 0; i < 3; i++) s.on(I, () => bubble(mul(move(-0.95 + i * 0.95, TOP + 0.32, 0.62), turn(-62, 0, i * 9 - 9)), i, 0.95));
  },
};

/** The answer is found in the files, with its page. */
export const docs: Scene = {
  loop: 7, still: 4.6, yaw: 20, pitch: 20, dist: 11, to: [0, 1.2, 0],
  pics: {
    ...Object.fromEntries(["Contracts", "Policies", "Prices", "Manuals", "Reports", "Orders", "Staff"].map((n, i) => ["b" + i, [90, 340, (g: CanvasRenderingContext2D, W: number, H: number, c: Record<string, string>) => {
      rr(g, 14, 24, 62, 210, 8, c.card);
      g.translate(W / 2, 130); g.rotate(-Math.PI / 2);
      say(g, n, 0, 2, 38, c.ink, { mid: true, max: 196 });
    }]])) as Record<string, never>,
    page: [330, 400, (g, W, H, c) => {
      rr(g, 0, 0, W, H, 0, c.card); say(g, "Refund policy", 28, 48, 36, c.ink, { w: 700 });
      g.globalAlpha = 0.3; [96, 128, 160].forEach((y, i) => rr(g, 28, y, [270, 250, 180][i], 13, 6, c.ink)); g.globalAlpha = 1;
      rr(g, 18, 196, 294, 84, 12, c.lite); say(g, "30 days,", 32, 222, 30, c.ink); say(g, "with a receipt", 32, 256, 30, c.ink);
      g.globalAlpha = 0.3; [312, 344].forEach((y, i) => rr(g, 28, y, [260, 200][i], 13, 6, c.ink));
    }],
    cite: mono("page 4", "on", 200, 64, 36),
  },
  draw(s, t, c) {
    base(s, WOOD, 5.2, 2.6);
    const hues = [c.dark, c.ac, c.tint, c.ink, c.ac, c.dark, c.lite], hs = [1.7, 1.85, 1.6, 1.8, 1.7, 1.85, 1.65];
    const out = step(2.6, 3.4, t) * (1 - step(6.2, 6.8, t));
    s.part(move(-0.55, TOP, -0.5), () => {
      for (const x of [-1.75, 1.72]) s.box(move(x, 0.75, 0), 0.1, 1.5, 0.95, 0.05, STEEL);
      hues.forEach((h, i) => s.on(mul(move(-1.45 + i * 0.48, 0, i === 1 ? out * 0.42 : 0), turn(i === 1 ? out * 8 : 0, 0, 0)), () => {
        s.box(move(0, hs[i] / 2, 0), 0.43, hs[i], 1.05, 0.05, glazed(h), "b" + i);
        s.on(mul(move(0, 0.26, 0.53), turn(90, 0, 0)), () => s.ring(I, 0.09, 0.025, CHROME));
      }));
    });
    if (out > 0.02) s.on(mul(move(mix(-1.5, 1.72, out), TOP + 0.05 + Math.sin(out * Math.PI) * 1.1, mix(0.1, 0.5, out)), turn(-8, mix(0, -12, out) + (1 - out) * 80, 0)), () => {
      const z = mix(0.5, 1, out);
      s.on(size(z), () => {
        s.box(move(0, 0.95, 0), 1.5, 1.82, 0.045, 0.02, PAPER, "page");
        const k = pop(3.7, 4.2, t);
        if (k > 0.02) s.on(mul(move(0.62, 1.86, 0.06), size(k)), () => s.box(I, 0.86, 0.3, 0.12, 0.06, glazed(c.ac), "cite"));
      });
    });
    const x = t < 2.6 ? mix(1.1, -1.5, step(0.2, 1.9, t)) : mix(-1.5, 1.72, step(2.7, 3.5, t));
    s.on(mul(move(x + 0.02, t < 2.6 ? 1.35 : mix(1.35, 0.93, step(2.9, 3.5, t)), 0.62 + out * 0.45), mul(turn(90, 0, 0), turn(0, -16, 0))), () => lens(s, I, 0.42, c));
  },
};

/** One helper for the calendar, the mail and the clock. */
export const assistant: Scene = {
  loop: 6, still: 4.4, yaw: 18, pitch: 25, dist: 10.6, to: [0, 0.95, 0],
  pics: {
    day: [220, 230, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); rr(g, 0, 0, W, 62, 0, c.ac); say(g, "FRI", W / 2, 34, 38, c.on, { mid: true, w: 700 }); say(g, "11", W / 2, 150, 120, c.ink, { mid: true, w: 700 }); }],
    ok: [96, 96, (g, W, H, c) => tick(g, W / 2, H / 2, 30, c.on, 13)],
    face: [256, 256, (g, W, H, c) => { rr(g, 0, 0, W, H, 128, c.card); for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; rr(g, W / 2 + Math.cos(a) * 104 - 7, H / 2 + Math.sin(a) * 104 - 7, 14, 14, 7, c.ink); } }],
  },
  draw(s, t, c) {
    base(s, ground(c), 5, 3);
    const beat = 1 + 0.5 * wave(t, 1.3);
    s.part(move(0, TOP, -0.35), () => {
      s.cyl(move(0, 0.82, 0), 0.68, 1.6, { c: c.dark, rough: 0.9, grain: 2 }, { bevel: 0.16 });
      s.cyl(move(0, 1.62, 0), 0.6, 0.06, rubber(c.ink), { bevel: 0.03 });
      s.ring(move(0, 1.645, 0), 0.48, 0.03 + 0.012 * beat, lamp(c.lite));
      for (let i = 0; i < 3; i++) { const k = (t * 0.55 + i / 3) % 1; s.ring(move(0, 1.72 + k * 0.7, 0), 0.5 + k * 0.42, 0.016 * (1 - k), lamp(c.lite)); }
    });
    const hop = (i: number) => hill(i * 1.7 + 0.3, i * 1.7 + 0.6, i * 1.7 + 0.7, i * 1.7 + 1.0, t) * 0.34;
    const mark = (i: number, p: V3) => { const k = pop(i * 1.7 + 0.8, i * 1.7 + 1.25, t) * (1 - step(5.7, 6, t)); if (k > 0.02) s.on(mul(mul(move(...p), turn(90, 0, 0)), size(k)), () => s.cyl(I, 0.21, 0.09, glazed(c.ac), { pic: "ok" })); };
    s.part(mul(move(-1.6, TOP + hop(0), 0.35), turn(-10, 16, 0)), () => { s.box(move(0, 0.55, 0), 1, 1.05, 0.3, 0.06, PAPER, "day"); mark(0, [0.5, 1.08, 0.2]); });
    s.part(mul(move(0.25, TOP + 0.4 + hop(1), 0.95), turn(-28, -6, 0)), () => { envelope(s, I, c, 1.05); mark(1, [0.5, 0.34, 0.1]); });
    s.part(mul(move(1.65, TOP + hop(2), 0.15), turn(0, -16, wave(t, 6) * hop(2) * 14)), () => {
      s.on(mul(move(0, 0.66, 0), turn(90, 0, 0)), () => {
        s.cyl(I, 0.56, 0.34, glazed(c.ac), { bevel: 0.08 });
        s.cyl(move(0, 0.165, 0), 0.47, 0.04, PAPER, { bevel: 0.015, pic: "face" });
        s.on(turn(0, t * 60, 0), () => s.box(move(0, 0.21, -0.17), 0.045, 0.03, 0.34, 0.012, rubber(c.ink)));
        s.on(turn(0, 60 + t * 5, 0), () => s.box(move(0, 0.21, -0.12), 0.06, 0.03, 0.24, 0.012, rubber(c.ink)));
        s.cyl(move(0, 0.22, 0), 0.045, 0.05, BRASS);
      });
      for (const e of [-1, 1]) {
        s.on(mul(move(e * 0.34, 1.2, 0), turn(0, 0, e * -30)), () => s.cyl(I, 0.2, 0.16, BRASS, { top: 0.5, bevel: 0.05 }));
        s.cyl(mul(move(e * 0.32, 0.12, 0), turn(0, 0, e * 26)), 0.05, 0.26, STEEL);
      }
      mark(2, [0.55, 1.05, 0.22]);
    });
  },
};

/** Every check has to pass before an agent goes out. */
export const evals: Scene = {
  loop: 7, still: 5.4, yaw: 22, pitch: 24, dist: 11,
  pics: {
    l0: word("finds the order", "ink", 250, 56, 30), l1: word("asks first", "ink", 250, 56, 30), l2: word("keeps secrets", "ink", 250, 56, 30), l3: word("hands over", "ink", 250, 56, 30), l4: word("logs steps", "ink", 250, 56, 30),
    dial: [256, 256, (g, W, H, c) => { rr(g, 0, 0, W, H, 128, c.card); g.lineWidth = 26; g.lineCap = "round"; g.strokeStyle = c.tint; g.beginPath(); g.arc(128, 142, 92, Math.PI, 0); g.stroke(); g.strokeStyle = c.ac; g.beginPath(); g.arc(128, 142, 92, -1, 0); g.stroke(); }],
    ok: word("PASSED", "on", 240, 72, 46),
  },
  draw(s, t, c) {
    base(s, WOOD, 5.2, 3);
    const n = (i: number) => step(0.8 + i * 0.75, 1 + i * 0.75, t) * (1 - step(6.6, 6.9, t)), all = [0, 1, 2, 3, 4].reduce((a, i) => a + n(i), 0) / 5;
    s.part(move(0, TOP, -0.55), () => {
      s.cyl(move(0, 0.12, 0), 0.95, 0.24, rubber(c.ink), { bevel: 0.06 });
      s.ring(move(0, 0.25, 0), 0.74, 0.03, lamp(c.lite));
      s.on(mul(move(0, 0.98 + wave(t, 0.35) * 0.05, 0), turn(20, t * 38, 12)), () => {
        for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) s.box(move(x * 0.215, y * 0.215, z * 0.215), 0.4, 0.4, 0.4, 0.07, (x * y * z > 0 ? glazed(c.ac) : glazed(c.card)));
        s.ball(I, 0.2, lamp(c.lite));
      });
      s.cyl(move(0, 0.98, 0), 0.82, 1.5, glass(c.tint2, 0.96), { bevel: 0.5 });
    });
    for (const e of [-1, 1]) s.part(mul(move(e * 1.75, TOP, -0.7), turn(0, e * -16, 0)), () => {
      s.box(move(0, 0.62, 0), 1.05, 1.2, 0.5, 0.1, glazed(e < 0 ? c.dark : c.ac));
      s.on(mul(move(0, 0.72, 0.26), turn(90, 0, 0)), () => {
        s.cyl(I, 0.4, 0.05, PAPER, { bevel: 0.015, pic: "dial" });
        s.ring(I, 0.4, 0.035, CHROME);
        s.on(turn(0, mix(70, -52, clamp(all * 1.02)) + wave(t, 2.3) * 2, 0), () => s.box(move(0, 0.05, -0.13), 0.035, 0.03, 0.3, 0.012, rubber(c.ink)));
      });
    });
    for (let i = 0; i < 5; i++) s.part(move(-1.96 + i * 0.98, TOP, 0.95), () => {
      s.box(mul(move(0, 0.16, 0), turn(-24, 0, 0)), 0.9, 0.3, 0.12, 0.05, matte(c.card), "l" + i);
      bulb(s, [0, 0.14, -0.3], 0.13, n(i) > 0.5, c);
    });
    const k = pop(4.6, 5.1, t) * (1 - step(6.5, 6.8, t));
    if (k > 0.02) s.on(mul(move(0, 2.32, -0.5), size(k)), () => s.box(I, 1.3, 0.42, 0.14, 0.07, glazed(c.ac), "ok"));
  },
};
