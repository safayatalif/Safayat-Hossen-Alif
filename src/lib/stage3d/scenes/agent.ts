import { CHROME, glazed, lamp, PAPER, rubber, STEEL, WOOD, type Scene } from "../kit";
import { hill, I, mix, move, mul, step, turn, type V3 } from "../math";
import { rr, say, tick, word } from "../pics";

/** A robot arm at a bench takes a task card, checks it under a lamp and files it as done. */
export const agent: Scene = {
  loop: 8,
  still: 3.1,
  yaw: 24,
  pitch: 23,
  to: [0, 1.15, 0],
  pics: {
    task: [230, 150, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); say(g, "Task", 18, 34, 32, c.ink); g.globalAlpha = 0.35; rr(g, 18, 64, 190, 12, 6, c.ink); rr(g, 18, 88, 140, 12, 6, c.ink); rr(g, 18, 112, 165, 12, 6, c.ink); }],
    ok: [230, 150, (g, W, H, c) => { rr(g, 0, 0, W, H, 0, c.card); say(g, "Task", 18, 34, 32, c.ink); rr(g, 158, 12, 56, 56, 28, c.ac); tick(g, 186, 40, 18, c.on); g.globalAlpha = 0.35; rr(g, 18, 64, 120, 12, 6, c.ink); rr(g, 18, 88, 190, 12, 6, c.ink); rr(g, 18, 112, 165, 12, 6, c.ink); }],
    inn: word("INBOX", "on", 240, 64, 40),
    out: word("DONE", "on", 240, 64, 40),
    list: [300, 200, (g, W, H, c) => {
      rr(g, 0, 0, W, H, 0, c.dark);
      ["plan", "use a tool", "check", "reply"].forEach((s, i) => { rr(g, 22, 22 + i * 42, 26, 26, 13, c.lite); tick(g, 35, 35 + i * 42, 8, c.dark); say(g, s, 62, 36 + i * 42, 27, c.on, { mono: true, w: 500 }); });
    }],
  },
  draw(s, t, c) {
    s.part(I, () => s.box(move(0, 0.09, 0), 5.2, 0.18, 2.9, 0.09, WOOD));
    const top = 0.18;
    const tray = (x: number, pic: string, n: number, done: boolean) => s.part(move(x, top, 0.35), () => {
      s.box(move(0, 0.05, 0), 1.3, 0.1, 1.0, 0.05, glazed(done ? c.ac : c.dark));
      for (const z of [-0.47, 0.47]) s.box(move(0, 0.17, z), 1.3, 0.34, 0.06, 0.03, glazed(done ? c.ac : c.dark), z > 0 ? pic : undefined);
      for (const q of [-0.62, 0.62]) s.box(move(q, 0.17, 0), 0.06, 0.34, 1.0, 0.03, glazed(done ? c.ac : c.dark));
      for (let i = 0; i < n; i++) s.box(mul(move(0.02 * (i % 2), 0.13 + i * 0.045, 0), turn(-90, 0, i * 3 - 3)), 1.06, 0.72, 0.03, 0.012, PAPER, done ? "ok" : "task");
    });
    const cyc = t / 8;
    tray(-1.75, "inn", 4, false);
    tray(1.75, "out", cyc > 0.86 ? 3 : 2, true);
    // the arm: base turns, two links bend
    const swing = mix(-1, 0, step(0.16, 0.32, cyc)) + step(0.56, 0.74, cyc) - 2 * step(0.9, 1, cyc);
    const low = Math.max(hill(0.02, 0.09, 0.1, 0.18, cyc), hill(0.74, 0.82, 0.86, 0.92, cyc));
    const held = cyc > 0.09 && cyc < 0.84;
    const goal: V3 = [swing * 1.75, mix(1.95, 0.62, low), 0.35 + (1 - Math.abs(swing)) * 0.35];
    const foot: V3 = [0, top + 0.62, -0.75];
    const dx = goal[0] - foot[0], dz = goal[2] - foot[2], flat = Math.hypot(dx, dz), dy = goal[1] + 0.35 - foot[1];
    const yaw = (Math.atan2(-dz, dx) * 180) / Math.PI;
    const L1 = 1.45, L2 = 1.45, D = Math.min(Math.hypot(flat, dy), L1 + L2 - 0.02);
    const up = Math.atan2(dy, flat), a1 = up + Math.acos((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D)), a2 = Math.acos((L1 * L1 + L2 * L2 - D * D) / (2 * L1 * L2)) - Math.PI;
    const deg = 180 / Math.PI;
    s.part(move(foot[0], top, foot[2]), () => {
      s.cyl(move(0, 0.12, 0), 0.62, 0.24, rubber(c.ink), { bevel: 0.06 });
      s.cyl(move(0, 0.36, 0), 0.44, 0.3, glazed(c.card), { bevel: 0.08 });
      s.ring(move(0, 0.24, 0), 0.5, 0.03, lamp(c.lite));
      s.on(mul(move(0, 0.62, 0), turn(0, yaw, 0)), () => {
        s.cyl(turn(90, 0, 0), 0.3, 0.62, glazed(c.ac), { bevel: 0.08 });
        s.cyl(turn(90, 0, 0), 0.16, 0.7, STEEL, { bevel: 0.03 });
        s.on(turn(0, 0, a1 * deg), () => {
          s.box(move(L1 / 2, 0, 0), L1 + 0.1, 0.32, 0.34, 0.16, glazed(c.card));
          s.on(mul(move(L1, 0, 0), turn(0, 0, a2 * deg)), () => {
            s.cyl(turn(90, 0, 0), 0.24, 0.52, glazed(c.ac), { bevel: 0.07 });
            s.cyl(turn(90, 0, 0), 0.12, 0.6, STEEL, { bevel: 0.03 });
            s.box(move(L2 / 2, 0, 0), L2 - 0.05, 0.24, 0.26, 0.12, glazed(c.card));
            s.on(mul(move(L2, 0, 0), turn(0, 0, -(a1 + a2) * deg)), () => {
              s.ball(I, 0.17, glazed(c.ac));
              s.cyl(move(0, -0.17, 0), 0.07, 0.2, CHROME);
              s.cyl(move(0, -0.3, 0), 0.2, 0.09, rubber(c.ink), { top: 0.6, bevel: 0.03 });
              if (held) s.box(mul(move(0, -0.37, 0), mul(turn(0, -yaw, 0), turn(-90, 0, 0))), 1.06, 0.72, 0.03, 0.012, PAPER, cyc > 0.46 ? "ok" : "task");
            });
          });
        });
      });
    });
    s.part(move(-1.9, top, -0.85), () => {
      s.box(mul(move(0, 0.72, 0), turn(-8, 14, 0)), 1.5, 1.02, 0.1, 0.06, rubber(c.ink), "list");
      s.box(move(0, 0.05, -0.1), 0.7, 0.1, 0.5, 0.05, STEEL);
      s.box(move(0, 0.3, -0.08), 0.14, 0.5, 0.1, 0.04, STEEL);
    });
  },
};
