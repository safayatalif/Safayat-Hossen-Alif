import { glass, glazed, hex, lamp, matte, rubber, STEEL } from "../kit";
import { hill, I, mix, mix3, move, mul, pop, size, step, turn, wave, type V3 } from "../math";
import { bar, bubble, len, pill, pointer, print, put, scene, show, slab, soft, words } from "../panels";
import { rr, say } from "../pics";

const CODE = [62, 44, 78, 36, 58, 70, 30];
/** Code is typed line by line until the build passes. */
export const code = scene({
  loop: 6, still: 3.4,
  pics: { ...words("✓build passed", "API · DB · UI"), bar: print(68, 9, (g, W, H, c) => { [c.ac, c.lite, c.dark].forEach((k, i) => rr(g, 22 + i * 26, 27, 17, 17, 9, k)); say(g, "app/page.tsx", 112, H / 2 + 1, 26, c.ink, { mono: true, w: 500 }); }) },
  draw(s, t, c) {
    s.part(I, () => { slab(s, 5, 4, 70, 64, 0, matte(c.card), undefined, 0.24); slab(s, 6, 5, 68, 9, 0.14, matte(c.tint), "bar", 0.08); });
    const ks = [glazed(c.ac), soft(c, 0.42), glazed(c.lite), glazed(c.dark)];
    CODE.forEach((w, i) => { const k = step(0.2 + i * 0.35, 0.8 + i * 0.35, t) * (1 - step(5.4, 5.9, t)); bar(s, 10 + (i % 3) * 5, 20 + i * 6.7, w * 0.62, 0.16, ks[i % 4], k, 3.2); });
    if (t % 1 < 0.5) s.box(put(64, 62, 0.18), 0.04, 0.24, 0.07, 0.015, rubber(c.ink));
    pill(s, c, 74, 68, 0.42, "✓build passed", true, show(t, 2.8, 5.4));
    s.part(I, () => pill(s, c, 80, 22, 0.42 + wave(t, 1 / 3) * 0.04, "API · DB · UI", false));
  },
});

const TEN = ["Tenant A", "Tenant B", "Tenant C", "Shared core"];
/** Each customer has a floor, all on one core. */
export const saas = scene({
  loop: 7, still: 2.2, yaw: -32, pitch: 24, to: [0, 1.32, 0], dist: 10.1, sway: 5,
  pics: Object.fromEntries(TEN.map((n, i) => [n, [560, 76, (g, W, H, c) => say(g, n, 34, H / 2 + 1, 42, i === 1 ? c.ink : c.on, { mono: true, w: 700 })]])),
  draw(s, t, c) {
    const ks = [c.ac, c.lite, c.dark, c.ink];
    TEN.forEach((n, i) => {
      const lift = i < 3 ? hill(0.4 + (2 - i) * 0.25, 1.3 + (2 - i) * 0.25, 4.8, 5.8, t) * (3 - i) * 0.17 : 0;
      s.part(move(0, 0.24 + (3 - i) * 0.56 + lift, 0), () => {
        s.box(I, 3, 0.36, 2.2, 0.1, glazed(ks[i]), n);
        for (let q = 0; q < 3; q++) { const on = (Math.floor(t * 1.4) + q + i) % 3 === 0; s.ball(move(0.72 + q * 0.26, 0, 1.12), 0.07, on ? lamp(c.lite) : { c: mix3(ks[i], c.ink, 0.5), rough: 0.2, coat: 0.9 }); }
      });
    });
  },
});

/** Three releases, each a bit bigger. */
export const mvp = scene({
  loop: 7, still: 4.4,
  pics: { ...words("✓people can try it"), ...Object.fromEntries(["first version", "after feedback", "ready to grow"].map((n, i) => [`n${i}`, print(28, 7, (g, W, H, c) => say(g, n, W / 2, H / 2 + 1, 25, c.ink, { mid: true, mono: true, w: 600 }))])) },
  draw(s, t, c) {
    for (let i = 0; i < 3; i++) {
      const x = 19 + i * 31;
      s.part(I, () => slab(s, x - 14, 60, 28, 7, 0.1, matte(c.tint2), `n${i}`, 0.7));
      for (let k = 0; k < i * 2 + 1; k++) {
        const a = 0.3 + i * 1 + k * 0.14, q = pop(a, a + 0.4, t) * (1 - step(6.3, 6.8, t));
        if (q > 0.02) s.on(mul(put(x, 54.5 - k * 10.6 - (1 - Math.min(1, q)) * 16, 0.1), size(Math.min(1.04, 0.4 + q * 0.6))), () => s.box(turn(0, (1 - Math.min(1, q)) * 40, 0), len(26), len(9.6), 0.62, 0.12, glazed(k === 0 ? c.dark : k === 2 ? c.ac : k === 4 ? c.lite : c.card)));
      }
    }
    pill(s, c, 50, 74.5, 0.8, "✓people can try it", true, show(t, 1.1, 6.3));
  },
});

