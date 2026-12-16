"use client";

import { useState } from "react";
import { TECH, TECH_GROUPS, type TechGroup } from "@/data/tech";
import { TechLogo } from "./TechLogo";

export function TechGrid() {
  const [group, setGroup] = useState<TechGroup | "All">("All");
  const list = TECH.filter((t) => group === "All" || t.group === group);
  return (
    <>
      <div className="filters tfilters">
        {(["All", ...TECH_GROUPS] as const).map((g) => (
          <button key={g} data-group={g} className={`filt${group === g ? " on" : ""}`} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
      </div>
      <div className="tgrid" key={group}>
        {list.map((t, i) => (
          <div className="tcard2" id={t.slug} data-group={t.group} key={t.slug} style={{ animationDelay: `${Math.min(i, 16) * 35}ms` }}>
            <span className="tcard2-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div className="tcard2-in">
              <TechLogo slug={t.slug} name={t.name} />
              <div className="tcard2-t">
                <h3>{t.name}</h3>
                <span className="tcard2-g">{t.group}{t.since ? ` · since ${t.since}` : ""}</span>
              </div>
            </div>
            <p>{t.short}</p>
          </div>
        ))}
      </div>
    </>
  );
}
