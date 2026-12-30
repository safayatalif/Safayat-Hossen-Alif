import { along, glazed, hex, lamp, matte, STEEL, type Kit, type Paint, type Scene, type Skin } from "../kit";
import { hill, I, mix, mix3, move, mul, size, step, turn, wave, type V3 } from "../math";
import { at, bar, len, pill, pointer, print, put, scene, show, slab, soft, words } from "../panels";
import { rr, say } from "../pics";

type Line = [V3, V3, V3, V3];
/** the flow drawings were made on 400 by 300 */
const spot = (x: number, y: number, z = 0) => at(3 + x * 0.235, 4 + y * 0.235, z);
const wire = (a: [number, number], b: [number, number]): Line => { const m = (a[0] + b[0]) / 2; return [spot(...a), spot(m, a[1]), spot(m, b[1]), spot(...b)]; };
const packet = (s: Kit, p: Line, u: number, c: Paint) => {
  const k = step(0, 0.1, u) * (1 - step(0.9, 1, u));
  if (k > 0.02) s.on(mul(move(...along(p, u)), mul(turn(u * 180, 0, 0), size(k))), () => { s.box(I, 0.25, 0.18, 0.18, 0.05, glazed(c.lite)); s.box(I, 0.26, 0.05, 0.19, 0.02, glazed(c.ac)); });
};
const node = (s: Kit, c: Paint, x: number, y: number, w: number, h: number, pic: string, hot = 0) => {
  const p = spot(x, y);
  s.part(move(p[0], p[1], hot * 0.12), () => s.box(I, len(w * 0.235), len(h * 0.235), 0.32, 0.12, glazed(mix3(c.card, c.lite, hot * 0.8)), pic));
};
const hub = (s: Kit, c: Paint, t: number, beat: number) => s.part(move(...spot(200, 150, 0.06)), () => s.on(turn(90, 0, 0), () => {
  s.cyl(I, 0.42 + wave(t, 1 / beat) * 0.012, 0.42, glazed(c.dark), { bevel: 0.12, pic: "hub" });
  const u = (t / beat) % 1;
  s.ring(I, 0.44 + u * 0.4, 0.04 * (1 - u) + 0.002, glazed(c.ac));
}));
const tag = (s: string, w: number, h: number) => print(w * 0.235, h * 0.235, (g, W, H, c) => say(g, s, W / 2, H / 2 + 1, 36, c.ink, { mid: true, mono: true, w: 700, max: W - 20 }));
const round = (s: string, px = 50) => [150, 150, (g: CanvasRenderingContext2D, W: number, H: number, c: { on: string }) => say(g, s, W / 2, H / 2 + 2, px, c.on, { mid: true, mono: true, w: 700 })] as never;

const F: Line[] = [wire([70, 70], [200, 150]), wire([70, 230], [200, 150]), wire([200, 150], [330, 80]), wire([200, 150], [330, 220])];
/** Forms and mail go in, the right apps get them. */
export const flow = scene({
  loop: 4.8, still: 2.1,
  pics: { form: tag("Form", 116, 58), mail: tag("Email", 116, 58), crm: tag("CRM", 116, 58), slack: tag("Slack", 116, 58), hub: round("AI") },
  draw(s, t, c) {
    F.forEach((p, i) => s.cable(p, 0.045, glazed(i % 2 ? c.dark : c.ac)));
    F.forEach((p, i) => packet(s, p, ((t + 4.8 - i * 0.6) % 2.4) / 2.4, c));
    const got = (i: number) => { const u = ((t + 4.8 - i * 0.6) % 2.4) / 2.4; return hill(0.8, 0.95, 0.97, 1, u); };
    node(s, c, 66, 70, 116, 58, "form"); node(s, c, 66, 230, 116, 58, "mail");
    node(s, c, 334, 80, 116, 58, "crm", got(2)); node(s, c, 334, 220, 116, 58, "slack", got(3));
    hub(s, c, t, 2.4);
  },
});

