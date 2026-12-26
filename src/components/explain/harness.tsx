import { Bot, Doc, G, Ic, Move, No, Ok, Person, T, Tip, Wire, type Drawing } from "./kit";

export const layers: Drawing = {
  title: "Four layers around the model",
  label:
    "The model sits in the middle. Context, a stack of short documents, goes in. Tools let it act. Its work has to pass the checks: types, lint and tests. A dashed boundary surrounds all of it. A person and production are outside.",
  steps: [
    { say: "Context: the rules and notes the agent reads before it starts." },
    { say: "Tools: a small set of clear actions it may take." },
    { say: "Checks: types, lint and tests that every change must pass." },
    { say: "Boundaries: a sandbox around all of it. Merging and production stay outside." },
  ],
  h: [350, 520],
  draw: (n) => {
    const bot = n ? [180, 190] : [288, 122], ctx = n ? [84, 74] : [92, 122], tool = n ? [276, 74] : [288, 264], chk = n ? [180, 318] : [478, 122];
    const out = n ? [[94, 456], [266, 456]] : [[716, 92], [716, 250]];
    return (
      <>
        <G on="4-"><rect className="fence" x={n ? 10 : 14} y={n ? 2 : 14} width={n ? 340 : 580} height={n ? 372 : 318} rx="24" /></G>
        <G on="1-" dim>
          <Wire d={n ? `M${ctx[0]} 116 C${ctx[0]} 160 110 ${bot[1]} ${bot[0] - 36} ${bot[1]}` : `M${ctx[0] + 44} ${ctx[1]} H${bot[0] - 40}`} run="1" />
          <Doc x={ctx[0] - 34} y={ctx[1] - 34} /><Doc x={ctx[0] - 14} y={ctx[1] - 26} c="bt" /><T x={ctx[0]} y={n ? 32 : ctx[1] + 58} t="Context" c="n" />
        </G>
        <G on="2-" dim>
          <Wire d={n ? `M${bot[0] + 36} ${bot[1]} C250 ${bot[1]} ${tool[0]} 160 ${tool[0]} 116` : `M${bot[0]} ${bot[1] + 34} V${tool[1] - 34}`} run="2" />
          {(["terminal", "database", "monitor"] as const).map((k, i) => (
            <Move key={k} x={tool[0] + (i - 1) * (n ? 42 : 52)} y={tool[1]}><rect className="b" x={n ? -18 : -22} y="-22" width={n ? 36 : 44} height="44" rx="10" /><Ic n={k} x={0} y={0} s={n ? 20 : 22} /></Move>
          ))}
          <T x={n ? tool[0] : tool[0] + 90} y={n ? 32 : tool[1] + 6} t="Tools" c="n" a={n ? "middle" : "start"} />
        </G>
        <G on="3-" dim>
          <Wire d={n ? `M${bot[0]} ${bot[1] + 32} V${chk[1] - 50}` : `M${bot[0] + 34} ${bot[1]} H${chk[0] - 54}`} run="3" />
          {["types", "lint", "tests"].map((t, i) => (
            <g key={t}>
              <rect className="b" x={n ? 34 + i * 100 : chk[0] - 50} y={n ? chk[1] - 42 : chk[1] - 66 + i * 46} width={n ? 92 : 112} height="38" rx="9" />
              <Ok x={n ? 54 + i * 100 : chk[0] - 30} y={n ? chk[1] - 23 : chk[1] - 47 + i * 46} r={10} />
              <T x={n ? 70 + i * 100 : chk[0] - 11} y={n ? chk[1] - 18 : chk[1] - 42 + i * 46} t={t} a="start" />
            </g>
          ))}
          <T x={chk[0] + (n ? 0 : 6)} y={n ? chk[1] + 28 : chk[1] + 100} t="Checks" c="n" />
        </G>
        <G on="4-" dim>
          <Wire d={n ? `M130 368 C130 396 ${out[0][0]} 396 ${out[0][0]} ${out[0][1] - 32}` : `M${chk[0] + 66} ${chk[1] - 14} C620 ${chk[1] - 14} 620 ${out[0][1]} ${out[0][0] - 34} ${out[0][1]}`} run="4" />
          <Person x={out[0][0]} y={out[0][1]} /><T x={out[0][0]} y={out[0][1] + 48} t="Review and merge" c="s" />
          <Move x={out[1][0]} y={out[1][1]}><rect className="b" x="-36" y="-28" width="72" height="56" rx="12" /><Ic n="lock" x={0} y={0} s={28} /></Move>
          <T x={out[1][0]} y={out[1][1] + 48} t="Production" c="s" />
        </G>
        <Bot x={bot[0]} y={bot[1]} />
        <T x={bot[0]} y={n ? bot[1] - 40 : bot[1] - 44} t="Model" />
      </>
    );
  },
};

const Draft = ({ x, y, bad, on }: { x: number; y: number; bad: number; on?: string }) => (
  <G on={on}>
    <Doc x={x - 24} y={y - 31} w={48} h={62} />
    {Array.from({ length: bad }, (_, i) => <No key={i} x={x - 20 + i * 14} y={y + 30} r={7} />)}
    {bad === 0 && <Ok x={x + 22} y={y - 28} r={11} />}
  </G>
);

