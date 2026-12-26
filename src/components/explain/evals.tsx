import { Bot, G, Ic, Move, No, Ok, Pill, T, Tip, Wire, type Drawing } from "./kit";

const Say = ({ x, y, t, w }: { x: number; y: number; t: string; w: number }) => (
  <>
    <path className="b" d={`M${x + 14} ${y} H${x + w - 14} Q${x + w} ${y} ${x + w} ${y + 14} V${y + 32} Q${x + w} ${y + 46} ${x + w - 14} ${y + 46} H${x + 34} L${x + 14} ${y + 62} L${x + 18} ${y + 46} H${x + 14} Q${x} ${y + 46} ${x} ${y + 32} V${y + 14} Q${x} ${y} ${x + 14} ${y} Z`} />
    <T x={x + w / 2} y={y + 28} t={t} />
  </>
);

export const saidDone: Drawing = {
  title: "What it says, and what it did",
  label: "The agent says: I booked it. In the database the row for the booking is empty. The check looks at the database, so this run fails.",
  steps: [
    { say: "The agent says it booked the slot." },
    { say: "The outcome is what is in the database, and there is no booking there." },
    { say: "So the check looks at the outcome, not at the words. This run fails." },
  ],
  h: [262, 430],
  draw: (n) => {
    const b = n ? [64, 128] : [92, 176], d = n ? [180, 296] : [520, 146];
    return (
      <>
        <Bot x={b[0]} y={b[1]} />
        <Say x={b[0] + 26} y={b[1] - (n ? 100 : 124)} t={'"I booked it."'} w={150} />
        <G on="2-" dim>
          <Wire d={n ? `M${b[0]} 160 V${d[1] - 30} Q${b[0]} ${d[1]} ${b[0] + 26} ${d[1]} H${d[0] - 78}` : `M${b[0] + 40} ${b[1]} H${d[0] - 116}`} cut />
          <rect className="b" x={d[0] - (n ? 72 : 108)} y={d[1] - 76} width={n ? 232 : 216} height="152" rx="12" />
          <path className="l" d={`M${d[0] - (n ? 72 : 108)} ${d[1] - 42} h${n ? 232 : 216}`} />
          <T x={d[0] - (n ? 58 : 94)} y={d[1] - 54} t="bookings" a="start" />
          {[0, 1].map((i) => <path key={i} className="g" d={`M${d[0] - (n ? 56 : 92)} ${d[1] - 22 + i * 24} h${i ? 130 : 160}`} />)}
          <rect className="hole" x={d[0] - (n ? 60 : 96)} y={d[1] + 28} width={n ? 208 : 192} height="34" rx="8" />
          <T x={d[0] + (n ? 44 : 0)} y={d[1] + 50} t="no booking" c="s" />
        </G>
        <G on="3-" pop>
          <circle className="mag" cx={d[0] + (n ? 128 : 84)} cy={d[1] + 44} r="30" /><path className="magh" d={`M${d[0] + (n ? 150 : 106)} ${d[1] + 66} l${n ? 18 : 26} ${n ? 18 : 26}`} />
        </G>
        <G on="3-" pop><Pill x={n ? 180 : 728} y={n ? 410 : 146} t="This run fails" w={n ? 160 : 146} /><No x={n ? 256 : 797} y={n ? 396 : 131} /></G>
      </>
    );
  },
};

/** 64 attempts as dots. 48 of 64 are 75%, 36 of 64 pass twice in a row, 27 of 64 (42%) three times */
const order = Array.from({ length: 64 }, (_, i) => (i * 37 + 11) % 64);
const dots = (from: number, to: number, x: number, y: number, s: number) => order.slice(from, to).map((k) => `M${x + (k % 8) * s} ${y + Math.floor(k / 8) * s}h.01`).join("");