const A: Line[] = [wire([70, 150], [200, 150]), [spot(200, 150), spot(240, 125), spot(280, 95), spot(330, 66)], [spot(200, 150), spot(240, 175), spot(280, 205), spot(330, 224)]];
const CALLS = [["GET", "/orders", "200"], ["POST", "/pay", "201"], ["PUT", "/stock", "200"]];
/** One API between the app, the data and the payments. */
export const api = scene({
  loop: 5.4, still: 1.3,
  pics: {
    app: tag("App", 92, 60), db: tag("DB", 100, 60), pay: tag("Stripe", 100, 60), hub: round("API", 44),
    ...Object.fromEntries(CALLS.map(([a, b, d], i) => [`l${i}`, print(60, 10, (g, W, H, c) => { say(g, a, 26, H / 2 + 1, 31, c.lite, { mono: true, w: 700 }); say(g, b, 126, H / 2 + 1, 31, c.on, { mono: true, w: 500 }); say(g, d, W - 82, H / 2 + 1, 31, c.lite, { mono: true, w: 500 }); })])),
  },
  draw(s, t, c) {
    A.forEach((p, i) => s.cable(p, 0.05, glazed(i ? c.dark : c.ac)));
    A.forEach((p, i) => { const u = ((t + 5.4 - i * 0.45) % 1.8) / 1.8; const q = u < 0.5 ? u * 2 : 2 - u * 2; s.on(move(...along(p, mix(0.12, 0.86, q))), () => s.box(turn(t * 100, 0, 0), 0.25, 0.18, 0.18, 0.05, glazed(c.lite))); });
    node(s, c, 60, 150, 92, 60, "app"); node(s, c, 336, 66, 100, 60, "db"); node(s, c, 336, 224, 100, 60, "pay");
    hub(s, c, t, 1.8);
    s.part(I, () => slab(s, 18, 67, 60, 10, 0.3, glazed(c.dark), `l${Math.min(2, Math.floor(t / 1.8))}`, 0.24));
  },
});

