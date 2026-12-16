import Link from "next/link";
import { CORE_SLUGS, getTech } from "@/data/tech";
import { TechLogo } from "./TechLogo";

type T = NonNullable<ReturnType<typeof getTech>>;

function Row({ list, rev, label }: { list: T[]; rev?: boolean; label: boolean }) {
  return (
    <div className={`cs-row${rev ? " rev" : ""}`}>
      <div className="cs-track">
        {[...list, ...list].map((t, i) => {
          const copy = !label || i >= list.length;
          return (
            <Link
              className="cs-i"
              key={i}
              href={`/tech#${t.slug}`}
              aria-label={copy ? undefined : t.name}
              aria-hidden={copy ? true : undefined}
              tabIndex={copy ? -1 : undefined}
            >
              <TechLogo slug={t.slug} name={t.name} />
              <span className="cs-n">{t.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** The core stack in a contained card: two short rows of chips gliding in opposite directions. */
export function CoreStack() {
  const list = CORE_SLUGS.map((s) => getTech(s)).filter((t): t is T => Boolean(t));
  const half = Math.ceil(list.length / 2);
  return (
    <div className="core-stack" aria-label="Core stack">
      <Row list={list.slice(0, half)} label />
      <Row list={list.slice(half)} rev label />
    </div>
  );
}
