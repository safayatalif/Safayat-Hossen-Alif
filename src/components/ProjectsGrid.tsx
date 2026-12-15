"use client";

import { useState } from "react";
import Link from "next/link";
import { PROJECTS, PROJECT_CATEGORIES } from "@/data/projects";
import { Media } from "./Media";
import { Icon } from "./icons";

export function ProjectsGrid() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <div className="filters">
        {PROJECT_CATEGORIES.map((c) => (
          <button key={c} className={`filt${filter === c ? " on" : ""}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="proj-grid">
        {list.map((p) => (
          <Link className="card pcard" key={p.slug} href={`/projects/${p.slug}`}>
            <Media media={p.cover} dual note="replace in code" />
            <div className="pbody">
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
        ))}
      </div>
    </>
  );
}