export const threeInARow: Drawing = {
  title: "75% sounds good, until it has to work every time",
  label: "Three grids of dots, one dot for each customer. After one run 75% of the dots are filled. After two runs in a row there are fewer. After three runs in a row about 42% are left.",
  steps: [
    { say: "An agent that succeeds 75% of the time looks good after one run." },
    { say: "But a customer needs every run to work, not only the first." },
    { say: "Three times in a row works only about 42% of the time. That is what users notice." },
  ],
  h: [270, 480],
  draw: (n) => {
    const s = n ? 15 : 22;
    const grid = (i: number, left: number, on: string, name: string, pc: string) => {
      const x = n ? 24 : 50 + i * 276, y = n ? 22 + i * 158 : 22;
      const tx = n ? 164 : x + 77, ty = n ? y + 44 : 212;
      return (
        <G on={on} dim>
          <path className={`dots off${n ? " sm" : ""}`} d={dots(left, 64, x, y, s)} /><path className={`dots${n ? " sm" : ""}`} d={dots(0, left, x, y, s)} />
          <T x={tx} y={ty} t={name} a={n ? "start" : "middle"} />
          {pc && <T x={tx} y={ty + 34} t={pc} c="big" a={n ? "start" : "middle"} />}
        </G>
      );
    };
    return (
      <>
        {grid(0, 48, "1-", "Works once", "75%")}
        {grid(1, 36, "2-", "Twice in a row", "")}
        {grid(2, 27, "3-", "Three times in a row", "about 42%")}
        {!n && <><G on="2-"><Tip x={274} y={99} /></G><G on="3-"><Tip x={550} y={99} /></G></>}
      </>
    );
  },
};

const Case = ({ x, y, ok }: { x: number; y: number; ok: boolean }) => (
  <><rect className={ok ? "bt" : "b"} x={x - 20} y={y - 20} width="40" height="40" rx="9" />{ok ? <Ok x={x} y={y} r={10} /> : <No x={x} y={y} r={10} />}</>
);

export const twoSets: Drawing = {
  title: "Two sets of cases with two different jobs",
  label:
    "On one side are the capability evals, where many cases still fail. One case becomes reliable and moves to the regression evals on the other side, where all cases pass. Every change runs through the regression set, and a failing case there closes the gate to the release.",
  steps: [
    { say: "Capability evals hold what the agent can't do reliably yet. A low score is fine here." },
    { say: "When a case becomes reliable, it moves to the regression set." },
    { say: "That set runs on every change to a prompt, a tool or a model version." },
    { say: "Its score should stay close to 100%. A drop blocks the release." },
  ],
  h: [216, 500],
  draw: (n) => {
    const a = n ? [84, 84] : [66, 96], b = n ? [84, 274] : [330, 96], g = n ? [180, 440] : [712, 148];
    const cell = (o: number[], i: number) => ({ x: o[0] + (i % 3) * 52, y: o[1] + Math.floor(i / 3) * 52 });
    const from = cell(a, 4), to = cell(b, 5);
    return (
      <>
        <T x={a[0] - 20} y={a[1] - 40} t="Capability evals" c="n" a="start" />
        {[0, 1, 2, 3, 5].map((i) => <Case key={i} {...cell(a, i)} ok={i === 2} />)}
        <T x={b[0] - 20} y={b[1] - 40} t="Regression evals" c="n" a="start" />
        {[0, 1, 2, 3, 4].map((i) => (i === 1 ? <g key={i}><G on="1-3"><Case {...cell(b, i)} ok /></G><G on="4-"><Case {...cell(b, i)} ok={false} /></G></g> : <Case key={i} {...cell(b, i)} ok />))}
        <rect className="hole" x={to.x - 20} y={to.y - 20} width="40" height="40" rx="9" />
        <Move x={from.x} y={from.y}><G at={`1:0,0 2:${to.x - from.x},${to.y - from.y}`}><G on="1"><Case x={0} y={0} ok={false} /></G><G on="2-"><Case x={0} y={0} ok /></G></G></Move>
        <G on="3-" dim>
          <Wire d={n ? "M84 352 V418 Q84 434 100 434 H126" : "M478 122 H574"} run="3" />
          <Wire d={n ? "M222 434 H270" : "M668 122 H722"} run="3" />
          <T x={n ? 98 : 526} y={n ? 376 : 108} t="every change" c="s" a={n ? "start" : "middle"} />
          <path className="l" d={n ? "M142 434 V482 M128 482 H156" : "M592 122 V172 M578 172 H606"} />
          <G on="1-3"><path className="bar up" d={n ? "M142 434 L172 398" : "M592 122 L636 66"} /></G>
          <G on="4-"><path className="bar" d={n ? "M142 434 H210" : "M592 122 H660"} /><No x={n ? 178 : 628} y={n ? 434 : 122} r={14} /></G>
        </G>
        <G on="3-" dim>
          <Move x={n ? 312 : 760} y={n ? 434 : 122}><rect className="b" x="-30" y="-30" width="60" height="60" rx="14" /><Ic n="rocket" x={0} y={0} s={28} /></Move>
          <T x={n ? 312 : 760} y={n ? 486 : 174} t="Release" />
        </G>
      </>
    );
  },
};