export const firstDraft: Drawing = {
  title: "Who finds the mistakes?",
  label:
    "Without a harness, the agent's first draft goes straight to a person with all its mistakes. With a harness, the draft goes to the checks, the error goes back to the agent, and the loop repeats. Only the draft without the cheap mistakes reaches the person.",
  steps: [
    { say: "Without a harness, the first draft goes straight to a person, who becomes the test suite." },
    { say: "With one, the agent runs the checks, reads the error and tries again." },
    { say: "When a reviewer sees the change, the cheap mistakes are already gone." },
  ],
  h: [390, 560],
  draw: (n) => {
    if (n)
      return (
        <>
          <T x={16} y={22} t="Without" c="n" a="start" />
          <Wire d="M84 92 H138" run="1" /><Wire d="M206 92 H266" run="1" /><Tip x={272} y={92} />
          <Bot x={46} y={92} /><Draft x={172} y={92} bad={4} /><Person x={310} y={92} />
          <T x={350} y={142} t="finds them all" c="s" a="end" />
          <G on="2-" dim>
            <T x={16} y={212} t="With" c="n" a="start" />
            <Wire d="M84 262 H138" run="2" /><Wire d="M172 306 V356" run="2" /><Wire d="M118 386 H60 Q46 386 46 372 V302" run="2" /><Tip x={46} y={298} r={270} />
            <Bot x={46} y={262} />
            <G on="2"><Draft x={172} y={262} bad={2} /></G><G on="3-"><Draft x={172} y={262} bad={0} /></G>
            <G hot="2"><rect className="b" x="120" y="362" width="104" height="48" rx="12" /></G><T x={172} y={391} t="Checks" />
            <T x={82} y={432} t="error" c="s" />
          </G>
          <G on="3-" dim><Wire d="M230 386 H296 Q310 386 310 400 V440" run="3" /><Tip x={310} y={446} r={90} /><Person x={310} y={484} /><T x={350} y={534} t="reviews the design" c="s" a="end" /></G>
        </>
      );
    return (
      <>
        <T x={30} y={24} t="Without a harness" c="n" a="start" />
        <Wire d="M116 92 H226" run="1" /><Wire d="M306 92 H664" run="1" /><Tip x={670} y={92} />
        <Bot x={74} y={92} /><Draft x={264} y={92} bad={4} /><Person x={716} y={92} />
        <T x={716} y={142} t="finds every mistake" c="s" />
        <G on="2-" dim>
          <T x={30} y={204} t="With a harness" c="n" a="start" />
          <Wire d="M116 272 H226" run="2" /><Wire d="M306 272 H410" run="2" /><Wire d="M472 304 V334 Q472 348 458 348 H90 Q74 348 74 332 V314" run="2" /><Tip x={74} y={310} r={270} />
          <Bot x={74} y={272} />
          <G on="2"><Draft x={264} y={272} bad={2} /></G><G on="3-"><Draft x={264} y={272} bad={0} /></G>
          <G hot="2"><rect className="b" x="416" y="244" width="112" height="56" rx="14" /></G><T x={472} y={277} t="Checks" />
          <T x={272} y={372} t="error message" c="s" />
        </G>
        <G on="3-" dim><Wire d="M534 272 H664" run="3" /><Tip x={670} y={272} /><Person x={716} y={272} /><T x={716} y={322} t="reviews the design" c="s" /></G>
      </>
    );
  },
};

export const checkSpeed: Drawing = {
  title: "How often can it correct itself in twenty minutes?",
  label: "Two bars of twenty minutes. A test suite that takes twenty minutes fills its bar with a single run. A check that takes twenty seconds fits in its bar sixty times.",
  steps: [
    { say: "A test suite that takes twenty minutes gives the agent one chance." },
    { say: "A focused check that takes twenty seconds gives it many." },
  ],
  h: [240, 240],
  draw: (n) => {
    const x0 = n ? 14 : 30, W = n ? 330 : 750, u = W / 60;
    return (
      <>
        <T x={x0} y={24} t="One run: 20 minutes" a="start" />
        <rect className="hole" x={x0} y={38} width={W} height="46" rx="8" />
        <G on="1"><rect className="bt sweep" x={x0} y={38} width={W} height="46" rx="8" /></G>
        <G on="2-"><rect className="bt" x={x0} y={38} width={W} height="46" rx="8" /></G>
        <Ok x={x0 + W} y={38} r={12} />
        <G on="2-" dim>
          <T x={x0} y={134} t="One run: 20 seconds" a="start" />
          <rect className="hole" x={x0} y={148} width={W} height="46" rx="8" />
          <rect className="ba sweep by60" x={x0} y={148} width={W} height="46" rx="8" />
          <path className="l sl" d={Array.from({ length: 59 }, (_, i) => `M${(x0 + (i + 1) * u).toFixed(1)} 149 V193`).join(" ")} />
        </G>
        <T x={x0} y={224} t="0" a="start" c="s" /><T x={x0 + W} y={224} t="20 minutes" a="end" c="s" />
      </>
    );
  },
};
