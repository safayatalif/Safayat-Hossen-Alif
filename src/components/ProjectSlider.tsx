"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { Media } from "./Media";
import { Icon } from "./icons";

const FEATURED = PROJECTS.filter((p) => p.featured);

export function ProjectSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 4800, stopOnInteraction: false })]
  );
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  const scrollTo = useCallback((i: number) => emblaApi && emblaApi.scrollTo(i), [emblaApi]);

  return (
    <div className="pslider">
      <div className="pviewport" ref={emblaRef}>
        <div className="ptrack">
          {FEATURED.map((p, i) => (
            <div className="pslide" key={p.slug}>
              <Media media={p.cover} alt={`${p.title} home page`} art={{ title: p.title, tags: p.tags.slice(0, 3), sub: p.cat }} />
              <div className="pinfo">
                <div className="pnum">{String(i + 1).padStart(2, "0")}</div>
                <h3>{p.title}</h3>
                <div className="pcat">{p.cat}</div>
                <p>{p.excerpt}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>{t}</span>
                  ))}
                </div>
                <Link className="btn btn-primary" style={{ marginTop: 22, alignSelf: "flex-start" }} href={`/projects/${p.slug}`}>
                  View Case Study <Icon name="arrowUpRight" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <button className="pnav prev" aria-label="Previous project" onClick={() => emblaApi && emblaApi.scrollPrev()}>
        <Icon name="chevronLeft" />
      </button>
      <button className="pnav next" aria-label="Next project" onClick={() => emblaApi && emblaApi.scrollNext()}>
        <Icon name="chevronRight" />
      </button>
      <div className="pbar">
        <div className="pdots">
          {FEATURED.map((_, i) => (
            <button
              key={i}
              className={`pdot${selected === i ? " on" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
            />
          ))}
        </div>
        <div className="pcount">
          <b>{String(selected + 1).padStart(2, "0")}</b> / {String(FEATURED.length).padStart(2, "0")}
        </div>
      </div>
    </div>
  );
}
