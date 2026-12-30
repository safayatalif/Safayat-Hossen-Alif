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
  assert.match(read("src/data/seo.ts"), /application\/rss\+xml/);
  for (const d of all(posts, /^ {4}published: "([^"]+)"/gm)) assert.match(d, /^20\d\d-\d\d(-\d\d)?$/);
});

test("the 3D scenes hold together: closed name, seven objects, nothing outside the picture", async () => {
  // these files import each other without an ending, as the site's build allows
  const { registerHooks } = await import("node:module");
  registerHooks({ resolve: (s, c, next) => (s.startsWith("./") && c.parentURL?.includes("/src/lib/gl/") ? next(`${s}.ts`, c) : next(s, c)) });
  const { NameScene } = await import("../src/lib/gl/name-scene.ts");
  const { Journey } = await import("../src/lib/gl/journey.ts");
  const { mul } = await import("../src/lib/gl/math.ts");
  for (const [layout, aspect] of [["wide", 3.4], ["wide", 4.4], ["tall", 1.5]]) {
    const s = new NameScene(layout);
    s.step(0, 9, aspect);
    assert.ok(s.frame.parts.slice(0, 17).every((p) => p.hidden), "letters start out of sight");
    s.step(1, 9, aspect);
    assert.equal(s.frame.parts.filter((p) => !p.hidden).length, 19); // 17 letters, the dot, the plane
    const vp = mul(s.frame.proj, s.frame.view);
    for (const { mesh, m } of s.frame.parts) {
      const a = mul(vp, m);
      for (let i = 0; i < mesh.v.length; i += 7) {
        const [x, y, z] = mesh.v.slice(i, i + 3), w = a[3] * x + a[7] * y + a[11] * z + a[15];
        assert.ok(Math.abs((a[0] * x + a[4] * y + a[8] * z + a[12]) / w) < 1 && Math.abs((a[1] * x + a[5] * y + a[9] * z + a[13]) / w) < 1, `${layout} ${aspect}: cut off`);
      }
    }
  }
  const j = new Journey();
  let made = 0;
  while (j.prepare()) made++;
  assert.equal(made, 7);
});
