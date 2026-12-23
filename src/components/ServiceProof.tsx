import Link from "next/link";

export type Proof = { slug: string; title: string }[];

/** Projects on this site that show a service. */
export function ServiceProof({ items }: { items: Proof }) {
  if (!items.length) return null;
  return (
    <p className="svx-proof">
      See it in
      {items.map((p) => <Link key={p.slug} href={`/projects/${p.slug}`}>{p.title}</Link>)}
    </p>
  );
}