const LANE = [12, 31, 50];
/** cards that change sides one after another */
const lanes = (s: Kit, t: number, c: Paint, n: number, body: (i: number, done: number) => void) => {
  for (let i = 0; i < 9; i++) s.part(put(49, 6 + i * 7, -0.1), () => s.box(I, 0.045, len(4), 0.045, 0.02, glazed(c.ac)));
  s.part(I, () => { slab(s, 4, 9, 41, 57, -0.16, matte(c.tint2), undefined, 0.12); slab(s, 53, 9, 43, 57, -0.16, matte(c.tint), undefined, 0.12); });
  for (let i = 0; i < n; i++) {
    const a = 0.7 + i * 1.3, k = step(a, a + 0.9, t) * (1 - step(6.2, 6.9, t)), lift = Math.sin(Math.PI * k);
    s.part(move(mix(0, len(49.5), k), lift * 0.12, 0.12 + lift * 0.45), () => s.on(turn(0, lift * 14, lift * -4), () => body(i, k)));
  }
};
const heads = (a: string, b: string) => ({
  colA: print(41, 7, (g, W, H, c) => say(g, a, 4, H / 2, 29, c.ink, { mono: true, w: 700 })),
  colB: print(41, 7, (g, W, H, c) => say(g, b, 4, H / 2, 29, c.ac, { mono: true, w: 700 })),
});
const colHeads = (s: Kit, c: Paint) => s.part(I, () => { slab(s, 4, 0, 41, 7, -0.16, matte(c.tint2), "colA", 0.12); slab(s, 53, 0, 43, 7, -0.16, matte(c.tint), "colB", 0.12); });
const SCORES = [82, 91, 76];
/** New leads get a score and move to the right person. */
export const leads = scene({
  loop: 7, still: 3.6,
  pics: {
    ...heads(" New", " Qualified"), ...words("AI scoring"),
    ...Object.fromEntries(SCORES.flatMap((n) => (["ink", "on"] as const).map((k) => [`${n}${k}`, [84, 56, (g: CanvasRenderingContext2D, W: number, H: number, c: Record<string, string>) => say(g, String(n), W / 2, H / 2 + 1, 34, c[k], { mid: true, mono: true, w: 700 })]]))) as Record<string, never>,
  },
  draw(s, t, c) {
    colHeads(s, c);
    lanes(s, t, c, 3, (i, k) => {
      const y = LANE[i];
      slab(s, 6, y, 37, 14, 0, glazed(c.card), undefined, 0.2);
      s.ball(put(12, y + 7, 0.12), 0.17, glazed(c.ac));
      bar(s, 18, y + 5, 12, 0.11, soft(c, 0.45)); bar(s, 18, y + 9.4, 8, 0.11, soft(c, 0.22));
      s.box(put(37, y + 7, 0.14), 0.4, 0.27, 0.14, 0.07, glazed(k > 0.5 ? c.dark : c.lite), `${SCORES[i]}${k > 0.5 ? "on" : "ink"}`);
    });
    s.part(I, () => pill(s, c, 50, 73, 0.3 + wave(t, 1 / 3.5) * 0.04, "AI scoring", true));
  },
});
const PARTS = ["Orders", "Billing", "Reports"];
/** An old system moves over one part at a time. */
export const modernize = scene({
  loop: 7, still: 3.6,
  pics: { ...heads(" Old system", " New system"), ...words("✓work goes on"), ...Object.fromEntries(PARTS.map((n) => [n, print(37, 14, (g, W, H, c) => say(g, n, 104, H / 2 + 1, 37, c.ink, { w: 700 }))])) },
  draw(s, t, c) {
    colHeads(s, c);
    lanes(s, t, c, 3, (i, k) => {
      const y = LANE[i], body = glazed(mix3(c.card, c.lite, k * 0.7));
      slab(s, 6, y, 37, 14, 0, body, PARTS[i], 0.2);
      for (let q = 0; q < 3; q++) s.cyl(put(12, y + 10 - q * 3, 0.14), 0.15, 0.105, glazed(q === 1 ? c.lite : c.ac), { bevel: 0.03 });
    });
    s.part(I, () => pill(s, c, 50, 73, 0.3, "✓work goes on", true));
  },
});

/** The bot reads the page row by row and fills a table. */
export const browser = scene({
  loop: 6, still: 3,
  pics: { ...words("bot running"), bar: print(60, 9, (g, W, H, c) => { [c.ac, c.lite, c.dark].forEach((k, i) => rr(g, 22 + i * 26, 27, 17, 17, 9, k)); say(g, "supplier-portal", 112, H / 2 + 1, 25, c.ink, { mono: true, w: 500 }); }) },
  draw(s, t, c) {
    s.part(I, () => { slab(s, 4, 5, 62, 58, -0.1, matte(c.card), undefined, 0.2); slab(s, 5, 6, 60, 9, 0.03, matte(c.tint), "bar", 0.08); });
    const y = mix(20, 54, step(0.3, 4.6, t));
    for (let i = 0; i < 5; i++) {
      const q = 20 + i * 8.5, k = hill(q - 5, q - 1, q + 3, q + 7, y) * (t < 5.4 ? 1 : 0);
      s.part(move(0, 0, k * 0.1), () => { slab(s, 8, q - 3, 54, 6.6, 0.05, glazed(mix3(c.tint2, c.lite, k)), undefined, 0.08); s.ball(put(12, q, 0.1), 0.08, glazed(c.ac)); bar(s, 17, q, 20, 0.11, soft(c, 0.42)); bar(s, 42, q, 14, 0.11, soft(c, 0.24)); });
    }
    if (t < 5.2) s.box(put(35, y, 0.3), len(60), 0.045, 0.1, 0.02, lamp(c.ac));
    s.part(I, () => pointer(s, 46 + wave(t, 1 / 3) * 4, y - 1, 0.55, c));
    s.part(I, () => slab(s, 58, 34, 38, 37, 0.42, glazed(c.dark), undefined, 0.2));
    for (let i = 0; i < 4; i++) { const k = show(t, 0.9 + i * 0.95, 5.5); if (k > 0.02) s.on(mul(put(77, 40.5 + i * 8.3, 0.56 + (1 - k) * 0.3), size(k)), () => { s.box(I, len(33), len(6.4), 0.09, 0.04, glazed(c.card)); s.box(move(-0.4, 0, 0.05), 0.42, 0.07, 0.05, 0.02, matte(c.ac)); s.box(move(0.32, 0, 0.05), 0.5, 0.07, 0.05, 0.02, soft(c, 0.3)); }); }
    s.part(I, () => pill(s, c, 24, 71, 0.2, "bot running", true));
  },
});

