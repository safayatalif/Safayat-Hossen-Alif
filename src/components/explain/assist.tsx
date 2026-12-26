import type { ReactNode } from "react";
import { Bot, G, Ic, Move, Ok, Person, T, Wire, type Drawing } from "./kit";
import type { IconName } from "../icons";

export const threeLanes: Drawing = {
  title: "How quickly can I tell that the result is right?",
  label:
    "Tasks are sorted into three groups. Boilerplate, test cases and types go to the AI, because a mistake shows up at once. Refactoring and debugging are done together. The data model, security and the final review stay with a person, because a mistake there can hide for months.",
  steps: [
    { say: "A mistake shows up at once: hand it over." },
    { say: "With tests or a real error at hand: work on it together." },
    { say: "A mistake there can stay hidden for months: keep it yourself." },
  ],
  h: [296, 566],
  draw: (n) => {
    const lane = (i: number, on: string, name: string, items: string[], who: ReactNode) => {
      const x = n ? 14 : 34 + i * 266, y = n ? 8 + i * 200 : 10;
      return (
        <G on={on} dim key={name}>
          <Move x={n ? x + 52 : x + 110} y={y + (n ? 62 : 46)}>{who}</Move>
          <T x={n ? x + 52 : x + 110} y={n ? y + 122 : y + 110} t={name} c="n" />
          {items.map((t, k) => { const w = n ? 208 : 220, px = n ? 134 : x, py = (n ? y + 14 : y + 132) + k * (n ? 48 : 52); return <g key={t}><rect className={["ba", "bt", "b"][i]} x={px} y={py} width={w} height="38" rx="10" /><T x={px + w / 2} y={py + 24} t={t} /></g>; })}
        </G>
      );
    };
    return (
      <>
        {lane(0, "1-", "Hand it over", ["Boilerplate", "Test cases", "Types, small scripts"], <Bot x={0} y={0} />)}
        {lane(1, "2-", "Together", ["Refactoring", "Debugging", "Comparing two designs"], <><Bot x={-28} y={0} /><Person x={28} y={0} /></>)}
        {lane(2, "3-", "Keep it", ["Data model", "Security, payments", "The final review"], <Person x={0} y={0} />)}
      </>
    );
  },
};

export const fiveSteps: Drawing = {
  title: "Who does what, from the task to the review",
  label:
    "Five stops on one line. You write the task. The tool proposes a plan, and you correct it there. The change stays small. The tool runs the checks itself. Then you review it like code from someone new.",
  steps: [
    { say: "Write the task first: a goal, limits, and a way to check the result." },
    { say: "Ask for a plan. One wrong sentence there is much cheaper to fix than four hundred lines." },
    { say: "Keep the change small enough to read in one sitting." },
    { say: "Let the tool run types, lint and tests before it stops." },
    { say: "Then review it like code from someone new." },
  ],
  h: [230, 540],
  draw: (n) => {
    const P: [number, number][] = n ? [[60, 54], [60, 164], [60, 274], [60, 384], [60, 494]] : [[82, 126], [246, 86], [410, 126], [574, 86], [738, 126]];
    const S: [IconName, string, string][] = [["pen", "Task", "you"], ["file", "Plan", "tool, you correct"], ["gitBranch", "Small change", "tool"], ["check", "Checks", "tool"], ["search", "Review", "you"]];
    return (
      <>
        {P.slice(1).map(([x, y], i) => { const [a, b] = P[i]; return <Wire key={i} d={n ? `M60 ${b + 38} V${y - 38}` : `M${a + 38} ${b} C${a + 82} ${b} ${x - 82} ${y} ${x - 38} ${y}`} run={String(i + 2)} />; })}
        {S.map(([icon, t, who], i) => {
          const [x, y] = P[i];
          return (
            <G key={t} on={`${i + 1}-`} dim>
              <G hot={String(i + 1)}><circle className="b" cx={x} cy={y} r="34" /></G>
              <Ic n={icon} x={x} y={y} s={28} />
              <T x={n ? 114 : x} y={n ? y - 2 : y + 62} t={t} c="n" a={n ? "start" : "middle"} /><T x={n ? 114 : x} y={n ? y + 20 : y + 84} t={who} c="s" a={n ? "start" : "middle"} />
              {i > 2 && <Ok x={x + 25} y={y - 25} r={11} />}
            </G>
          );
        })}
      </>
    );
  },
};
