// Run with: npm test (no packages needed)
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import test from "node:test";

const root = new URL("..", import.meta.url).pathname;
const read = (file) => readFileSync(root + file, "utf8");
const all = (text, re) => [...text.matchAll(re)].map((m) => m[1]);

const projects = read("src/data/projects.ts");
const posts = read("src/data/posts.ts");
const projectSlugs = all(projects, /^ {4}slug: "([\w-]+)"/gm);
const postSlugs = all(posts, /^ {4}slug: "([\w-]+)"/gm);

test("every project and article address is used once", () => {
  assert.ok(projectSlugs.length > 20 && postSlugs.length > 5);
  assert.equal(new Set(projectSlugs).size, projectSlugs.length);
  assert.equal(new Set(postSlugs).size, postSlugs.length);
});

test("removed projects redirect and are gone from the data", () => {
  const removed = all(read("next.config.mjs").match(/REMOVED_PROJECTS = \[([^\]]*)\]/)[1], /"([^"]+)"/g);
  assert.ok(removed.length > 0);
  const data = projects + read("src/data/site.ts") + read("src/data/meta.ts");
  for (const s of removed) assert.ok(!data.includes(s), s);
});

test("earlier addresses redirect to the main one, and nothing else does", async () => {
  const { default: config } = await import("../next.config.mjs");
  const { SITE_URL, OLD_HOSTS } = await import("../src/data/site-url.mjs");
  const main = new URL(SITE_URL).host;
  const rules = (await config.redirects()).filter((r) => r.has);
  const hit = (host) => rules.some((r) => new RegExp(`^${r.has[0].value}$`).test(host));
  for (const h of OLD_HOSTS) assert.ok(hit(h), h);
  for (const h of [main, "safayat.me", "www.safayat.me", "localhost", "safayat-hossen-alif-git-main-safayatalifs-projects.vercel.app", `x-${OLD_HOSTS[0]}`]) assert.ok(!hit(h), h);
  for (const r of rules) assert.equal(r.destination, `${SITE_URL}/:path*`);
});

test("every picture in the data files exists", () => {
  const data = (projects + read("src/data/site.ts")).replace(/\/\*[\s\S]*?\*\//g, "");
  for (const src of all(data, /"(\/(?:work|certs)\/[^"]+)"/g)) {
    assert.ok(existsSync(`${root}public${src}`), src);
  }
});

