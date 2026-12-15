"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS_SORTED as PROJECTS, PROJECT_CATEGORIES, hasImage } from "@/data/projects";
import { Icon } from "./icons";

/**
 * Editorial project index: one row per project (number, big title, category, tags)
 * with a floating screenshot that follows the hover on desktop and a small thumbnail on phones.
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
      <div className="proj-grid rows">
        {list.map((p, i) => (
          <div className="tilt prow-w" key={p.slug} style={{ ["--i" as string]: i }}>
            <Link href={`/projects/${p.slug}`} className={`pcard prow${hasImage(p) ? " has-img" : ""}`} data-cat={p.category} data-live={p.live ? "1" : undefined}>
              <span className="prow-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="prow-main">
                <span className="prow-t">
                  {p.title}
                  {p.live && <span className="prow-live"><span className="livedot" /> live</span>}
                </span>
                <span className="prow-meta">{p.cat} · {p.year}</span>
              </span>
              <span className="prow-tags">
                {p.tags.slice(0, 3).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </span>
              <span className="prow-go"><Icon name="arrowUpRight" /></span>
              {hasImage(p) && (
                <span className="prow-shot" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover.src as string} alt="" loading="lazy" />
                </span>
              )}
            </Link>
          </div>
        ))}
      </div>
    </>
  );
}
