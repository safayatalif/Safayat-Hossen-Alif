"use client";

import { useEffect, useState } from "react";

/** Table of contents beside an article. The heading you are reading is marked. */
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((x): x is HTMLElement => !!x);
    let raf = 0;
    const mark = () => {
      raf = 0;
      let cur = heads[0]?.id ?? "";
      for (const h of heads) if (h.getBoundingClientRect().top < 160) cur = h.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(mark);
    };
    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav className="toc" aria-label="In this article">
      <p className="toc-h">In this article</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className={i.id === active ? "on" : undefined} aria-current={i.id === active ? "location" : undefined}>{i.text}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
