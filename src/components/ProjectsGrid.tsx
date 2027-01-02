"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS_SORTED as PROJECTS, PROJECT_CATEGORIES, orgLabel } from "@/data/projects";
import { Media } from "./Media";
import { Icon } from "./icons";

/**
 * Image-led project gallery: a big screenshot for every project in a staggered two-column layout,
 * with the title and details under the picture.
 */
export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const list = PROJECTS.filter((p) => filter === "All" || (filter === "Live" ? p.live : p.category === filter));

  return (
    <>
      <div className="filters">
        {PROJECT_CATEGORIES.map((c) => (
          <button key={c} className={`filt${filter === c ? " on" : ""}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="empty">No projects here yet.</p>}
      <div className="proj-grid gal">
        {list.map((p, i) => (
          <div className="tilt pg-w" key={p.slug} style={{ ["--i" as string]: i }}>
            <Link href={`/projects/${p.slug}`} className="pcard pg">
              <span className="pg-shot">
                <Media media={p.cover} alt={p.cover.alt} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.cat }} />
                <span className="pg-go"><Icon name="arrowUpRight" /></span>
              </span>
              <div className="pg-info">
                <div className="pg-main">
                  <div className="pg-t">
                    <h2>{p.title}</h2>
                    {p.live && <span className="prow-live">Live</span>}
                  </div>
                  <span className="pg-meta">{p.year ? `${p.cat} · ${p.year}` : p.cat}</span>
                  {orgLabel(p) && <span className="gb-tag gb-tag-soft">{orgLabel(p)}</span>}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
