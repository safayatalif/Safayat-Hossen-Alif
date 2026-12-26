import type { MetadataRoute } from "next";
import { NAV } from "@/data/site";
import { PROJECTS } from "@/data/projects";
import { POSTS } from "@/data/posts";
import { SITE_URL } from "@/data/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...NAV.map((n) => n.href), ...PROJECTS.map((p) => `/projects/${p.slug}`), "/privacy"];
  return [
    ...paths.map((p) => ({ url: p === "/" ? SITE_URL : `${SITE_URL}${p}` })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updated })),
  ];
}
