import { PAGE_META } from "@/data/meta";
import { POSTS } from "@/data/posts";
import { PROJECTS_SORTED } from "@/data/projects";
import { SITE_URL } from "@/data/seo";
import { EDUCATION, EXPERIENCE, NAV, SERVICE_MAP, SITE } from "@/data/site";

export const dynamic = "force-static";

const link = (name: string, path: string, about: string) => `- [${name}](${SITE_URL}${path}): ${about}`;
const pageKey = (href: string) => (href === "/" ? "home" : href.slice(1)) as keyof typeof PAGE_META;

/** A plain map of the site for AI assistants (llmstxt.org). It is built from the same data as the pages, so the two always agree. */
export function GET() {
  const body = `# ${SITE.name}

> ${SITE.bio}

The project and article links below open plain Markdown. Without .md, the same address opens the page.

- Role: ${SITE.role}
- Based in: ${SITE.shortLocation}, working worldwide
- Contact: ${SITE_URL}/contact
- GitHub: ${SITE.github}
- LinkedIn: ${SITE.linkedin}

## Pages

${NAV.map((n) => link(n.label, n.href === "/" ? "" : n.href, PAGE_META[pageKey(n.href)].description)).join("\n")}

## Experience

${EXPERIENCE.map((e) => `- ${e.role}, ${e.company} (${e.period}): ${e.brief.join("; ")}.`).join("\n")}

## Education

${EDUCATION.map((e) => `- ${e.title}, ${e.sub} (${e.stage})`).join("\n")}

## Services

${SERVICE_MAP.map((g) => `### ${g.name}\n\n${g.items.map((s) => link(s.title, `/services#${s.id}`, `${s.desc} (${s.points.join(", ")})`)).join("\n")}`).join("\n\n")}

## Projects

${PROJECTS_SORTED.map((p) => link(p.title, `/projects/${p.slug}.md`, p.excerpt)).join("\n")}

## Articles

${POSTS.map((p) => link(p.title, `/blog/${p.slug}.md`, p.answer)).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
