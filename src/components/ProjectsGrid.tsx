"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS_SORTED as PROJECTS, PROJECT_CATEGORIES, hostOf } from "@/data/projects";
import { Media } from "./Media";
import { Tilt } from "./Tilt";
import { Icon } from "./icons";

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
      <div className="proj-grid">
        {list.map((p) => (
          <Tilt key={p.slug}>
            <div className="card pcard" data-cat={p.category} data-live={p.live ? "1" : undefined}>
              <Link href={`/projects/${p.slug}`} className="pcard-media" aria-label={p.title}>
                <Media media={p.cover} alt={`${p.title} home page`} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.cat }} />
                {p.live && <span className="live-pill"><span className="livedot" /> Live</span>}
              </Link>
              <div className="pbody">
                <div className="pcat">{p.cat} · {p.year}</div>
                <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.excerpt}</p>
                <div className="pcard-foot">
                  <Link className="plink" href={`/projects/${p.slug}`}>Details <Icon name="arrowUpRight" /></Link>
                  {p.link && (
                    <a className="plink ext" href={p.link} target="_blank" rel="noopener noreferrer">
                      {hostOf(p.link)} <Icon name="externalLink" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
    </>
  );
}
