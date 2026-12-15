import Link from "next/link";
import { TECH } from "@/data/tech";
import { TechLogo } from "./TechLogo";

/** Infinite, opposite-direction rows of technology logos. */
export function TechMarquee({ rows = 2, dark = false }: { rows?: number; dark?: boolean }) {
  const per = Math.ceil(TECH.length / rows);
  const chunks = Array.from({ length: rows }, (_, i) => TECH.slice(i * per, (i + 1) * per));
  return (
    <div className={`lmarq${dark ? " dark" : ""}`}>
      {chunks.map((list, r) => (
        <div className={`lrow${r % 2 ? " rev" : ""}`} key={r}>
          <div className="ltrack" style={{ animationDuration: `${38 + r * 6}s` }}>
            {[...list, ...list].map((t, i) => (
              <Link className="lchip" key={i} href={`/tech#${t.slug}`} tabIndex={i >= list.length ? -1 : undefined} aria-hidden={i >= list.length ? true : undefined}>
                <TechLogo slug={t.slug} name={t.name} />
                <span>{t.name}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
