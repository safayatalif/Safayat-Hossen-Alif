import { PAGE_META } from "@/data/meta";
import { POSTS } from "@/data/posts";
import { SITE_URL } from "@/data/seo";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

/** The articles as an RSS feed, for readers and for search engines that look for new posts. */
export function GET() {
  const items = POSTS.map((p) => {
    const url = `${SITE_URL}/blog/${p.slug}`;
    return [
      "<item>",
      `<title>${xml(p.title)}</title>`,
      `<link>${url}</link>`,
      `<guid isPermaLink="true">${url}</guid>`,
      `<description>${xml(p.answer)}</description>`,
      `<category>${xml(p.category)}</category>`,
      // older articles only have a month, and a feed date needs the day
      ...(p.published.length === 10 ? [`<pubDate>${day(p.published)}</pubDate>`] : []),
      "</item>",
    ].join("");
  });
  const newest = POSTS.map((p) => p.updated).sort().at(-1)!;
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${xml(SITE.name)}: articles</title>
<link>${SITE_URL}/blog</link>
<description>${xml(PAGE_META.blog.description)}</description>
<language>en</language>
<lastBuildDate>${day(newest)}</lastBuildDate>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items.join("\n")}
</channel></rss>
`;
  return new Response(body, { headers: { "content-type": "application/rss+xml; charset=utf-8" } });
}
