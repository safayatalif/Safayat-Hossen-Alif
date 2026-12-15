import Link from "next/link";
import { Icon, type IconName } from "./icons";
import { TECH_ROW_1, TECH_ROW_2 } from "@/data/site";

function Row({ items, rev = false }: { items: { label: string; icon: IconName }[]; rev?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className={`trow${rev ? " two rev" : ""}`}>
      <div className="ttrack" aria-hidden="true">
        {doubled.map((t, i) => (
          <span className="tchip" key={i}>
            <Icon name={t.icon} />
            {t.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechBand() {
  return (
    <section className="techband">
      <Link className="tlabel" href="/tech">— My Stack · Tools I Build With · Explore all →</Link>
      <Row items={TECH_ROW_1} />
      <Row items={TECH_ROW_2} rev />
    </section>
  );
}
