"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, PROJECT_CATEGORIES, ORGS, type Org } from "@/data/projects";
import { Media } from "./Media";
import { Tilt } from "./Tilt";
import { Icon } from "./icons";

export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const [org, setOrg] = useState<Org | "All">("All");
  const list = PROJECTS.filter((p) => (filter === "All" || p.category === filter) && (org === "All" || p.org === org));

  return (
    <>
      <div className="filters">
        <button data-org="All" className={`filt${org === "All" ? " on" : ""}`} onClick={() => setOrg("All")}>All work</button>
        {ORGS.map((o) => (
          <button key={o.org} data-org={o.org} className={`filt${org === o.org ? " on" : ""}`} onClick={() => setOrg(o.org)}>
            {o.title} <span className="fcount">{PROJECTS.filter((p) => p.org === o.org).length}</span>
          </button>
        ))}
      </div>
      <div className="filters sub">
        {PROJECT_CATEGORIES.map((c) => (
          <button key={c} data-cat={c} className={`filt sm${filter === c ? " on" : ""}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="empty">No projects match these filters yet.</p>}
      <div className="proj-grid">
        {list.map((p) => (
          <Tilt key={p.slug}>
            <Link data-org={p.org} data-cat={p.category} className="card pcard" href={`/projects/${p.slug}`}>
              <Media media={p.cover} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.owner }} />
              <div className="pbody">
                <div className="pmeta">
                  <span className="porg">{p.owner}</span>
                  {p.commits ? <span className="pcommits"><Icon name="gitBranch" /> {p.commits.toLocaleString("en-US")} commits</span> : null}
                </div>
                <div className="pcat">{p.cat}</div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <span className="plink">View case study <Icon name="arrowUpRight" /></span>
              </div>
            </Link>
          </Tilt>
        ))}
      </div>
    </>
  );
}
