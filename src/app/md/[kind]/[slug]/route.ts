import { DETAILS } from "@/data/details";
import { POSTS, getPost } from "@/data/posts";
import { PROJECTS, getProject } from "@/data/projects";
import { SITE_URL } from "@/data/seo";
import { postMarkdown, projectMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...POSTS.map((p) => ({ kind: "blog", slug: p.slug })), ...PROJECTS.map((p) => ({ kind: "projects", slug: p.slug }))];
}

/** Opened as /blog/<slug>.md and /projects/<slug>.md (see the rewrites in next.config.mjs). */
export async function GET(_: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  const post = kind === "blog" ? getPost(slug) : undefined;
  const project = kind === "projects" ? getProject(slug) : undefined;
  const text = post ? postMarkdown(post) : project ? projectMarkdown(project, DETAILS[slug]) : undefined;
  if (!text) return new Response("Not found", { status: 404 });
  return new Response(text, {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      // search engines count this copy as the page itself, not as a second page
      link: `<${SITE_URL}/${kind}/${slug}>; rel="canonical"`,
    },
  });
}
