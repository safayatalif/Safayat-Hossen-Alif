import { glazed, hex, lamp, matte, rubber, STEEL } from "../kit";
import { hill, I, move, mul, size, step, turn, wave } from "../math";
import { bar, bubble, len, pill, print, put, scene, show, slab, soft, words } from "../panels";
import { rr, say, tick } from "../pics";

const STEPS = ["plan", "tool call", "check", "reply"];
const LOG = ["plan: find unpaid invoices", "tool: crm.search(status=due)", "check: 12 found, totals match", "reply: reminders drafted"];

/** Plan, tool call, check, reply: one round of an agent. */
export const agent = scene({
  loop: 7.2, still: 2.7,
  pics: {
    ...words(...STEPS),
    core: [180, 180, (g, W, H, c) => {
      g.fillStyle = c.lite;
      for (const [x, y, r] of [[90, 66, 30], [122, 42, 13]]) { g.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.32 : r, a = (i * Math.PI) / 4; g.lineTo(x + Math.sin(a) * q, y - Math.cos(a) * q); } g.fill(); }
      say(g, "agent", W / 2, 124, 30, c.on, { mid: true, mono: true });
    }],
    ...Object.fromEntries(LOG.map((s, i) => [`l${i}`, print(84, 11, (g, W, H, c) => { say(g, "›", 30, H / 2, 32, c.lite, { mono: true }); say(g, s, 58, H / 2 + 1, 31, c.on, { mono: true, w: 500, max: W - 90 }); })])),
  },
  draw(s, t, c) {
    const n = Math.min(3, Math.floor(t / 1.8)), a = (t / 7.2) * 360, R = len(23);
    s.part(put(50, 30, 0), () => s.on(turn(90, 0, 0), () => {
      s.ring(I, R, 0.028, STEEL);
      s.on(turn(0, -a - 30, 0), () => s.ring(I, R, 0.05, glazed(c.ac), 0.2));
      s.cyl(I, 0.47, 0.34, glazed(c.dark), { bevel: 0.1, pic: "core" });
      s.ring(I, 0.56 + wave(t, 0.5) * 0.02, 0.055, lamp(c.lite));
    }));
    [[50, 7], [80, 30], [50, 53], [20, 30]].forEach(([x, y], i) => {
      const k = hill(i * 1.8, i * 1.8 + 0.3, i * 1.8 + 1.5, i * 1.8 + 1.8, t);
      s.part(I, () => pill(s, c, x, y, 0.1 + k * 0.3, STEPS[i], k > 0.35, 1 + k * 0.14));
    });
    s.part(I, () => slab(s, 8, 65, 84, 11, 0.3, glazed(c.dark), `l${n}`, 0.24));
  },
});

/** One message to the assistant, three jobs done. */
export const assistant = scene({
  loop: 7, still: 4.4,
  pics: {
    ...words("calendar checked", "invite sent", "✓reminder set"),
    top: print(50, 9, (g, W, H, c) => { say(g, "My agent", 82, H / 2 + 1, 31, c.ink, { w: 700 }); say(g, "online", W - 118, H / 2 + 1, 24, c.ac, { mono: true }); }),
    me: print(40, 13, (g, W, H, c) => { say(g, "Move my 3 pm call", 24, 34, 28, c.on, { max: W - 2 * 24 }); say(g, "to tomorrow", 24, 70, 28, c.on, { max: W - 2 * 24 }); }),
    a1: print(41, 13, (g, W, H, c) => { say(g, "Done. Friday 11:00", 24, 34, 28, c.ink, { max: W - 2 * 24 }); say(g, "works for everyone.", 24, 70, 28, c.ink, { max: W - 2 * 24 }); }),
    a2: print(41, 13, (g, W, H, c) => { say(g, "Invite updated and", 24, 34, 28, c.ink, { max: W - 2 * 24 }); say(g, "a reminder is set.", 24, 70, 28, c.ink, { max: W - 2 * 24 }); }),
  },
  draw(s, t, c) {
    s.part(I, () => {
      slab(s, 4, 3, 56, 75, 0, rubber(c.ink), undefined, 0.24);
      slab(s, 6, 5, 52, 71, 0.09, matte(c.card), undefined, 0.12);
      slab(s, 7, 7, 50, 9, 0.17, matte(c.tint), "top", 0.06);
      s.ball(put(11.5, 11.5, 0.2), 0.12, glazed(c.ac));
    });
    bubble(s, 16, 20, 40, 13, 0.26, glazed(c.dark), "me", show(t, 0.2, 6.3));
    bubble(s, 8, 37, 41, 13, 0.26, glazed(c.lite), "a1", show(t, 1.4, 6.4));
    bubble(s, 8, 54, 41, 13, 0.26, glazed(c.lite), "a2", show(t, 2.6, 6.5));
    pill(s, c, 74, 19, 0.45, "calendar checked", false, show(t, 1.6, 6.3));
    pill(s, c, 76, 39, 0.6, "invite sent", false, show(t, 2.2, 6.4));
    pill(s, c, 74, 60, 0.45, "✓reminder set", true, show(t, 2.9, 6.5));
  },
});