test("every project has its long story, with pictures that exist", () => {
  const text = read("src/data/details.ts");
  const parts = text.slice(text.indexOf("export const DETAILS")).split(/^  (?="?[\w-]+"?: \{$)/m).slice(1);
  const slugs = parts.map((x) => x.match(/^"?([\w-]+)"?:/)[1]);
  assert.deepEqual([...slugs].sort(), [...projectSlugs].sort());
  parts.forEach((x, i) => {
    const shots = all(x, /\bs\("([\w-]+)"/g);
    for (const f of shots) assert.ok(existsSync(`${root}public/work/in/${f}.webp`), f);
    if (shots.length > 1) for (const n of all(x, /shot: (\d+)/g)) assert.ok(Number(n) < shots.length, `${slugs[i]} points at picture ${n}`);
    const steps = all(x, /(\{ icon: )/g).length;
    assert.ok(steps >= 3 && steps <= 5, `${slugs[i]} has ${steps} steps`);
  });
});

test("every page has its own share picture", () => {
  for (const s of projectSlugs) assert.ok(existsSync(`${root}public/og/project-${s}.jpg`), s);
  for (const s of postSlugs) assert.ok(existsSync(`${root}public/og/post-${s}.jpg`), s);
});

test("services point at projects that exist", () => {
  for (const list of all(read("src/data/site.ts"), /proof: \[([^\]]*)\]/g)) {
    for (const s of all(list, /"([^"]+)"/g)) assert.ok(projectSlugs.includes(s), s);
  }
});

test("the newest article names fit on one line in the footer", () => {
  for (const b of posts.split(/^ {4}slug: "/m).slice(1, 5)) {
    const name = b.match(/^ {4}short: "([^"]+)"/m)?.[1] ?? b.match(/^ {4}title: "([^"]+)"/m)[1].split(":")[0];
    assert.ok(name.length <= 30, `"${name}" needs a short name`);
  }
});

test("articles exist and link to pages that exist", () => {
  const files = readdirSync(`${root}src/content/blog`).map((f) => f.replace(".ts", ""));
  for (const s of postSlugs) assert.ok(files.includes(s), s);
  for (const f of files) {
    for (const s of all(read(`src/content/blog/${f}.ts`), /\]\(\/blog\/([\w-]+)/g)) assert.ok(postSlugs.includes(s), `${f} links to ${s}`);
    for (const s of all(read(`src/content/blog/${f}.ts`), /\]\(\/projects\/([\w-]+)/g)) assert.ok(projectSlugs.includes(s), `${f} links to ${s}`);
  }
});

test("every drawing in an article exists, and every drawing is used", () => {
  const index = read("src/components/explain/index.tsx");
  const names = all(index.slice(index.indexOf("DRAWINGS")), /^  "?([\w-]+)"?: \w+\.\w+,$/gm);
  const used = readdirSync(`${root}src/content/blog`).flatMap((f) => all(read(`src/content/blog/${f}`), /^::draw (.*)$/gm));
  assert.ok(names.length > 0);
  assert.deepEqual([...used].sort(), [...names].sort());
});

test("search titles and descriptions stay within their limits", () => {
  execFileSync("python3", [`${root}scripts/check-seo.py`]);
});

test("the home page flight is one unbroken line in every width", async () => {
  const { buildFlight, sample } = await import("../src/lib/flight.ts");
  for (const [w, vh, left] of [[360, 740, 8], [768, 1024, 11], [1440, 860, 97]]) {
    const gaps = Array.from({ length: 7 }, (_, i) => ({ y: vh * (i + 1), r: 40, to: i % 2 ? "r" : "l" }));
    const segs = buildFlight({ start: [w / 2, vh / 2], end: [w * 0.15, vh * 8.6], gaps, left, right: w - left, vh });
    segs.slice(1).forEach((s, i) => {
      const a = sample(segs[i].curves).pts.at(-1), b = sample(s.curves).pts[0];
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) < 0.5, `gap in the line at ${w}px, part ${i}`);
      assert.equal(s.keys[0], segs[i].keys[1]);
      assert.ok(s.keys[1] >= s.keys[0]);
    });
  }
});

test("grades stay in the CV, not on the site or in the robot's facts", () => {
  for (const f of ["src/data/site.ts", "src/components/StudyPath.tsx", "src/lib/bot-knowledge.ts"]) assert.doesNotMatch(read(f), /\bC?GPA\b|\d\.\d\d \/ 4/i, f);
});

test("the hospital ERP names all its modules, and no page counts the hospitals", async () => {
  const { H360, H360_MODULES } = await import("../src/data/h360.ts");
  assert.equal(H360_MODULES, 32);
  assert.equal(new Set(H360.flatMap((x) => x.modules.map((m) => m.t))).size, 32);
  for (const f of ["src/data/projects.ts", "src/data/meta.ts"]) assert.match(read(f), /32 modules/i, f);
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  for (const f of files) assert.doesNotMatch(read(`src/${f}`), /\b(5|five)[ -]hospitals?\b|11 modules/i, f);
});

test("the privacy page is linked, listed and still true", () => {
  assert.match(read("src/components/Footer.tsx"), /href="\/privacy"/);
  assert.match(read("src/app/sitemap.ts"), /"\/privacy"/);
  assert.ok(existsSync(`${root}public/og/privacy.jpg`));
  // it says there are no cookies and no analytics: adding either means changing src/data/privacy.ts first
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => /^(app|components|lib)\/.*\.tsx?$/.test(f));
  for (const f of files) assert.doesNotMatch(read(`src/${f}`), /document\.cookie|cookies\(\)|gtag\(|googletagmanager|@vercel\/(analytics|speed-insights)/, f);
});

const letter = { name: "Rahim Uddin", email: "rahim@example.com", topic: "A new website", message: "Hello,\nI need a site." };
const sender = { name: "Safayat Hossen Alif", role: "Software Engineer", place: "Dhaka", github: "https://g.example", linkedin: "https://l.example", url: "https://site.example" };

test("the contact form reads good letters and names what is wrong with others", async () => {
  const { readLetter } = await import("../src/lib/contact.ts");
  assert.deepEqual(readLetter(letter), letter);
  assert.equal(readLetter({ ...letter, name: "Rahim\r\nBcc: x@y.com" }).name, "Rahim Bcc: x@y.com");
  assert.equal(readLetter({ ...letter, name: " " }), "name");
  for (const email of ["", "a@b", "a@b.com, c@d.com", "A <a@b.com>", "a@b.com\nBcc: c@d.com", ["a@b.com"], `${"a".repeat(65)}@b.com`]) assert.equal(readLetter({ ...letter, email }), "email");
  assert.equal(readLetter({ ...letter, topic: "Cheap pills" }), "topic");
  assert.equal(readLetter({ ...letter, message: "x".repeat(5001) }), "message");
  assert.equal(readLetter(null), "name");
});

test("the confirmation carries nothing a stranger could use, and both emails escape what they show", async () => {
  const { letterMail, confirmMail } = await import("../src/lib/mail.ts");
  const bad = { ...letter, name: "<b>Win</b> evil.com", message: '<img src=x onerror="a()"> http://evil.com' };
  const sent = confirmMail(bad, sender);
  for (const part of [sent.subject, sent.html, sent.text]) assert.doesNotMatch(part, /evil|onerror|<b>Win/);
  assert.match(sent.text, /^Hi there,/);
  const mine = letterMail(bad, sender);
  assert.doesNotMatch(mine.html, /<img src=x|<b>Win/);
  assert.match(mine.html, /&lt;img src=x/);
  assert.match(letterMail(letter, sender).html, /Hello,<br>I need a site\./);
});

test("the greeting uses one real first name or none", async () => {
  const { greetingName } = await import("../src/lib/contact.ts");
  for (const [name, hi] of [["Rahim Uddin", "Rahim"], ["Md. Karim", "Karim"], ["Dr Ana", "Ana"], ["সাফায়াত হোসেন", "সাফায়াত"], ["win.com now", ""], ["X", ""], ["$$$", ""], ["Md", ""]]) assert.equal(greetingName(name), hi, name);
});

test("a letter needs a pass that is a few seconds old and signed here", async () => {
  const { makePass, passIsGood } = await import("../src/lib/contact.ts");
  const at = 1_800_000_000_000, pass = makePass("k", at);
  assert.ok(passIsGood(pass, "k", at + 5000));
  assert.ok(!passIsGood(pass, "k", at + 1000));
  assert.ok(!passIsGood(pass, "k", at + 13 * 3_600_000));
  assert.ok(!passIsGood(pass, "other", at + 5000));
  for (const x of [undefined, "", ".", `${at}`, `${at - 60000}.${pass.split(".")[1]}`]) assert.ok(!passIsGood(x, "k", at + 5000));
});

test("one inbox gets one confirmation a day, and one visitor can't send many letters", async () => {
  const { confirmKey, letterKey, makeLimiter } = await import("../src/lib/contact.ts");
  assert.equal(confirmKey("R.ahim+a@gmail.com"), confirmKey("rahim@googlemail.com"));
  assert.notEqual(confirmKey("rahim@gmail.com"), confirmKey("karim@gmail.com"));
  assert.equal(letterKey(letter), letterKey({ ...letter }));
  assert.notEqual(letterKey(letter), letterKey({ ...letter, message: "Another" }));
  const full = makeLimiter({ perTenMinutes: 2, perDay: 3, everyone: 5 });
  const min = 60_000, a = "2001:db8:1:2:3::1", same = "2001:db8:1:2:9::9";
  assert.deepEqual([full(a, 0), full(same, 1), full(a, 2), full(a, 11 * min), full(a, 30 * min)], [false, false, true, false, true]);
  assert.deepEqual([full("1.1.1.1", 0), full("2.2.2.2", 0), full("3.3.3.3", 0)], [false, false, true]);
});

test("the mail key stays on the server", () => {
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => /\.tsx?$/.test(f));
  for (const f of files) {
    const code = read(`src/${f}`);
    if (/RESEND_API_KEY/.test(code)) assert.ok(["app/api/contact/route.api.ts", "data/privacy.ts"].includes(f), f);
    if (/^"use client"/.test(code)) assert.doesNotMatch(code, /lib\/(contact|mail)"|data\/privacy"/, f);
  }
  for (const name of ["edge", ...all(read("src/lib/mail.ts"), /picture\(s, "(\w+)"/g)]) assert.ok(existsSync(`${root}public/mail/${name}.gif`), name);
});

test("every picture says what it shows", () => {
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => f.endsWith(".tsx"));
  for (const f of files) {
    // the technology logos are hidden from screen readers and have their name beside them
    if (f.endsWith("TechLogo.tsx")) continue;
    for (const tag of read(`src/${f}`).match(/<img\b[\s\S]*?\/>/g) ?? []) assert.match(tag, /\balt=(\{|"[^"]+")/, `${f}: ${tag}`);
  }
  for (const line of projects.match(/cover: \{ kind: "image", src: .*/g)) assert.match(line, /alt: "[^"]{20,130}"/, line);
  assert.equal(all(projects, /cover: \{ kind: "image", src: .*alt: "([^"]+)"/g).length, new Set(all(projects, /cover: \{ kind: "image", src: .*alt: "([^"]+)"/g)).size);
});

test("search engines and AI assistants get the feed, the site map for them and the icons", () => {
  for (const f of ["src/app/feed.xml/route.ts", "src/app/llms.txt/route.ts", "public/favicon.ico", "public/apple-touch-icon.png"]) assert.ok(existsSync(root + f), f);
  // Search Console checks this file again and again, without it the site is no longer verified
  assert.equal(read("public/google8ca573f37315b6c9.html"), "google-site-verification: google8ca573f37315b6c9.html");
  // every icon named in the head is there, and each PNG is as large as the head says (Google wants more than 48 pixels)
  const icons = read("src/app/layout.tsx").match(/\{ url: "\/[^"]+", sizes: "[^"]+"/g).map((x) => x.match(/"\/([^"]+)", sizes: "([^"]+)"/).slice(1));
  assert.deepEqual(icons.map(([f]) => f), ["favicon.ico", "icon-96.png", "icon-192.png", "favicon.svg", "apple-touch-icon.png"]);
  for (const [f, sizes] of icons) {
    const b = readFileSync(`${root}public/${f}`);
    if (f.endsWith(".png")) assert.equal(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`, sizes, f);
  }
  assert.match(read("src/data/seo.ts"), /application\/rss\+xml/);
  for (const d of all(posts, /^ {4}published: "([^"]+)"/gm)) assert.match(d, /^20\d\d-\d\d(-\d\d)?$/);
});

test("the 3D scenes hold together: the name on one line and inside its picture, drawings with their holes filled", async () => {
  // these files import each other without an ending, as the site's build allows
  const { registerHooks } = await import("node:module");
  registerHooks({ resolve: (s, c, next) => (s.startsWith("./") && c.parentURL?.includes("/src/lib/gl/") && !s.endsWith(".ts") ? next(`${s}.ts`, c) : next(s, c)) });
  const { NameScene } = await import("../src/lib/gl/name-scene.ts");
  const { mul } = await import("../src/lib/gl/math.ts");
  for (const aspect of [6, 8.4]) {
    const s = new NameScene();
    s.step(1, 9, aspect);
    assert.equal(s.frame.parts.length, 17);
    assert.equal(new Set(s.frame.parts.map((p) => p.m[14].toFixed(3))).size, 1, "one line");
    const vp = mul(s.frame.proj, s.frame.view);
    for (const { mesh, m } of s.frame.parts) {
      const a = mul(vp, m);
      for (let i = 0; i < mesh.v.length; i += 7) {
        const [x, y, z] = mesh.v.slice(i, i + 3), w = a[3] * x + a[7] * y + a[11] * z + a[15];
        assert.ok(Math.abs((a[0] * x + a[4] * y + a[8] * z + a[12]) / w) < 1 && Math.abs((a[1] * x + a[5] * y + a[9] * z + a[13]) / w) < 1, `${aspect}: cut off`);
      }
    }
  }
  const { readPath, triangles, area } = await import("../src/lib/gl/svg-shape.ts");
  // arc flags may be written without spaces, and a shape cut into triangles keeps its size
  assert.deepEqual(readPath("M0 0a5 5 0 0110 0V8H0Z")[0].pts.at(-1).map(Math.round), [0, 8]);
  const cloud = readPath("M52 32 A11 11 0 0 1 56 11 A16 16 0 0 1 86 8 A14 14 0 0 1 98 32 Z")[0].pts.map(([x, y]) => [x, -y]);
  const rim = area(cloud) < 0 ? [...cloud].reverse() : cloud, cut = triangles(rim);
  let sum = 0;
  for (let i = 0; i < cut.length; i += 3) sum += area([rim[cut[i]], rim[cut[i + 1]], rim[cut[i + 2]]]);
  assert.ok(Math.abs(sum - area(rim)) < 0.5);
});

test("articles and projects open as Markdown, and pages still open as pages", async () => {
  const { default: config } = await import("../next.config.mjs");
  const { beforeFiles } = await config.rewrites();
  const to = (path, accept) => {
    const rule = beforeFiles.find((r) => {
      const re = new RegExp(`^${r.source.replace(/:\w+\(/g, "(")}$`);
      return re.test(path) && (r.has ?? []).every((h) => h.key === "accept" && new RegExp(`^${h.value}$`).test(accept));
    });
    return rule?.destination;
  };
  const browser = "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8";
  const tool = "text/markdown, text/html, */*";
  for (const p of [`/blog/${postSlugs[0]}`, `/projects/${projectSlugs[0]}`]) {
    assert.equal(to(p, browser), undefined);
    assert.equal(to(p, tool), "/md/:kind/:slug");
    assert.equal(to(`${p}.md`, browser), "/md/:kind/:slug");
  }
  assert.equal(to("/", browser), undefined);
  assert.equal(to("/", tool), "/llms.txt");
  for (const p of ["/blog", "/projects", "/about"]) assert.equal(to(p, tool), undefined, p);
});

test("fonts and other page files come from the site itself, as the privacy page says", () => {
  const files = readdirSync(`${root}src`, { recursive: true }).filter((f) => /\.(tsx|css)$/.test(f));
  for (const f of files) assert.doesNotMatch(read(`src/${f}`), /fonts\.(googleapis|gstatic)\.com|<(script|iframe|link)[^>]+(src|href)="https?:/, f);
});

test("a call: the pass is locked to our instructions, and nothing in the browser holds the key", async () => {
  const route = read("src/app/api/bot/call/route.api.ts");
  for (const x of ["uses: 1", "newSessionExpireTime", "expireTime", "systemInstruction", "aiFor(req)", "tooMany("]) assert.ok(route.includes(x), x);
  for (const f of ["src/lib/call.ts", "src/components/BotPhone.tsx", "public/robot-mic.js"]) assert.doesNotMatch(read(f), /GEMINI_|api[-_]?key/, f);
  // Bangla in the instructions makes the voice answer English callers in Bangla
  assert.doesNotMatch(read("src/lib/call-prompt.ts"), /[\u0980-\u09FF]/);
  assert.equal(read("src/lib/call-prompt.ts").match(/CALL_MINUTES = (\d+)/)[1], read("src/lib/call.ts").match(/const MINUTES = (\d+)/)[1]);
  assert.match(read("src/data/privacy.ts"), /id: "call"/);
});

test("a call is written down in the order it was said, also when the caller's words come late", async () => {
  const { addWords, base64, samples } = await import("../src/lib/call.ts");
  let l = addWords([], "bot", "Hi, ask me", false);
  l = addWords(l, "bot", " anything.", true);
  l = addWords(l, "user", "What did ", false);
  l = addWords(l, "bot", "Safayat built", false);
  l = addWords(l, "user", "he build?", true);
  l = addWords(l, "bot", " VectorWiz.", true);
  l = addWords(l, "user", "Thanks", false);
  assert.deepEqual(l.map((x) => `${x.role}: ${x.text}`), ["bot: Hi, ask me anything.", "user: What did he build?", "bot: Safayat built VectorWiz.", "user: Thanks"]);
  assert.deepEqual([...samples(base64(new Int16Array([0, 16384, -32768, -1]).buffer))], [0, 0.5, -1, -1 / 32768]);
});

test("on a call the robot hears people, not the room or itself, and links only what it named", async () => {
  const { ear, named } = await import("../src/lib/call.ts");
  const e = ear(), heard = [];
  // a second of room noise, a second of speech, a second of room noise, in pieces of 40 ms
  for (let i = 0; i < 75; i++) heard.push(e.hear(i >= 25 && i < 50 ? 0.08 : 0.004, i * 40));
  assert.ok(!heard.slice(0, 25).includes(true), "noise is not speech");
  assert.ok(heard.indexOf(true) <= 28 && heard.lastIndexOf(true) >= 50 && !heard.at(-1), String(heard));
  assert.ok(e.echo(0.01) && !e.echo(0.08));
  const pages = [{ name: "Pengu", href: "/projects/pengu" }, { name: "VectorWiz", href: "/projects/vectorwiz" }];
  assert.deepEqual(named("vectorwiz first, then Pengu.", pages).map((p) => p.name), ["Pengu", "VectorWiz"]);
  assert.deepEqual(named("Penguins", pages), []);
});

test("the microphone waits for a press on Call, and nobody gets a Call button that can't work", () => {
  const phone = read("src/components/BotPhone.tsx"), buddy = read("src/components/BotBuddy.tsx");
  assert.match(phone, /useState\(ring \? 1 : 0\)/);
  assert.match(phone, /if \(!round\) return;[\s\S]{0,200}startCall\(/);
  assert.match(phone, /callable !== false && \(\s*<button[^>]+key="call" disabled=\{!callable\}/);
  // only a button that says Call starts one at once
  assert.match(buddy, /useState<"pick" \| "call">\("pick"\)/);
  assert.equal(buddy.match(/setEnter\("call"\)/g).length, 1);
  assert.match(read("src/components/BotCall.tsx"), /bot:call[\s\S]+Call my robot/);
});

test("the robot's mouth stays inside its screen and closes to the drawn smile", () => {
  const code = read("src/components/BotPhone.tsx"), smile = code.match(/const SMILE = "([^"]+)"/)[1];
  assert.ok(read("src/components/Bot.tsx").includes(`className="b-smile" d="${smile}"`));
  const js = code.match(/export const lips = [\s\S]*?\n};/)[0].replace("export const lips =", "return").replace(/: number/g, "");
  const lips = new Function("SMILE", js)(smile);
  assert.equal(lips(0, 0.5), smile);
  for (const open of [0.1, 0.5, 1]) for (const wide of [0, 0.5, 1]) {
    const [x1, y, , top, x2, , , low] = lips(open, wide).match(/-?[\d.]+/g).map(Number);
    assert.ok(x1 >= 76 && x2 <= 124 && x2 - x1 >= 12, `${open} ${wide}: ${x1} to ${x2}`);
    // the curve reaches half way to its handle; the screen ends at 118, the eyes at 94
    assert.ok((y + low) / 2 <= 115 && (y + top) / 2 >= 96 && low > top, `${open} ${wide}`);
  }
});

test("the microphone piece makes 16 kHz sound from any rate, without losing or bending it", async () => {
  const vm = await import("node:vm");
  for (const rate of [8000, 16000, 44100, 48000]) {
    const out = [];
    let Mic;
    class AudioWorkletProcessor { port = { postMessage: (b) => out.push(...new Int16Array(b)) }; }
    vm.runInNewContext(read("public/robot-mic.js"), { AudioWorkletProcessor, registerProcessor: (_, c) => { Mic = c; }, sampleRate: rate, Int16Array, Math });
    const mic = new Mic();
    for (let i = 0; i < rate * 2; i += 128) mic.process([[Float32Array.from({ length: 128 }, (_, j) => 0.5 * Math.sin((2 * Math.PI * 440 * (i + j)) / rate))]]);
    mic.process([[]]);
    assert.ok(Math.abs(out.length - 32000) <= 700, `${rate}: ${out.length}`);
    const ups = out.filter((v, i) => i && v >= 0 && out[i - 1] < 0).length / (out.length / 16000);
    assert.ok(Math.abs(ups - 440) < 3, `${rate}: ${ups} Hz`);
    assert.ok(Math.max(...out) > 15000 && Math.max(...out) < 16800, `${rate}: loudness`);
  }
});

test("an article can be read aloud: every word is said, in pieces short enough for every browser", async () => {
  const { piecesOf, sayable, noteFor } = await import("../src/lib/listen.ts");
  const squash = (s) => s.replace(/[^\p{L}\p{N}]/gu, "");
  for (const f of readdirSync(`${root}src/content/blog`)) {
    const paragraphs = read(`src/content/blog/${f}`).split("\n").filter((l) => /^[A-Z*[]/.test(l));
    for (const p of paragraphs) {
      const pieces = piecesOf(p);
      for (const x of pieces) assert.ok(x.end - x.start <= 200, `${f}: ${p.slice(x.start, x.end)}`);
      assert.equal(squash(pieces.map((x) => p.slice(x.start, x.end)).join("")), squash(p), f);
    }
  }
  assert.equal(sayable("pass@k and pass^k use start_date"), "pass at k and pass to the power of k use start date");
  assert.equal(noteFor.table(["", "Unit test", "Eval"]), "There is a table on the page, with the columns Unit test and Eval.");
});

test("the robot and the article player share one voice", async () => {
  const spoken = [];
  let current = null;
  const synth = {
    speaking: false, pending: false,
    getVoices: () => [{ name: "Albert", lang: "en-US" }, { name: "Samantha", lang: "en-US" }],
    speak(u) { current = u; synth.speaking = true; spoken.push(u); },
    cancel() { current = null; synth.speaking = false; },
  };
  globalThis.window = { speechSynthesis: synth };
  globalThis.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
  try {
    const { say, hush, isSaying } = await import("../src/lib/voice.ts");
    let lost = 0, ended = 0;
    say("article", { lang: "en", text: "one", onLost: () => lost++, onEnd: () => ended++ });
    assert.equal(spoken[0].voice.name, "Samantha");
    say("robot", { lang: "en", text: "two" });
    assert.equal(lost, 1);
    spoken[0].onend(); // a late word from the voice that was stopped
    assert.equal(ended, 0);
    await new Promise((r) => setTimeout(r, 120));
    assert.equal(current.text, "two");
    hush("article");
    assert.ok(isSaying("robot") && synth.speaking);
    hush("robot");
    assert.ok(!synth.speaking);
  } finally {
    delete globalThis.window;
    delete globalThis.SpeechSynthesisUtterance;
  }
  for (const f of readdirSync(`${root}src`, { recursive: true }).filter((f) => /\.tsx?$/.test(f) && !f.endsWith("lib/voice.ts"))) {
    assert.doesNotMatch(read(`src/${f}`), /speechSynthesis\??\.(speak|cancel)|new SpeechSynthesisUtterance/, f);
  }
});

test("every service has its group, a 3D picture with its words and a still for browsers without WebGL", () => {
  const site = read("src/data/site.ts");
  const groups = all(site.slice(site.indexOf("SERVICE_GROUPS"), site.indexOf("SERVICES_FULL:")), /^ {2}\{ id: "([\w-]+)", name/gm);
  const rows = [...site.matchAll(/^ {2}\{ id: "([\w-]+)", group: "([\w-]+)", scene: "(\w+)"/gm)];
  const kinds = all(read("src/lib/stage3d/alts.ts"), /^ {2}(\w+): "[^"]{30,}"/gm);
  assert.ok(groups.length && rows.length);
  assert.deepEqual([...new Set(rows.map((r) => r[2]))], groups);
  // one page, so every address on it is used once; earlier group addresses still lead somewhere
  const ids = [...groups, ...rows.map((r) => r[1]), "main", "more-ai", "more-builds"];
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ["main", "more-ai", "more-builds"]) assert.ok(site.includes(`"${id}"`), id);
  assert.deepEqual(rows.map((r) => r[3]).sort(), [...kinds].sort());
  for (const k of kinds) assert.ok(existsSync(`${root}public/services/${k}.webp`), k);
});

test("without WebGL every service picture gives way to its still, not only the first", async () => {
  const src = read("src/components/Stage3D.tsx");
  assert.match(src, /onFail: \(\) => setFlat\(true\)/);
  assert.match(src, /\.catch\(\(\) => \{ if \(!gone\) setFlat\(true\); \}\)/);
  const stage = read("src/lib/stage3d/stage.ts");
  const start = stage.indexOf("constructor(private el: HTMLCanvasElement");
  // the check comes on every picture, before anything else is set up
  assert.match(stage.slice(start, start + 260), /boot\(\);\s+if \(broken\) throw/);
});

test("IndexNow gets the pages whose words changed, and its key is on the site", async () => {
  const { KEY, pageMarks, isMainBuild } = await import("./indexnow.mjs");
  const { SITE_URL } = await import("../src/data/site-url.mjs");
  const build = (VERCEL_ENV, host) => isMainBuild({ VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL: host });
  assert.ok(build("production", new URL(SITE_URL).host) && build("production", "safayat.me"));
  for (const [env, host] of [["preview", "safayat.me"], ["production", "safayathossenalif.me"], ["production", undefined], [undefined, undefined]]) assert.ok(!build(env, host), `${env} ${host}`);
  assert.equal(read(`public/${KEY}.txt`), KEY);
  const [a, b] = postSlugs, p = projectSlugs.at(-1);
  const folders = readdirSync(`${root}src/app`).filter((d) => existsSync(`${root}src/app/${d}/page.tsx`));
  const now = pageMarks(read, folders);
  // the same pages as the sitemap
  const { NAV } = await import("../src/data/site.ts").catch(() => ({}));
  const top = NAV ? NAV.map((n) => n.href) : all(read("src/data/site.ts").match(/NAV[^=]*= \[([\s\S]*?)\];/)[1], /href: "([^"]+)"/g);
  assert.deepEqual(Object.keys(now).sort(), [...top, "/privacy", ...postSlugs.map((s) => `/blog/${s}`), ...projectSlugs.map((s) => `/projects/${s}`)].sort());
  const news = (file, change) => {
    const then = pageMarks((f) => (f === file ? change(read(f)) : read(f)), folders);
    return Object.keys(now).filter((k) => now[k] !== then[k]).sort();
  };
  const touch = (slug) => (text) => text.replace(`slug: "${slug}",\n`, `$&    was: 1,\n`);
  assert.deepEqual(news("src/data/posts.ts", touch(a)), ["/blog", `/blog/${a}`]);
  assert.deepEqual(news("src/data/projects.ts", touch(p)), ["/projects", `/projects/${p}`]);
  assert.deepEqual(news(`src/content/blog/${b}.ts`, (t) => `${t} `), [`/blog/${b}`]);
  assert.deepEqual(news("src/data/details.ts", (t) => t.replace(/^ {2}gigaverse: \{$/m, "$&\n    was: 1,")), ["/projects/gigaverse"]);
});

test("3D scenes read a colour however the build writes it", async () => {
  const { registerHooks } = await import("node:module");
  registerHooks({ resolve: (s, c, next) => (s.startsWith("./") && c.parentURL?.includes("/src/lib/gl/") && !s.endsWith(".ts") ? next(`${s}.ts`, c) : next(s, c)) });
  const { hex } = await import("../src/lib/gl/palette.ts");
  const same = (a, b) => hex(a).forEach((v, k) => assert.ok(Math.abs(v - hex(b)[k]) < 1e-9, `${a} is not ${b}`));
  same("#fff", "#FFFFFF");
  same("#ffff", "#ffffff");
  same(" #1a7f4eff", "#1A7F4E");
  same("rgb(26, 127, 78)", "#1a7f4e");
  assert.ok(hex("#fff").every((v) => v === 1));
});

test("the 3D cartoon is whole: no broken points, inside its picture, eyes and all", async () => {
  const { ToonScene, loadToon } = await import("../src/lib/gl/toon.ts");
  for (const pose of ["stand", "wave"]) {
    const s = new ToonScene({ l: -238, t: -18, w: 475, h: 618 }, pose, await loadToon(pose));
    s.step(1, 0.016, [0, 0], false);
    assert.ok(s.frame.parts.length > 25);
    let tris = 0;
    for (const { mesh } of s.frame.parts) {
      assert.ok(mesh.v.every(Number.isFinite), pose);
      tris += mesh.i.length / 3;
    }
    assert.ok(tris < 45000, `${tris} triangles are too many for a phone`);
  }
});
