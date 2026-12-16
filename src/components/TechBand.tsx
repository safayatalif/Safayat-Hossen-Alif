import Link from "next/link";
import { CoreStack } from "./CoreStack";

/** Core stack: short copy on the left, a contained two-row slider on the right. */
export function TechBand() {
  return (
    <section className="techband">
      <div className="wrap">
        <div className="tb-grid">
          <div className="tb-copy">
            <span className="eyebrow">Core stack</span>
            <h2 className="sec-title">The tools I reach for every day</h2>
            <p>TypeScript end to end, a solid database underneath, and AI agents where they save real time.</p>
            <Link className="link-arrow" href="/tech">All technologies →</Link>
          </div>
          <CoreStack />
        </div>
      </div>
    </section>
  );
}
