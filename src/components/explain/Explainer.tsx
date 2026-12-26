"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { inStep, placeAt } from "@/lib/explain";
import { Icon } from "../icons";

export type Step = { say: string; ms?: number };

const ROUNDS = 3;

/**
 * Plays a drawing step by step while it is on screen, three times, then rests on the last step.
 * The drawing itself comes ready from the server. This only switches its parts, and the line that fills up is the clock.
 */
export function Explainer({ title, steps, children }: { title: string; steps: Step[]; children: ReactNode }) {
  const last = steps.length;
  const box = useRef<HTMLElement>(null);
  const round = useRef(1);
  const [step, setStep] = useState(last);
  const [mode, setMode] = useState<"play" | "hold" | "rest">("rest");
  const play = mode === "play";
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStep(1);
    setMode("play");
    const io = new IntersectionObserver((es) => es.forEach((e) => setSeen(e.isIntersecting)), { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const drawn = useRef(false);
  useEffect(() => {
    // before the first change the picture is already right
    if (!drawn.current && step === last) return;
    drawn.current = true;
    box.current?.querySelectorAll<SVGElement>("[data-on],[data-hot],[data-at]").forEach((el) => {
      const { on, hot, at } = el.dataset;
      if (on) el.classList.toggle("on", inStep(on, step));
      if (hot) el.classList.toggle("hot", inStep(hot, step));
      if (at) el.style.transform = placeAt(at, step);
    });
  }, [step, last]);

  const next = () => {
    if (step < last) return setStep(step + 1);
    if (round.current >= ROUNDS) return setMode("rest");
    round.current++;
    setStep(1);
  };

  return (
    <figure className={`ex${seen ? " see" : ""}${play && seen ? " run" : ""}${mode === "hold" ? " held" : ""}`} ref={box}>
      <p className="ex-t">{title}</p>
      {children}
      <figcaption>
        <div className="ex-nav">
          <button
            type="button"
            className="ex-play"
            aria-label={play ? `Pause: ${title}` : `Play: ${title}`}
            onClick={() => {
              if (!play) {
                round.current = 1;
                setSeen(true);
                if (step === last) setStep(1);
              }
              setMode(play ? "hold" : "play");
            }}
          >
            <Icon name={play ? "pause" : "play"} />
          </button>
          <ol>
            {steps.map((s, i) => (
              <li key={i}>
                <button
                  type="button"
                  className={i + 1 === step ? "now" : i + 1 < step ? "past" : undefined}
                  aria-current={i + 1 === step ? "step" : undefined}
                  aria-label={`${i + 1} of ${last}: ${s.say}`}
                  style={{ "--ms": `${s.ms ?? 3600}ms` } as CSSProperties}
                  onClick={() => {
                    setMode("rest");
                    setStep(i + 1);
                  }}
                >
                  <i onAnimationEnd={next} />
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="ex-say">
          {steps.map((s, i) => <p key={i} className={i + 1 === step ? "now" : undefined}>{s.say}</p>)}
        </div>
      </figcaption>
    </figure>
  );
}