/** modules that circle a core; the names always face the reader */
const orbit = (names: string[], loop: number, core: (s: Kit, t: number, c: Paint) => void, pics: Parameters<typeof scene>[0]["pics"], extra?: (s: Kit, t: number, c: Paint) => void, R = 1.55) => scene({
  loop, still: loop * 0.24, pitch: 20, sway: 0, to: [0, 1.6, 0], dist: 8.6,
  pics: { ...words(...names), ...pics },
  draw(s, t, c) {
    s.part(move(0, 1.5, 0), () => { s.ring(move(0, -0.2, 0), R, 0.035, STEEL); s.ring(move(0, -0.62, 0), R * 0.5, 0.03, glazed(c.ac)); });
    s.part(move(0, 1.55, 0), () => core(s, t, c));
    const n = names.length, f = (t / loop) * n;
    names.forEach((m, i) => {
      const a = ((i / n + t / loop) * Math.PI * 2), lit = Math.max(0, Math.cos(a)) ** 8;
      s.part(move(Math.sin(a) * R, 1.5 + wave(f, 0.5, i / 2) * 0.04, Math.cos(a) * R), () => s.on(mul(turn(-8, -20, 0), size(1.08 + lit * 0.18)), () => pill(s, c, 50, 79 + 0.08 / 0.043, 0, m, lit > 0.45)));
    });
    extra?.(s, t, c);
  },
});
export const erp = orbit(["Sales", "Stock", "HR", "Billing", "Reports", "Purchase", "Payroll", "Assets"], 12, (s, t, c) => s.on(turn(-17, -20, 0), () => {
  const k = 1 + wave(t, 0.5) * 0.02;
  s.box(size(k), 1.16, 1.16, 1.16, 0.58, glazed(c.dark), "core");
}), { core: [200, 200, (g, W, H, c) => say(g, "Core", W / 2, H / 2 + 2, 48, c.on, { mid: true, w: 700 })] });

const ECG: [number, number][] = [[0, 34], [60, 34], [70, 34], [78, 12], [88, 54], [96, 26], [104, 34], [150, 34], [158, 34], [166, 16], [176, 50], [184, 30], [190, 34], [240, 34]];
const RED: Skin = glazed(hex("#e5484d"));
/* a step further back than the other ring, so the sign under it stays in the picture */
export const hospital: Scene = { ...orbit(["OPD", "IPD", "Pharmacy", "Lab", "Billing", "EMR"], 12, (s, t, c) => s.on(turn(-17, -20, 0), () => {
  const u = (t % 1.2) / 1.2, beat = 1 + hill(0, 0.12, 0.14, 0.34, u) * 0.09;
  s.on(size(beat), () => {
    s.box(I, 1.16, 1.16, 1.16, 0.58, glazed(c.card));
    s.box(move(0, 0, 0.46), 0.2, 0.62, 0.36, 0.06, RED); s.box(move(0, 0, 0.46), 0.62, 0.2, 0.36, 0.06, RED);
  });
}), words("live in real hospitals"), (s, t, c) => {
  s.on(turn(0, -20, 0), () => {
    const run = (t % 3) / 3 * 240, X = (x: number) => (x - 120) * 0.0185, Y = (y: number) => 2.62 - (y - 34) * 0.013;
    for (let i = 0; i < ECG.length - 1; i++) {
      const [a, b] = [ECG[i], ECG[i + 1]], k = Math.min(1, Math.max(0, (run - a[0]) / (b[0] - a[0] || 1)));
      if (k <= 0) continue;
      const p: V3 = [X(a[0]), Y(a[1]), -1.2], q: V3 = [X(mix(a[0], b[0], k)), Y(mix(a[1], b[1], k)), -1.2];
      s.cable([p, [mix(p[0], q[0], 0.33), mix(p[1], q[1], 0.33), -1.2], [mix(p[0], q[0], 0.66), mix(p[1], q[1], 0.66), -1.2], q], 0.034, glazed(c.ac));
      if (k < 1) s.ball(move(...q), 0.085, lamp(c.lite));
    }
    s.part(move(0, 0.2, 1.1), () => pill(s, c, 50, 79 + 0.08 / 0.043, 0, "live in real hospitals", true));
  });
}), dist: 9.5, to: [0, 1.4, 0] };

