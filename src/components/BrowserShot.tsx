import { CoverArt } from "./CoverArt";
import type { Project } from "@/data/projects";
import { hostOf } from "@/data/projects";

/** A screenshot shown inside a small browser window, never cropped. */
export function BrowserShot({ p, className = "" }: { p: Project; className?: string }) {
  return (
    <div className={`bshot ${className}`.trim()}>
      <div className="bshot-bar">
        <span className="bshot-dots"><i /><i /><i /></span>
        <span className="bshot-url">{p.link ? hostOf(p.link) : p.title}</span>
      </div>
      <div className="bshot-view">
        {p.cover.src && p.cover.kind === "image" ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={p.cover.src} alt={`${p.title} home page`} loading="lazy" />
        ) : (
          <div className="bshot-art">
            <CoverArt title={p.title} tags={p.tags.slice(0, 3)} sub={p.cat} />
          </div>
        )}
      </div>
    </div>
  );
}
