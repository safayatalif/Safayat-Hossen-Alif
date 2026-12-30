// Tells Bing and the other IndexNow search engines which pages changed (indexnow.org). Google does not take part.
// `npm run build` runs it at the end. It acts only in Vercel's production build of the main address, where a new version
// goes live moments later, and it never stops a build.
// /indexnow.json is its memory: what it sent last, and a mark for the words of every page. The next build compares with it,
// so a skipped or failed build loses nothing.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { SITE_URL } from "../src/data/site-url.mjs";

/** Not a secret: search engines read the same key at /<key>.txt to see that the site itself is asking. */
export const KEY = "95e50cb6f941303c567d68ff76e1b551";

const LIST = /^ {4}slug: "([\w-]+)"/m;
const DETAIL = /^ {2}"?([\w-]+)"?: \{$/m;

/** slug -> its text in a data file, up to the line that closes the list */
function entries(text, start) {
  const parts = text.split(start);
  const out = {};
  for (let i = 1; i < parts.length; i += 2) out[parts[i]] = parts[i + 1].split(/^(?:\];|\};)/m)[0];
  return out;
}

/** address -> a mark that changes when the words of that page change. A new look alone is no news for a search engine. */
export function pageMarks(read, folders) {
  const posts = entries(read("src/data/posts.ts"), LIST);
  const projects = entries(read("src/data/projects.ts"), LIST);
  const details = entries(read("src/data/details.ts"), DETAIL);
  const words = { "/": [read("src/data/site.ts")] };
  for (const f of folders) words[`/${f}`] = [read("src/data/site.ts")];
  Object.assign(words, { "/blog": Object.values(posts), "/projects": Object.values(projects), "/tech": [read("src/data/tech.ts")], "/privacy": [read("src/data/privacy.ts")] });
  for (const [slug, text] of Object.entries(posts)) words[`/blog/${slug}`] = [text, read(`src/content/blog/${slug}.ts`)];
  for (const [slug, text] of Object.entries(projects)) words[`/projects/${slug}`] = [text, details[slug], slug === "h360-hospital-erp" ? read("src/data/h360.ts") : ""];
  return Object.fromEntries(Object.entries(words).map(([path, texts]) => [path, createHash("sha256").update(texts.join("\n")).digest("hex").slice(0, 12)]));
}

const get = async (path) => {
  const res = await fetch(SITE_URL + path, { cache: "no-store", signal: AbortSignal.timeout(15_000) });
  return res.ok ? res.json().catch(() => ({})) : {};
};

async function send(marks, before) {
  const paths = Object.keys(marks).filter((p) => marks[p] !== before[p]);
  if (!paths.length) return { answer: "No page changed its words", sent: [], marks };
  const urlList = paths.map((p) => (p === "/" ? SITE_URL : SITE_URL + p));
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation: `${SITE_URL}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15_000),
  });
  // 200: taken, 202: taken, the key is still being checked, anything else: refused, and the next build tries again
  if (!res.ok) return { answer: res.status, why: (await res.text()).slice(0, 300), sent: [], marks: before };
  return { answer: res.status, sent: urlList, marks };
}

/** Vercel names the shortest address of the project, so the www may be missing. The second Vercel project builds the same code and sends nothing. */
export const isMainBuild = (env) => env.VERCEL_ENV === "production" && [SITE_URL, SITE_URL.replace("//www.", "//")].includes(`https://${env.VERCEL_PROJECT_PRODUCTION_URL}`);

if (process.argv[1]?.endsWith("indexnow.mjs") && isMainBuild(process.env)) {
  let before = {};
  let result;
  try {
    before = (await get("/indexnow.json")).marks ?? {};
    const folders = readdirSync("src/app").filter((d) => existsSync(`src/app/${d}/page.tsx`));
    result = await send(pageMarks((f) => readFileSync(f, "utf8"), folders), before);
  } catch (e) {
    result = { answer: "Failed", why: String(e.message).slice(0, 300), sent: [], marks: before };
  }
  writeFileSync("public/indexnow.json", JSON.stringify({ at: new Date().toISOString(), ...result }, null, 2));
  console.log(`IndexNow: ${result.sent.length} addresses, answer ${result.answer}`);
}
