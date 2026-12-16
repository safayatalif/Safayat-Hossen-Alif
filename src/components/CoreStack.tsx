import Link from "next/link";
import { CORE_SLUGS, getTech } from "@/data/tech";
import { TechLogo } from "./TechLogo";

/** The core stack as one gliding row of icons, no chips or lines; the name shows on hover or focus. */
export function CoreStack() {
  const list = CORE_SLUGS.map((s) => getTech(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  return (
    <div className="core-stack" aria-label="Core stack">
      <div className="cs-track">
        {[...list, ...list].map((t, i) => {
          const copy = i >= list.length;
          return (
            <Link
              className="cs-i"
              key={i}
              href={`/tech#${t.slug}`}
              aria-label={copy ? undefined : t.name}
              aria-hidden={copy ? true : undefined}
              tabIndex={copy ? -1 : undefined}
              style={{ ["--d" as string]: i % list.length }}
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
