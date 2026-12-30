// Tells Bing and the other IndexNow search engines which pages changed (indexnow.org). Google does not take part.
// `npm run build` runs it at the end. It acts only in Vercel's production build of the main address, where a new version
// goes live moments later, and it never stops a build. What it sent last is at /indexnow.json.
// A change to this file sends every page again.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { SITE_URL } from "../src/data/site-url.mjs";

/** Not a secret: search engines read the same key at /<key>.txt to see that the site itself is asking. */
export const KEY = "95e50cb6f941303c567d68ff76e1b551";

const POST = /^ {4}slug: "([\w-]+)"/m;
const DETAIL = /^ {2}"?([\w-]+)"?: \{$/m;

/** slug -> its text in a data file, up to the line that closes the list */
function entries(text, start) {
  const parts = text.split(new RegExp(start.source, "m"));
  const out = new Map();
  for (let i = 1; i < parts.length; i += 2) out.set(parts[i], parts[i + 1].split(/^(?:\];|\};)/m)[0]);
  return out;
}

const changedEntries = (before, after, start) => {
  const old = entries(before, start);
  return [...entries(after, start)].filter(([slug, text]) => old.get(slug) !== text).map(([slug]) => slug);
};

/** The pages whose words changed. A new look alone is no news for a search engine. `read(side, file)` gives a file before or after. */
export function changedPages(files, read) {
  const pages = new Set();
  const list = (file, start, dir) => changedEntries(read("before", file), read("after", file), start).forEach((s) => pages.add(`${dir}/${s}`));
  for (const f of files) {
    const article = f.match(/^src\/content\/blog\/([\w-]+)\.ts$/);
    const page = f.match(/^src\/app\/(?:([\w-]+)\/)?page\.tsx$/);
    if (article) pages.add(`/blog/${article[1]}`);
    else if (page) pages.add(`/${page[1] ?? ""}`);
    else if (f === "src/data/posts.ts") list(f, POST, "/blog");
    else if (f === "src/data/projects.ts") list(f, POST, "/projects");
    else if (f === "src/data/details.ts") list(f, DETAIL, "/projects");
    else if (f === "src/data/h360.ts") pages.add("/projects/h360-hospital-erp");
    else if (f === "src/data/privacy.ts") pages.add("/privacy");
    else if (f === "src/data/tech.ts") pages.add("/tech");
    else if (f === "src/data/site.ts") ["/", "/about", "/experience", "/services", "/contact"].forEach((p) => pages.add(p));
  }
  for (const dir of ["/blog", "/projects"]) if ([...pages].some((p) => p.startsWith(`${dir}/`))) pages.add(dir);
  return [...pages];
}

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const show = (rev, file) => {
  try {
    return git("show", `${rev}:${file}`);
  } catch {
    return ""; // the file is new or gone on this side
  }
};

async function send() {
  const files = git("diff", "--name-only", "HEAD^1", "HEAD").split("\n").filter(Boolean);
  const all = files.includes("scripts/indexnow.mjs");
  const pages = changedPages(files, (side, f) => show(side === "before" ? "HEAD^1" : "HEAD", f)).map((p) => (p === "/" ? SITE_URL : SITE_URL + p));
  // the sitemap of the version that was just built, so a new page is in it
  const known = [...readFileSync(".next/server/app/sitemap.xml.body", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urlList = all ? known : known.filter((u) => pages.includes(u));
  if (!urlList.length) return { sent: [], answer: "No page changed its words" };
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15_000),
  });
  // 200: taken, 202: taken, the key is still being checked, anything else: refused
  return { sent: urlList, answer: res.status, ...(res.ok ? {} : { why: (await res.text()).slice(0, 300) }) };
}

/** Vercel names the shortest address of the project, so the www may be missing. The second Vercel project builds the same code and sends nothing. */
export const isMainBuild = (env) => env.VERCEL_ENV === "production" && [SITE_URL, SITE_URL.replace("//www.", "//")].includes(`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);

if (process.argv[1]?.endsWith("indexnow.mjs") && isMainBuild(process.env)) {
  const result = await send().catch((e) => ({ sent: [], answer: "Failed", why: String(e.message).slice(0, 300) }));
  writeFileSync("public/indexnow.json", JSON.stringify({ at: new Date().toISOString(), ...result }, null, 2));
  console.log(`IndexNow: ${result.sent.length} addresses, answer ${result.answer}`);
}