/** Build, test, deploy: then the containers stand. */
export const deploy = scene({
  loop: 6, still: 3.4, pitch: 16,
  pics: { ...words("build", "test", "deploy", "✓live · 200 OK") },
  draw(s, t, c) {
    ["build", "test", "deploy"].forEach((w, i) => { const k = hill(0.2 + i * 1.1, 0.5 + i * 1.1, 1.1 + i * 1.1, 1.4 + i * 1.1, t); s.part(I, () => pill(s, c, [20, 47, 77][i], 9, 0.1 + k * 0.25, w, k > 0.35, 1.15 + k * 0.14)); });
    for (const x of [33, 61]) s.part(put(x, 9, 0.05), () => s.cyl(turn(0, 0, 90), 0.03, len(9), glazed(c.ac)));
    for (let i = 0; i < 6; i++) {
      const row = i < 3 ? 0 : i < 5 ? 1 : 2, col = i < 3 ? i - 1 : i < 5 ? i - 3.5 : 0, a = 0.5 + i * 0.38, k = step(a, a + 0.5, t) * (1 - step(5.3, 5.8, t));
      if (k < 0.01) continue;
      s.on(mul(move(col * 0.86, 0.42 + row * 0.8 + (1 - k) * 0.9, 0.1), mul(turn(0, (1 - k) * 70, 0), size(Math.min(1, 0.2 + k)))), () => {
        const q = glazed([c.dark, c.ac, c.lite][i % 3]);
        s.box(I, 0.76, 0.76, 0.76, 0.08, q);
        for (const e of [-0.2, 0, 0.2]) s.box(move(e, 0, 0.385), 0.08, 0.52, 0.04, 0.018, glazed(mix3(q.c, c.ink, 0.35)));
      });
    }
    pill(s, c, 82, 66, 0.7, "✓live · 200 OK", true, show(t, 3, 5.3));
  },
});

/** From the product to the paid order. */
export const shop = scene({
  loop: 6, still: 3.6,
  pics: {
    ...words("✓paid"),
    price: print(42, 70, (g, W, H, c) => { rr(g, 40, 300, 150, 18, 9, c.ink); say(g, "$49.00", 40, 372, 44, c.ac, { w: 700 }); }),
    buy: print(30, 9, (g, W, H, c) => say(g, "Add to cart", W / 2, H / 2 + 1, 30, c.on, { mid: true, w: 700 })),
    out: print(42, 24, (g, W, H, c) => say(g, "Checkout", 32, 68, 36, c.ink, { w: 700 })),
    one: [80, 80, (g, W, H, c) => say(g, "1", W / 2, H / 2 + 2, 46, c.on, { mid: true, w: 700 })],
  },
  draw(s, t, c) {
    s.part(I, () => {
      slab(s, 5, 4, 42, 70, 0, matte(c.card), "price", 0.22);
      slab(s, 8, 7, 36, 29, 0.11, matte(c.tint), undefined, 0.08);
    });
    const bag = (z: number) => { s.box(I, 0.62 * z, 0.62 * z, 0.34 * z, 0.08 * z, glazed(c.ac)); s.on(mul(move(0, 0.31 * z, 0), turn(90, 0, 0)), () => s.ring(I, 0.15 * z, 0.03 * z, glazed(c.dark))); };
    s.part(mul(put(26, 22, 0.4), turn(0, wave(t / 6) * 22, 0)), () => bag(1.05));
    const press = hill(0.9, 1.05, 1.1, 1.3, t);
    s.part(move(0, 0, -press * 0.07), () => slab(s, 11, 61, 30, 9, 0.2, glazed(c.dark), "buy", 0.18));
    const u = step(1.15, 2.1, t);
    if (u > 0 && u < 1) s.on(mul(put(mix(26, 78, u), mix(22, 24, u) - Math.sin(u * Math.PI) * 16, 0.75), mul(turn(0, u * 200, 0), size(mix(1, 0.4, u)))), () => bag(1));
    s.part(put(75, 22, 0.1), () => {
      const hop = hill(2.05, 2.2, 2.22, 2.5, t) * 0.08;
      s.box(mul(move(0, 0.02 - hop, 0), I), 0.98, 0.5, 0.66, 0.1, glazed(c.lite));
      s.box(move(0, 0.24 - hop, 0), 1.06, 0.07, 0.74, 0.034, glazed(c.dark));
      s.cyl(mul(move(0.62, 0.42 - hop, 0), turn(0, 0, -34)), 0.035, 0.46, STEEL);
      for (const x of [-0.32, 0.32]) for (const z of [-0.24, 0.24]) s.cyl(mul(move(x, -0.34, z), turn(90, 0, 0)), 0.09, 0.07, rubber(c.ink));
      const k = show(t, 2.1, 5.4);
      if (k > 0.02) s.on(mul(move(0.5, 0.62, 0.3), mul(turn(90, 0, 0), size(k))), () => s.cyl(I, 0.17, 0.12, glazed(c.dark), { bevel: 0.04, pic: "one" }));
    });
    s.part(I, () => { slab(s, 53, 43, 42, 24, 0.16, matte(c.card), "out", 0.2); slab(s, 57, 59, 34, 3.4, 0.28, matte(c.tint2), undefined, 0.07); });
    const p = step(2.4, 3.5, t) * (1 - step(5.4, 5.8, t));
    if (p > 0.03) s.box(put(57 + 17 * p, 60.7, 0.31), len(34 * p), len(3.4), 0.12, 0.05, glazed(c.ac));
    pill(s, c, 87, 70, 0.5, "✓paid", true, show(t, 3.4, 5.4));
  },
});

