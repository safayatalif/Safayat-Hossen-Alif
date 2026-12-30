"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

/** Table of contents beside an article. The part you are reading is marked, and a line fills up as you read through it. On a phone it opens on a tap. */
export function Toc({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const heads = items.map((i) => document.getElementById(i.id)).filter((x): x is HTMLElement => !!x);
    let raf = 0;
    const mark = () => {
      raf = 0;
      let cur = 0;
      heads.forEach((h, i) => {
        if (h.getBoundingClientRect().top < 160) cur = i;
      });
      if (!heads[cur]) return;
      setActive(heads[cur].id);
      // how far down the list the line reaches: all the parts before this one, and this one as far as it is read
      const top = heads[cur].getBoundingClientRect().top;
      const end = heads[cur + 1]?.getBoundingClientRect().top ?? top + window.innerHeight * 0.6;
      const read = Math.max(0, Math.min(1, (160 - top) / Math.max(1, end - top)));
      const li = list.current?.children[cur] as HTMLElement | undefined;
      if (li) list.current!.style.setProperty("--y", `${(li.offsetTop + li.offsetHeight * read).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(mark);
    };
    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav className={`toc${open ? " open" : ""}`} aria-label="In this article">
      <p className="toc-h">In this article</p>
      <button type="button" className="toc-b" aria-expanded={open} onClick={() => setOpen(!open)}>
        In this article <small>{items.length} parts</small> <Icon name="chevronRight" />
      </button>
      <div className="toc-l">
        <ol ref={list}>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`} className={i.id === active ? "on" : undefined} aria-current={i.id === active ? "location" : undefined} onClick={() => setOpen(false)}>{i.text}</a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
