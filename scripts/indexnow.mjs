// Tells Bing and the other IndexNow search engines which pages changed (indexnow.org). Google does not take part.
//   node scripts/indexnow.mjs --all        every page in the live sitemap
//   node scripts/indexnow.mjs <commit>     the pages that commit changed on main
// .github/workflows/indexnow.yml runs it when a deploy of main is live. Add --dry to only print the list.
import { execFileSync } from "node:child_process";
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

async function main() {
  const dry = process.argv.includes("--dry");
  const arg = process.argv.slice(2).find((a) => a !== "--dry");
  if (!arg) throw new Error("Give a commit or --all");
  let all = arg === "--all";
  let pages = [];
  if (!all) {
    // only commits main itself moved to, so a preview of a branch sends nothing
    if (!git("rev-list", "--first-parent", "origin/main").split("\n").includes(arg)) return console.log("Not a deploy of main, nothing to send");
    const files = git("diff", "--name-only", `${arg}^1`, arg).split("\n").filter(Boolean);
    // the first deploy with this key introduces the whole site
    all = files.includes(`public/${KEY}.txt`);
    pages = changedPages(files, (side, f) => show(side === "before" ? `${arg}^1` : arg, f));
  }
  if (!all && !pages.length) return console.log("No page changed its words, nothing to send");
  const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  const live = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const wanted = pages.map((p) => (p === "/" ? SITE_URL : SITE_URL + p));
  const urlList = all ? live : live.filter((u) => wanted.includes(u));
  console.log(urlList.join("\n"));
  if (dry || !urlList.length) return;
  const keyLocation = `${SITE_URL}/${KEY}.txt`;
  if ((await (await fetch(keyLocation)).text()).trim() !== KEY) throw new Error("The key file is not live yet");
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, keyLocation, urlList }),
  });
  // 200: taken, 202: taken, the key is still being checked
  if (res.status !== 200 && res.status !== 202) throw new Error(`IndexNow answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
  console.log(`::notice title=IndexNow::Sent ${urlList.length} addresses, answer ${res.status}`);
}

if (import.meta.main ?? process.argv[1]?.endsWith("indexnow.mjs")) await main();