/** The pages move into the new site without a broken link. */
export const migrate = scene({
  loop: 6, still: 3.6,
  pics: {
    ...words("✓0 broken links"),
    a: print(30, 34, (g, W, H, c) => { g.beginPath(); g.arc(W / 2, 104, 66, 0, 7); g.fillStyle = c.on; g.fill(); say(g, "W", W / 2, 110, 82, c.ink, { mid: true, w: 700 }); say(g, "WordPress", W / 2, 224, 34, c.on, { mid: true, w: 700 }); }),
    b: print(30, 34, (g, W, H, c) => { say(g, "</>", W / 2, 108, 84, c.lite, { mid: true, mono: true, w: 700 }); say(g, "Custom app", W / 2, 224, 34, c.on, { mid: true, w: 700 }); }),
    p: print(60, 16, (g, W, H, c) => say(g, "pages · users · SEO", 26, 44, 31, c.ink, { mono: true, w: 600 })),
  },
  draw(s, t, c) {
    s.part(I, () => slab(s, 4, 7, 30, 34, 0, glazed(mix3(c.ink, c.card, 0.12)), "a", 0.42));
    s.part(I, () => slab(s, 66, 7, 30, 34, 0, glazed(c.dark), "b", 0.42));
    s.part(put(50, 24, 0), () => { s.on(turn(0, 0, 90), () => s.cyl(I, 0.25, len(35), glass(c.tint2, 0.93))); for (const e of [-1, 1]) s.on(mul(move(e * len(16.4), 0, 0), turn(0, 0, 90)), () => s.ring(I, 0.27, 0.05, STEEL)); });
    for (let i = 0; i < 4; i++) { const u = (t / 2 + i / 4) % 1; s.on(mul(put(mix(33, 67, u), 24, 0), turn(t * 60 + i * 50, 0, 0)), () => s.box(I, 0.2, 0.23, 0.23, 0.05, glazed(i % 2 ? c.ac : c.lite))); }
    s.part(I, () => { slab(s, 13, 48, 60, 16, 0.1, matte(c.card), "p", 0.22); slab(s, 16, 58, 54, 3.4, 0.22, matte(c.tint2), undefined, 0.07); });
    const p = step(0.2, 2.9, t) * (1 - step(5.4, 5.8, t));
    if (p > 0.03) s.box(put(16 + 27 * p, 59.7, 0.25), len(54 * p), len(3.4), 0.12, 0.05, glazed(c.ac));
    pill(s, c, 72, 71, 0.45, "✓0 broken links", true, show(t, 2.9, 5.4));
  },
});

