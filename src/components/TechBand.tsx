import Link from "next/link";
import { TechMarquee } from "./TechMarquee";

export function TechBand() {
  return (
    <section className="techband">
      <Link className="tlabel" href="/tech">— My stack · see all →</Link>
      <TechMarquee rows={2} dark />
    </section>
  );
}
