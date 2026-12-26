import { Db, G, Ic, No, Ok, Pill, T, Tip, Win, Wire, type Drawing } from "./kit";

export const wrongGuess: Drawing = {
  title: "How a wrong guess turns into a slow query",
  label:
    "The optimizer expects 3 rows, shown as a short bar, and picks a nested loop, which is fine for a few rows. In reality 90,000 rows arrive, shown as a bar across the whole picture, and the loop has to start for each of them.",
  steps: [
    { say: "E-Rows is what the optimizer expected: 3 rows." },
    { say: "For a few rows a nested loop is fine, so that is the plan it picks." },
    { say: "A-Rows is what it got: 90,000. Now the loop starts once for every one of them." },
    { say: "Compare the two columns first. Where they drift apart, you have found the reason." },
  ],
  h: [262, 370],
  draw: (n) => {
    const x = n ? 14 : 30, W = n ? 332 : 460, lx = n ? 50 : 668, ly = n ? 314 : 142;
    return (
      <>
        <T x={x} y={26} t="E-Rows, expected" a="start" /><T x={x} y={62} t="3" c="big" a="start" />
        <G hot="4"><rect className="ba" x={x} y={76} width="7" height="30" rx="2" /></G>
        <G on="3-" dim>
          <T x={x} y={156} t="A-Rows, what came" a="start" /><T x={x} y={192} t="90,000" c="big" a="start" />
          <rect className="bd sweep" x={x} y={206} width={W} height="30" rx="4" />
        </G>
        <G on="4-" pop><No x={x + W - 2} y={190} r={13} /></G>
        <G on="2-" dim>
          {!n && <><Wire d="M510 142 H584" run="2,3" /><Tip x={590} y={142} /></>}
          <circle className="b" cx={lx} cy={ly} r={n ? 34 : 52} />
          <g transform={`translate(${lx} ${ly})`}><G on="2"><path className="la spin" d={n ? "M-17 0 A17 17 0 1 1 0 17" : "M-26 0 A26 26 0 1 1 0 26"} /></G><G on="3-"><path className="la spin fast" d={n ? "M-17 0 A17 17 0 1 1 0 17" : "M-26 0 A26 26 0 1 1 0 26"} /></G></g>
          <T x={n ? 102 : lx} y={n ? ly - 6 : ly + 80} t="Nested loop" c="n" a={n ? "start" : "middle"} />
          <G on="1,2"><T x={n ? 102 : lx} y={n ? ly + 15 : ly + 102} t="starts a few times" c="s" a={n ? "start" : "middle"} /></G>
          <G on="3-"><T x={n ? 102 : lx} y={n ? ly + 15 : ly + 102} t="starts 90,000 times" c="s" a={n ? "start" : "middle"} /></G>
        </G>
      </>
    );
  },
};

const DAY = [4, 5];
export const hiddenColumn: Drawing = {
  title: "Why the index can't help when a function hides the column",
  label:
    "Two copies of the bills table. In the first, the query says TRUNC of bill_date equals the day, and Oracle has to look at every row. In the second, the query asks for a range on bill_date, and the index leads straight to the two rows of that day.",
  steps: [
    { say: "TRUNC(bill_date) = :day. Oracle has to work the value out for every row, so it reads them all." },
    { say: "Ask for a range on the plain column instead, and the index leads straight to the day." },
  ],
  h: [284, 596],
  draw: (n) => {
    const tab = (x: number, y: number, on: string, all: boolean) => (
      <>
        <rect className="b" x={x} y={y} width="190" height="212" rx="10" />
        {Array.from({ length: 8 }, (_, i) => {
          const hit = DAY.includes(i);
          return <g key={i}>{(all || hit) && <G on={on}><rect className={hit ? "f2" : "f3"} x={x + 5} y={y + 7 + i * 25} width="180" height="23" rx="5" /></G>}<path className="g" d={`M${x + 16} ${y + 18.5 + i * 25} h${i % 3 ? 120 : 146}`} /></g>;
        })}
      </>
    );
    const a = n ? { x: 156, y: 44 } : { x: 170, y: 58 }, b = n ? { x: 156, y: 366 } : { x: 600, y: 58 };
    const tx = b.x - (n ? 142 : 160), ty = b.y + 108;
    return (
      <>
        <T x={n ? 14 : 30} y={n ? 26 : 28} t="TRUNC(b.bill_date) = :day" a="start" />
        {tab(a.x, a.y, "1-", true)}
        <Wire d={`M${a.x - 34} ${a.y + 18} V${a.y + 194}`} run="1" /><Tip x={a.x - 34} y={a.y + 200} r={90} />
        <T x={a.x - 50} y={a.y + 102} t={"every\nrow"} c="s" a="end" />
        <No x={a.x + 190} y={a.y} r={13} />
        <G on="2-" dim>
          <T x={n ? 14 : 440} y={n ? b.y - 32 : 28} t={n ? "b.bill_date >= :day AND\nb.bill_date < :day + 1" : "bill_date >= :day AND bill_date < :day + 1"} a="start" />
          {tab(b.x, b.y, "2-", false)}
          <Wire d={`M${tx + 24} ${ty - 34} L${tx + 4} ${ty + 6} M${tx + 24} ${ty - 34} L${tx + 48} ${ty + 6} M${tx + 48} ${ty + 6} L${tx + 32} ${ty + 44} M${tx + 48} ${ty + 6} L${tx + 64} ${ty + 44}`} />
          {[[24, -40, 11], [4, 6, 9], [48, 6, 9], [32, 46, 8], [64, 46, 8]].map(([dx, dy, r], i) => <circle key={i} className={[0, 2, 4].includes(i) ? "ba" : "b"} cx={tx + dx} cy={ty + dy} r={r} />)}
          <Wire d={`M${tx + 74} ${ty + 46} C${tx + 104} ${ty + 46} ${b.x - 40} ${b.y + 131} ${b.x - 8} ${b.y + 131}`} run="2" /><Tip x={b.x - 4} y={b.y + 131} />
          <T x={tx + 24} y={ty - 66} t="Index" c="s" />
          <Ok x={b.x + 190} y={b.y} r={13} />
        </G>
      </>
    );
  },
};