/** Parts snap to the guide, the colours stay in one set. */
export const design = scene({
  loop: 7, still: 3.4,
  pics: { ...words("Auto layout") },
  draw(s, t, c) {
    s.part(I, () => slab(s, 6, 5, 72, 62, -0.05, matte(c.card), undefined, 0.2));
    const parts: [number, number, number, number, V3, number][] = [[10, 9, 64, 7, c.dark, 0], [10, 19, 38, 21, c.lite, 1], [52, 30, 21, 9, c.ac, 2], [10, 44, 19, 18, c.tint2, 3], [32, 44, 19, 18, c.lite, 4], [54, 44, 19, 18, c.tint2, 5]];
    parts.forEach(([x, y, w, h, k, i]) => {
      const a = 0.3 + i * 0.4, q = step(a, a + 0.6, t) * (1 - step(6.2, 6.7, t));
      s.on(mul(move(0, 0, (1 - q) * 0.7), I), () => { if (q > 0.02) s.on(mul(put(x + w / 2 + (1 - q) * (i % 2 ? 14 : -14), y + h / 2, 0.14), size(0.3 + 0.7 * q)), () => s.box(turn(0, (1 - q) * 30, (1 - q) * 12), len(w), len(h), 0.2, 0.085, glazed(k))); });
    });
    bar(s, 53, 22, 20, 0.08, soft(c, 0.45), 1, 2.4); bar(s, 53, 26, 14, 0.08, soft(c, 0.22), 1, 2.4);
    s.box(put(30.6 + wave(t / 7, 2) * 21.6, 36, 0.32), 0.022, len(66), 0.022, 0.01, glazed(hex("#ff5c8a")));
    s.part(I, () => pointer(s, 62 + wave(t / 7, 2) * 9, 48 + wave(t / 7, 1, 0.2) * 10, 0.55, c));
    [c.dark, c.ac, c.lite, c.tint2].forEach((k, i) => s.part(put(89, 14 + i * 13.5, 0.15), () => s.on(turn(90, 0, 0), () => s.cyl(I, 0.21, 0.24, glazed(k), { bevel: 0.07 }))));
    s.part(I, () => pill(s, c, 34, 72, 0.3, "Auto layout", true));
  },
});

/** Your page climbs to the first place. */
export const serp = scene({
  loop: 7, still: 4.4,
  pics: {
    ...words("✓clear title", "structured data"),
    q: print(66, 11, (g, W, H, c) => { g.lineWidth = 6; g.strokeStyle = c.ink; g.lineCap = "round"; g.beginPath(); g.arc(44, 40, 14, 0, 7); g.moveTo(54, 51); g.lineTo(65, 62); g.stroke(); say(g, "roof repair near me", 88, H / 2 + 1, 33, c.ink, { w: 600 }); }),
    me: print(66, 12, (g, W, H, c) => say(g, "Your page", 104, 38, 38, c.on, { w: 700 })),
  },
  draw(s, t, c) {
    s.part(I, () => { slab(s, 6, 3, 72, 73, -0.06, matte(c.tint), undefined, 0.2); slab(s, 9, 6, 66, 11, 0.14, glazed(c.card), "q", 0.3); });
    const up = step(0.7, 3.2, t) * (1 - step(6.3, 6.9, t));
    const row = (y: number, z: number, k: V3, mine: boolean) => {
      slab(s, 9, y, 66, 12, z, glazed(k), mine ? "me" : undefined, 0.2);
      s.ball(put(15.5, y + 6, z + 0.12), 0.16, glazed(mine ? c.lite : mix3(c.card, c.ink, 0.25)));
      if (!mine) bar(s, 22, y + 4, 28, z + 0.11, soft(c, 0.42), 1, 2);
      bar(s, 22, y + 8.8, mine ? 44 : 40, z + 0.11, mine ? glazed(c.lite) : soft(c, 0.2), 1, 1.5);
    };
    for (let i = 0; i < 3; i++) { const go = step(i / 3, i / 3 + 0.4, 1 - up); s.part(I, () => row(20 + (i + 1 - go) * 13.8, 0.1, c.card, false)); }
    s.part(I, () => row(20 + (1 - up) * 41.4, 0.1 + hill(0, 0.15, 0.85, 1, up) * 0.35 + 0.06, c.ac, true));
    s.part(I, () => pill(s, c, 82, 32, 0.42, "✓clear title", false));
    s.part(I, () => pill(s, c, 80, 68, 0.5, "structured data", true));
  },
});

