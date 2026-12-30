"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Inside, Shot } from "@/data/details";

/**
 * What is inside the product. The lines scroll by on the left while one browser window stays on the right
 * and turns to the page that belongs to the line in view. On phones each page stands above its first line.
 */
export function ProjectTour({ host, link, items, shots }: { host: string; link?: string; items: Inside[]; shots: Shot[] }) {
  const [line, setLine] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [pics, setPics] = useState({ now: items[0]?.shot ?? 0, was: -1 });
  const list = useRef<HTMLOListElement>(null);
  const on = hover ?? line;

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setLine(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-44% 0px -50% 0px" },
    );
    list.current?.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  const want = items[on].shot;
  if (want !== undefined && want !== pics.now) setPics({ now: want, was: pics.now });

  const url = (x: Shot) => `${host}${x.path === "/" ? "" : x.path}`;
  const first = (i: number) => items[i].shot !== undefined && items.findIndex((x) => x.shot === items[i].shot) === i;
  const bar = (x: Shot) => <span className="pj-bar" aria-hidden="true"><i /><i /><i /><em key={x.src}>{url(x)}</em></span>;

  return (
    <div className="pj-tour">
      <ol ref={list} onPointerLeave={() => setHover(null)}>
        {items.map((x, i) => (
          <li key={x.t} data-i={i} className={i === on ? "on" : undefined} style={{ "--i": i } as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && setHover(i)}>
            {first(i) && (
              <span className="pj-win pj-inline">
                {bar(shots[x.shot!])}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="pj-view"><img src={shots[x.shot!].src} alt={shots[x.shot!].alt} width={1200} height={750} loading="lazy" /></span>
              </span>
            )}
            <span className="pj-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div><h3>{x.t}</h3><p>{x.d}</p></div>
          </li>
        ))}
      </ol>
      <div className="pj-see">
        <a className="pj-win" href={link} target="_blank" rel="noopener noreferrer" aria-label={`Open ${host} in a new tab`}>
          {bar(shots[pics.now])}
          <span className="pj-view">
            {shots.map((x, i) => (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img key={x.src} className={i === pics.now ? "on" : i === pics.was ? "was" : undefined} src={x.src} alt={x.alt} aria-hidden={i !== pics.now} width={1200} height={750} loading="lazy" />
            ))}
          </span>
        </a>
        <span className="pj-tabs" aria-hidden="true">{shots.map((x, i) => <i key={x.src} className={i === pics.now ? "on" : undefined} />)}</span>
      </div>
    </div>
  );
}
