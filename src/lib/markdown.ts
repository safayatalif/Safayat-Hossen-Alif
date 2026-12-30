import type { Detail } from "@/data/details";
import type { Post } from "@/data/posts";
import { orgLabel, type Project } from "@/data/projects";
import { SITE_URL } from "@/data/seo";
import { SITE } from "@/data/site";
import { getTech } from "@/data/tech";
import type { Block } from "./article";

/** Articles and projects as plain Markdown, for AI tools that ask for the text without the page around it. */

const full = (s: string) => s.replace(/\]\(\//g, `](${SITE_URL}/`);
const row = (cells: string[]) => `| ${cells.join(" | ")} |`;
const list = (items: string[]) => items.map((x) => `- ${x}`).join("\n");

function block(b: Block): string {
  switch (b.t) {
    case "h2": return `## ${b.text}`;
    case "h3": return `### ${b.text}`;
    case "ul": return list(b.items);
    case "ol": return b.items.map((x, i) => `${i + 1}. ${x}`).join("\n");
    case "quote": return `> ${b.text}`;
    case "code": return `~~~${b.lang}\n${b.code}\n~~~`;
    case "table": return [row(b.head), row(b.head.map(() => "---")), ...b.rows.map(row)].join("\n");
    // the drawings show what the text beside them says
    case "draw": return "";
    default: return b.text;
  }
}

const join = (parts: string[]) => `${parts.filter(Boolean).join("\n\n")}\n`;

export const postMarkdown = (p: Post) =>
  join([
    `# ${p.title}`,
    `By ${SITE.name}, ${SITE.role}. Published ${p.published}, updated ${p.updated}.\nPage: ${SITE_URL}/blog/${p.slug}`,
    `**Short answer:** ${full(p.answer)}`,
    // code stays as it is, everything else gets whole addresses
    ...p.content.map((b) => (b.t === "code" ? block(b) : full(block(b)))),
    "## Common questions",
    ...p.faq.map((f) => `### ${f.q}\n\n${full(f.a)}`),
    p.sources.length ? `## Sources\n\n${list(p.sources.map((s) => `[${s.title}](${s.url})`))}` : "",
  ]);

export const projectMarkdown = (p: Project, d: Detail) =>
  join([
    `# ${p.title}: ${p.cat}`,
    p.excerpt,
    list([
      `My role: ${p.role}`,
      ...(p.year ? [`Year: ${p.year}`] : []),
      ...(orgLabel(p) ? [orgLabel(p) as string] : []),
      ...(p.link ? [`${p.live ? "Live at" : "Online at"}: ${p.link}`] : []),
      ...(p.repo ? [`Source code: ${p.repo}`] : []),
      `Built with: ${p.tech.flatMap((s) => getTech(s)?.name ?? []).join(", ")}`,
      `Page: ${SITE_URL}/projects/${p.slug}`,
    ]),
    `## What it is\n\n${d.what}`,
    `## Who it is for\n\n${d.who}`,
    `## The problem\n\n${d.problem}`,
    `## ${d.route}\n\n${d.steps.map((s, i) => `${i + 1}. **${s.t}:** ${s.d}`).join("\n")}`,
    d.modules
      ? `## Every department, every module\n\n${d.modules.map((x) => `### ${x.name}\n\n${list(x.modules.map((m) => `**${m.t}:** ${m.d}`))}`).join("\n\n")}`
      : `## What you find in it\n\n${list(d.inside.map((x) => `**${x.t}:** ${x.d}`))}`,
    `## ${orgLabel(p)?.includes("Rizqara") ? "What we built" : "What I did"}\n\n${d.mine}\n\n${list(p.features)}`,
  ]);