/** An AI answer that names your page as its source. */
export const answer = scene({
  loop: 6, still: 3.4,
  pics: {
    ...words("✓your page, quoted"),
    me: print(48, 11, (g, W, H, c) => say(g, "Who fixes WordPress sites?", 24, H / 2 + 1, 28, c.on, { max: W - 2 * 24 })),
    h: print(66, 44, (g, W, H, c) => { g.fillStyle = c.ac; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? 7 : 22, a = (i * Math.PI) / 4; g.lineTo(42 + Math.sin(a) * r, 50 - Math.cos(a) * r); } g.fill(); say(g, "AI answer", 74, 51, 35, c.ink, { w: 700 }); }),
    src: print(34, 9, (g, W, H, c) => { rr(g, 12, 14, 44, 44, 22, c.ac); say(g, "1", 34, 37, 26, c.on, { mid: true }); say(g, "yoursite.com", 70, H / 2 + 1, 25, c.ink, { mono: true }); }),
  },
  draw(s, t, c) {
    s.part(I, () => { slab(s, 6, 4, 74, 68, -0.05, matte(c.tint), undefined, 0.2); slab(s, 10, 23, 66, 44, 0.12, glazed(c.card), "h", 0.2); });
    bubble(s, 28, 8, 48, 11, 0.18, glazed(c.dark), "me", show(t, 0.1, 5.5));
    [54, 49, 38].forEach((w, i) => bar(s, 14, 40 + i * 5.6, w, 0.24, soft(c, 0.4), step(0.6 + i * 0.35, 1.2 + i * 0.35, t) * (1 - step(5.4, 5.8, t)), 2.6));
    bubble(s, 14, 56, 34, 9, 0.36, glazed(c.lite), "src", show(t, 1.7, 5.4));
    pill(s, c, 76, 70, 0.55, "✓your page, quoted", true, show(t, 2.4, 5.4));
  },
});

const PLACES: [string, number, number][] = [["North", -0.75, -0.55], ["Harbor", 0.85, -0.7], ["Old Town", 0.05, 0.25], ["West", -1.3, 0.55]];
/** A page for every area on the map. */
export const places = scene({
  loop: 7, still: 3.8, yaw: -22, pitch: 32, to: [0, 0.85, 0], dist: 10.1, sway: 6,
  pics: { ...words("North", "Harbor", "Old Town", "West", "one page per area") },
  draw(s, t, c) {
    s.part(I, () => {
      s.box(move(0, 0.1, 0), 4.2, 0.2, 2.7, 0.09, glazed(c.card));
      for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) if (!(i - k === 1)) s.box(move(-1.64 + i * 0.82, 0.22, -0.96 + k * 0.64), 0.66, 0.09, 0.48, 0.04, matte((i * 3 + k) % 4 === 0 ? c.lite : c.tint2));
      s.box(mul(move(0.41, 0.215, 0), turn(0, -38, 0)), 3.2, 0.05, 0.17, 0.024, glazed(c.ac));
    });
    PLACES.forEach(([n, x, z], i) => {
      const a = 0.3 + i * 0.7, k = pop(a, a + 0.45, t) * (1 - step(6.2, 6.7, t));
      if (k < 0.02) return;
      s.on(mul(move(x, 0.27 + (1 - Math.min(1, k)) * 0.9, z), size(Math.min(1.1, k))), () => {
        s.cyl(mul(move(0, 0.2, 0), turn(180, 0, 0)), 0.235, 0.42, glazed(c.dark), { top: 0.1, bevel: 0.02 });
        s.ball(move(0, 0.46, 0), 0.25, glazed(c.dark)); s.box(mul(move(0, 0.48, 0), turn(-10, -22, 0)), 0.24, 0.24, 0.54, 0.12, glazed(c.lite));
        s.on(mul(move(0, 0.95, 0.05), turn(-14, -22, 0)), () => pill(s, c, 50, 79 + 0.08 / 0.043, 0, n, false));
      });
    });
    s.part(mul(move(0, 0.2, 1.75), turn(-14, -10, 0)), () => pill(s, c, 50, 79 + 0.08 / 0.043, 0, "one page per area", true));
  },
});