export const queryPerRow: Drawing = {
  title: "One list, hundreds of questions",
  label:
    "A page shows a list of appointments. For every line it sends another query to the database to get the doctor's name, so one page becomes hundreds of queries. With eager loading it asks for all the names together.",
  steps: [
    { say: "The list loads the appointments with one query." },
    { say: "Then it asks for the doctor's name, line by line. One page turns into hundreds of queries." },
    { say: "Eager loading asks for all the names together." },
  ],
  h: [320, 480],
  draw: (n) => {
    const w = n ? { x: 14, y: 10, w: 332, h: 222 } : { x: 30, y: 14, w: 330, h: 288 }, db = n ? [180, 416] : [716, 158];
    const N = 7, step = n ? 26 : 34;
    const line = (i: number) => w.y + (n ? 44 : 52) + i * step;
    const path = (i: number) => (n ? `M${40 + i * 46} 236 C${40 + i * 46} 300 ${db[0] - 36 + i * 12} 300 ${db[0] - 36 + i * 12} 362` : `M364 ${line(i)} C500 ${line(i)} 540 ${db[1] - 42 + i * 14} 660 ${db[1] - 42 + i * 14}`);
    return (
      <>
        <Win {...w} />
        {Array.from({ length: N }, (_, i) => (
          <g key={i}>
            <Ic n="calendar" x={w.x + 28} y={line(i)} s={16} /><path className="g" d={`M${w.x + 46} ${line(i)} h${n ? 120 : 110}`} />
            <G on="1"><rect className="hole" x={w.x + w.w - (n ? 128 : 134)} y={line(i) - 9} width="112" height="18" rx="6" /></G>
            <G on="2-"><rect className="ba" x={w.x + w.w - (n ? 128 : 134)} y={line(i) - 9} width="112" height="18" rx="6" /></G>
          </g>
        ))}
        <G on="1"><Wire d={path(3)} run="1" /></G>
        <G on="2">{Array.from({ length: N }, (_, i) => <Wire key={i} d={path(i)} run="2" />)}</G>
        <G on="3-"><Wire d={path(2)} run="3" /><Wire d={path(4)} run="3" /></G>
        <Db x={db[0]} y={db[1]} w={104} h={104} />
        <G on="1"><Pill x={n ? 296 : 716} y={n ? 416 : 246} t="1 query" w={96} /></G>
        <G on="2"><Pill x={n ? 288 : 716} y={n ? 416 : 246} t={n ? "hundreds" : "hundreds of queries"} /><No x={n ? 332 : 798} y={n ? 401 : 231} r={11} /></G>
        <G on="3-"><Pill x={n ? 292 : 716} y={n ? 416 : 246} t="together" /><Ok x={n ? 334 : 758} y={n ? 401 : 231} r={11} /></G>
      </>
    );
  },
};
