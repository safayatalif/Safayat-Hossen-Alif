import Link from "next/link";
import { CoverArt } from "./CoverArt";
import { Icon } from "./icons";
import type { Post } from "@/data/posts";

/** One article in a list: picture, title and facts on the page background, no box. */
export function PostRow({ p, big = false }: { p: Post; big?: boolean }) {
  const H = big ? "h2" : "h3";
  return (
    <Link className={`post${big ? " post-big" : ""}`} href={`/blog/${p.slug}`}>
      <div className="post-art" aria-hidden="true">
        <CoverArt title={p.title} tags={[p.category, p.read]} />
        <span className="post-go"><Icon name="arrowUpRight" /></span>
      </div>
      <div className="post-in">
        <span className="post-meta">{p.category} · {p.read} read · {p.date}</span>
        <H className="post-t">{p.title}</H>
        <p className="post-x">{p.excerpt}</p>
      </div>
    </Link>
  );
}
