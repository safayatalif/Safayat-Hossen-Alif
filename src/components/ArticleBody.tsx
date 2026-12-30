import { type ReactNode } from "react";
import Link from "next/link";
import { plain, type Block } from "@/lib/article";
import { Explain } from "./explain";

/** Plain words. A date such as 2026-07-28 stays on one line. */
function Words({ text }: { text: string }) {
  return <>{text.split(/(\b\d{4}-\d\d-\d\d\b)/).map((w, i) => (i % 2 ? <span key={i} className="nb">{w}</span> : w))}</>;
}

/** `code`, **bold** and [text](url) inside a line of text */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*(?:[^*]|\*(?!\*))+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i): ReactNode => {
        if (p.startsWith("`") && p.endsWith("`") && p.length > 2) return <code key={i}>{p.slice(1, -1)}</code>;
        if (p.startsWith("**") && p.endsWith("**") && p.length > 4) return <strong key={i}>{p.slice(2, -2)}</strong>;
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
        if (m) {
          return m[2].startsWith("/") ? (
            <Link key={i} href={m[2]}><Words text={m[1]} /></Link>
          ) : (
            <a key={i} href={m[2]} target="_blank" rel="noopener noreferrer"><Words text={m[1]} /></a>
          );
        }
        return <Words key={i} text={p} />;
      })}
    </>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case "lead":
      return <p className="lead"><Rich text={b.text} /></p>;
    case "p":
      return <p><Rich text={b.text} /></p>;
    case "h2":
      return <h2 id={b.id}><Rich text={b.text} /></h2>;
    case "h3":
      return <h3 id={b.id}><Rich text={b.text} /></h3>;
    case "quote":
      return <blockquote><Rich text={b.text} /></blockquote>;
    case "ul":
      return <ul>{b.items.map((it, i) => <li key={i}><Rich text={it} /></li>)}</ul>;
    case "ol":
      return <ol>{b.items.map((it, i) => <li key={i}><Rich text={it} /></li>)}</ol>;
    case "code":
      return (
        <figure className="code">
          <figcaption>{b.lang || "code"}</figcaption>
          <pre tabIndex={0}><code>{b.code}</code></pre>
        </figure>
      );
    case "draw":
      return <Explain name={b.name} />;
    case "table":
      return (
        <div className="tbl" tabIndex={0} role="region" aria-label="Table">
          {/* on a phone each row stands on its own with the column names beside the values; the roles keep it a table for screen readers */}
          <table role="table">
            <thead role="rowgroup"><tr role="row">{b.head.map((h, i) => <th key={i} role="columnheader" scope="col">{h}</th>)}</tr></thead>
            <tbody role="rowgroup">
              {b.rows.map((r, i) => (
                <tr key={i} role="row">{r.map((c, j) => (j === 0 ? <th key={j} role="rowheader" scope="row"><Rich text={c} /></th> : <td key={j} role="cell" data-h={plain(b.head[j] ?? "")}><Rich text={c} /></td>))}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return <>{blocks.map((b, i) => <BlockView key={i} b={b} />)}</>;
}
