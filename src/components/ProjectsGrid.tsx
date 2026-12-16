"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS_SORTED as PROJECTS, PROJECT_CATEGORIES, builtAtGigabit, GIGABIT_LABEL } from "@/data/projects";
import { Media } from "./Media";
import { Icon } from "./icons";

/**
 * Image-led project gallery: a big screenshot for every project in a staggered two-column layout,
 * with the title and details under the picture (never on top of it).
 * The class names (.proj-grid > .tilt > .pcard[data-cat][data-live]) are kept for the filter script.
 */
export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const list = PROJECTS.filter((p) => filter === "All" || (filter === "Live" ? p.live : p.category === filter));

  return (
    <>
      <div className="filters">
        {PROJECT_CATEGORIES.map((c) => (
          <button key={c} data-cat={c} className={`filt${filter === c ? " on" : ""}`} onClick={() => setFilter(c)}>
            {c === "Live" && <span className="livedot" style={{ marginRight: 7 }} />}
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="empty">No projects here yet.</p>}
      <div className="proj-grid gal">
        {list.map((p, i) => (
          <div className="tilt pg-w" key={p.slug} style={{ ["--i" as string]: i }}>
            <Link href={`/projects/${p.slug}`} className="pcard pg" data-cat={p.category} data-live={p.live ? "1" : undefined}>
              <span className="pg-shot">
                <Media media={p.cover} alt={`${p.title} screenshot`} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.cat }} />
                <span className="pg-go"><Icon name="arrowUpRight" /></span>
              </span>
              <span className="pg-info">
                <span className="pg-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="pg-main">
                  <span className="pg-t">
                    {p.title}
                    {p.live && <span className="prow-live"><span className="livedot" /> live</span>}
                  </span>
                  <span className="pg-meta">{p.cat} · {p.year}</span>
                  {builtAtGigabit(p) && <span className="gb-tag gb-tag-soft">{GIGABIT_LABEL}</span>}
                </span>
              </span>
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