const CELL = hex("#16305a"), SUN = hex("#f5a623");
const CURVE: V3[] = ([[0, 62], [25, 56], [50, 42], [75, 24], [100, 12], [125, 9], [150, 20], [175, 40], [200, 58]] as const).map(([x, y]) => at(33 + x * 0.285, 57 + y * 0.25, 0.4));
/** Sun on the panels, energy on the chart. */
export const solar = scene({
  loop: 8, still: 4.8,
  pics: { ...words("+12% vs last week"), chart: print(64, 32, (g, W, H, c) => { say(g, "38.4 kWh", 24, 40, 42, c.ink, { w: 700 }); say(g, "today", 222, 44, 25, c.ac, { mono: true }); }) },
  draw(s, t, c) {
    s.part(put(82, 16, 0), () => {
      s.ball(I, 0.36, { c: SUN, rough: 0.35, glow: 0.45, coat: 0.6 });
      for (let i = 0; i < 12; i++) s.on(turn(0, 0, i * 30 + (t / 8) * 60), () => s.box(move(0, 0.58, 0), 0.06, 0.2, 0.06, 0.028, glazed(SUN)));
    });
    s.part(mul(put(31, 24, -0.1), turn(-34, 12, 0)), () => {
      s.box(I, 2.3, 1.5, 0.1, 0.04, STEEL);
      const shine = ((t % 3.2) / 3.2) * 9 - 1.5;
      for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) { const k = Math.max(0, 1 - Math.abs(x + y * 0.4 - shine)); s.box(move(-0.88 + x * 0.44, 0.46 - y * 0.46, 0.055), 0.41, 0.43, 0.04, 0.015, { c: mix3(CELL, [0.55, 0.75, 1], k * 0.65), rough: 0.12, coat: 0.95 }); }
      s.box(move(0, -0.2, -0.5), 0.12, 0.12, 0.9, 0.05, STEEL);
    });
    s.part(I, () => slab(s, 30, 44, 64, 32, 0.24, matte(c.card), "chart", 0.2));
    const n = CURVE.length - 1, k = step(0.3, 4.6, t) * n;
    for (let i = 0; i < n; i++) {
      const q = Math.min(1, k - i);
      if (q <= 0) break;
      const p0 = CURVE[Math.max(0, i - 1)], p1 = CURVE[i], p2 = CURVE[i + 1], p3 = CURVE[Math.min(n, i + 2)];
      const h = (a: V3, b: V3, o: V3, e: number): V3 => [o[0] + ((b[0] - a[0]) / 6) * e, o[1] + ((b[1] - a[1]) / 6) * e, 0.4];
      const p: Line = [p1, h(p0, p2, p1, 1), h(p1, p3, p2, -1), p2];
      s.cable(p, 0.04, glazed(SUN), q);
      if (q < 1 || i === n - 1) s.ball(move(...along(p, q)), 0.08, glazed(c.ac));
    }
    s.part(I, () => pill(s, c, 22, 60, 0.5, "+12% vs last week", true));
  },
});
