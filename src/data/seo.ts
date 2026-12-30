import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "./site";
import { SITE_URL } from "./site-url.mjs";

export { SITE_URL };

/** Share images live in public/og (made by scripts/make-og.py). A page without its own image uses the default one. */
export function ogImage(key: string) {
  const file = `/og/${key}.jpg`;
  return existsSync(join(process.cwd(), "public", file)) ? file : "/og/home.jpg";
}

/** Title, description, canonical link and share preview for one page. */
export function pageMeta({
  title,
  description,
  path,
  image,
  absolute = false,
  article,
  markdown = false,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  /** use the title as it is, without the name added after it */
  absolute?: boolean;
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
  /** the same address with .md gives this page as plain Markdown */
  markdown?: boolean;
}): Metadata {
  // the name goes after the title only when the whole title still fits in a search result (60 characters)
  const withName = `${title} · ${SITE.name}`;
  const full = absolute || withName.length > 60 ? title : withName;
  const shareTitle = full;
  const images = [{ url: ogImage(image), width: 1200, height: 630, alt: shareTitle }];
  return {
    title: { absolute: full },
    description,
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": [{ url: "/feed.xml", title: `${SITE.name}: articles` }],
        ...(markdown ? { "text/markdown": `${path}.md` } : {}),
      },
    },
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_US",
      images,
      ...(article ? { type: "article" as const, authors: [`${SITE_URL}/about`], ...article } : { type: "website" as const }),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [images[0].url] },
  };
}
