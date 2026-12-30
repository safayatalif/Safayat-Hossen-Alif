import type { MetadataRoute } from "next";
import { NAV } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { POSTS } from "@/data/posts";
import { DETAILS } from "@/data/details";
import { SITE_URL, ogImage } from "@/data/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAV.map((n) => n.href), "/privacy"];
  const pictures = (list: (string | undefined)[]) => [...new Set(list)].flatMap((src) => (src ? [`${SITE_URL}${src}`] : []));
  return [
    ...paths.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` })),
    ...PROJECTS.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, images: pictures([p.cover.src, ...DETAILS[p.slug].shots.map((s) => s.src)]) })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated, images: pictures([ogImage(`post-${p.slug}`)]) })),
  ];
}
