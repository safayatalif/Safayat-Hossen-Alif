import Link from "next/link";
import { LIVE_PROJECTS } from "@/data/projects";
import { BrowserShot } from "./BrowserShot";

/**
 * Live products on a slowly turning 3D ring (desktop) or a swipeable strip (mobile).
 * Screenshots are of each product's public home page.
 */
export function LiveShowcase() {
  const n = LIVE_PROJECTS.length;
  return (
    <div className="live">
      <div className="live-stage" aria-hidden="true">
        <div className="live-ring" style={{ ["--n" as string]: n, ["--r" as string]: `${Math.round(200 / Math.tan(Math.PI / n)) + 40}px` }}>
          {LIVE_PROJECTS.map((p, i) => (
            <div className="live-face" key={p.slug} style={{ ["--i" as string]: i }}>
              <BrowserShot p={p} />
            </div>
          ))}
        </div>
      </div>
      <div className="live-strip">
        {LIVE_PROJECTS.map((p) => (
          <Link className="live-card" key={p.slug} href={`/projects/${p.slug}`}>
            <BrowserShot p={p} />
            <div className="live-card-b">
              <strong>{p.title}</strong>
              <span>{p.cat}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