const APPS = [["WhatsApp", hex("#25d366")], ["Instagram", hex("#e1306c")], ["Messenger", hex("#0a7cff")]] as const;
/** Three chat apps end up in one inbox. */
export const inbox = scene({
  loop: 4.8, still: 1.9,
  pics: {
    ...words("WhatsApp", "Instagram", "Messenger"),
    head: print(48, 10, (g, W, H, c) => { say(g, "One inbox", 24, H / 2 + 1, 31, c.ink, { w: 700 }); rr(g, W - 196, 18, 180, 44, 22, c.dark); say(g, "auto-reply on", W - 106, H / 2 + 1, 20, c.on, { mid: true, mono: true, w: 500 }); }),
    ...Object.fromEntries(["new", "replied"].map((n) => [n, print(48, 12, (g, W, H, c) => say(g, n, W - 58, H / 2 + 1, 23, c.ink, { mid: true, mono: true }))])),
  },
  draw(s, t, c) {
    s.part(I, () => { slab(s, 45, 4, 52, 72, 0, matte(c.card), undefined, 0.22); slab(s, 47, 6, 48, 10, 0.13, matte(c.tint), "head", 0.08); });
    APPS.forEach(([n, k], i) => {
      const y = [15, 38, 61][i];
      s.part(I, () => { pill(s, c, 18, y, 0.12, n, false); s.ball(put(5, y, 0.34), 0.1, glazed(k)); });
      const u = ((t - i * 0.8 + 4.8) % 2.4) / 2.4, z = step(0, 0.14, u) * (1 - step(0.7, 0.86, u));
      if (z > 0.02) s.on(mul(put(33 + step(0.05, 0.85, u) * 14, y - Math.sin(Math.min(1, u) * Math.PI) * 2, 0.42), mul(turn(0, 0, -8 + u * 16), size(z))), () => { s.box(I, 0.36, 0.24, 0.16, 0.08, glazed(k)); s.box(mul(move(-0.1, -0.11, 0), turn(0, 0, 45)), 0.1, 0.1, 0.1, 0.02, glazed(k)); });
    });
    [0, 1, 2, 0].forEach((a, i) => {
      const y = 19 + i * 14, k = hill(i * 1.1 + 0.3, i * 1.1 + 0.55, i * 1.1 + 1.2, i * 1.1 + 1.5, t);
      s.part(move(0, 0, k * 0.14), () => {
        slab(s, 47, y, 48, 12, 0.14, glazed([c.card[0] + (c.lite[0] - c.card[0]) * k, c.card[1] + (c.lite[1] - c.card[1]) * k, c.card[2] + (c.lite[2] - c.card[2]) * k]), i === 3 ? "replied" : "new", 0.12);
        s.ball(put(52, y + 6, 0.24), 0.14, glazed(APPS[a][1]));
        bar(s, 58, y + 4, 21, 0.22, soft(c, 0.45)); bar(s, 58, y + 8, 13, 0.22, soft(c, 0.22));
      });
    });
  },
});

/** A caller asks, the agent answers and books. */
export const call = scene({
  loop: 6, still: 3.6,
  pics: {
    ...words("✓booked", "live call 00:42"),
    q: print(42, 16, (g, W, H, c) => { say(g, "Caller", 24, 34, 22, c.ac, { mono: true }); say(g, "Any slot on Friday?", 24, 78, 30, c.ink, { max: W - 2 * 24 }); }),
    a: print(42, 21, (g, W, H, c) => { say(g, "Agent", 24, 34, 22, c.lite, { mono: true }); say(g, "Yes, 4 pm is free.", 24, 80, 30, c.on, { max: W - 2 * 24 }); say(g, "Booking it.", 24, 122, 30, c.on, { max: W - 2 * 24 }); }),
  },
  draw(s, t, c) {
    s.part(put(27, 24, 0.05), () => s.on(turn(90, 0, 0), () => {
      s.cyl(I, 0.52, 0.32, glazed(c.dark), { bevel: 0.1 });
      for (let i = 0; i < 3; i++) { const u = (t / 2.4 + i / 3) % 1; s.ring(I, 0.52 + u * 0.55, 0.034 * (1 - u) + 0.002, glazed(c.ac)); }
      s.on(mul(move(0, 0.24, 0), mul(turn(-90, 0, 0), turn(0, 0, 45 + wave(t, 4) * 5 * (t < 1.4 ? 1 : 0)))), () => {
        s.box(move(0, 0.09, 0), 0.58, 0.13, 0.14, 0.06, glazed(c.card));
        for (const e of [-0.22, 0.22]) s.box(move(e, 0, 0), 0.17, 0.22, 0.17, 0.06, glazed(c.card));
      });
    }));
    for (let i = 0; i < 16; i++) { const h = 1.6 + 8.6 * Math.abs(wave(t, 0.9, i * 0.07)) * (0.45 + 0.55 * Math.abs(wave(i, 0.13, 0.1))); s.part(put(8.5 + i * 2.7, 55, 0.05), () => s.box(I, len(1.6), len(h), 0.14, 0.034, glazed(i % 4 ? c.dark : c.ac))); }
    s.part(I, () => { slab(s, 52, 6, 46, 48, -0.12, matte(c.tint), undefined, 0.16); pill(s, c, 27, 70, 0.1, "live call 00:42", false); });
    bubble(s, 54, 10, 42, 16, 0.12, glazed(c.card), "q", show(t, 0.2, 5.4));
    bubble(s, 54, 29, 42, 21, 0.18, glazed(c.dark), "a", show(t, 1.5, 5.45));
    pill(s, c, 76, 64, 0.35, "✓booked", true, show(t, 2.8, 5.5));
  },
});

/** The answer comes from your own page, with its place. */
export const docs = scene({
  loop: 6, still: 3.4,
  pics: {
    me: print(41, 10, (g, W, H, c) => say(g, "What is the refund rule?", 22, H / 2 + 1, 26, c.on, { max: W - 2 * 22 })),
    ai: print(40, 10, (g, W, H, c) => say(g, "30 days, with a receipt.", 22, H / 2 + 1, 26, c.ink, { max: W - 2 * 22 })),
    src: print(40, 8.5, (g, W, H, c) => { rr(g, 12, 13, 42, 42, 21, c.ac); say(g, "1", 33, 35, 25, c.on, { mid: true }); say(g, "policy.pdf, page 4", 66, H / 2 + 1, 23, c.ink, { mono: true, max: W - 84 }); }),
  },
  draw(s, t, c) {
    for (const i of [2, 1, 0]) s.part(move(0, wave(t / 6, 1, i * 0.12) * 0.03, 0), () => {
      const x = 5 + i * 5, y = 20 - i * 6, z = 0.2 - i * 0.34;
      slab(s, x, y, 34, 54, z, matte(c.card), undefined, 0.09);
      bar(s, x + 4, y + 6, 17, z + 0.06, soft(c, 0.6), 1, 2.4);
      for (let k = 0; k < 6; k++) {
        const hit = i === 0 && k === 2;
        bar(s, x + 4, y + 14 + k * 6.4, [26, 22, 25, 18, 26, 14][k], z + (hit ? 0.09 + hill(0.3, 0.8, 5, 5.6, t) * 0.09 : 0.06), hit ? glazed(c.ac) : soft(c, 0.24), 1, hit ? 3.6 : 1.7);
      }
    });
    s.part(I, () => slab(s, 47, 17, 50, 46, 0.05, matte(c.tint), undefined, 0.2));
    bubble(s, 53, 21, 41, 10, 0.26, glazed(c.dark), "me", show(t, 0.2, 5.4));
    bubble(s, 50, 35, 40, 10, 0.26, glazed(c.card), "ai", show(t, 1.1, 5.45));
    bubble(s, 50, 49, 40, 8.5, 0.3, glazed(c.lite), "src", show(t, 2, 5.5));
  },
});

const LISTS = {
  evals: ["Agent tests", "Finds the right order", "Asks before a refund", "Refuses private data", "Hands off to a person", "Logs every step", "✓safe to release"],
  audit: ["Site check", "Pages can be crawled", "One address per page", "Sitemap is current", "Old links redirect", "Loads fast on phones", "✓ready to index"],
  rescue: ["App review", "Keys out of the browser", "Users see only their data", "Errors are caught", "Backups are on", "Tests before deploy", "✓ready for users"],
};
/** a list that gets ticked off line by line */
const checks = ([title, ...items]: string[]) => {
  const done = items.pop()!;
  return scene({
    loop: 7, still: 4.6,
    pics: {
      ...words(done),
      sheet: print(72, 66, (g, W, H, c) => {
        rr(g, 0, 0, W, 96, 0, c.tint);
        say(g, title, 34, 50, 37, c.ink, { w: 700 });
        items.forEach((x, i) => say(g, x, 112, 146 + i * 80, 34, c.ink, { max: W - 140 }));
      }),
      tick: [90, 90, (g, W, H, c) => tick(g, W / 2, H / 2, 25, c.on, 11)],
    },
    draw(s, t, c) {
      s.part(I, () => slab(s, 8, 4, 72, 66, 0, matte(c.card), "sheet", 0.24));
      items.forEach((x, i) => {
        const y = 4 + (146 + i * 80) / 8, k = hill(0.4 + i * 0.6, 0.7 + i * 0.6, 6.4, 6.8, t), up = hill(0.4 + i * 0.6, 0.62 + i * 0.6, 0.66 + i * 0.6, 1.05 + i * 0.6, t);
        s.part(put(15.5, y, 0.14 + up * 0.2), () => s.box(turn(0, up * 40, 0), len(6), len(6), 0.13, 0.05, k > 0.4 ? glazed(c.dark) : matte(c.tint2), k > 0.4 ? "tick" : undefined));
      });
      pill(s, c, 76, 70, 0.4, done, true, show(t, 3.4, 6.4));
    },
  });
};
export const evals = checks(LISTS.evals);
export const audit = checks(LISTS.audit);
export const rescue = checks(LISTS.rescue);
