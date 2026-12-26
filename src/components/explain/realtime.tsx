import { Db, G, Ic, Move, Ok, Person, Server, T, Tip, Wire, type Drawing } from "./kit";

export const oneBid: Drawing = {
  title: "One bid on its way through the system",
  label:
    "A bidder sends a bid to server 1. The server saves it in PostgreSQL first, then sends one small event back to the people in the auction. Redis carries the same event to server 2, which passes it to its own users. Slow work such as emails waits in a BullMQ queue for a separate worker.",
  steps: [
    { say: "The bid arrives as a normal API request. The server saves it in the database first." },
    { say: "Only after that, it sends one small event to the people in this auction." },
    { say: "Redis carries the event to the other server, and that one tells its own users." },
    { say: "Slow work, such as emails, waits in a queue for a separate worker." },
  ],
  h: [350, 520],
  draw: (n) => {
    const me = n ? [44, 74] : [54, 96], s1 = n ? [180, 74] : [250, 96], db = n ? [308, 78] : [250, 262];
    const rd = n ? [180, 198] : [450, 96], s2 = n ? [180, 318] : [632, 96];
    const u = n ? [[306, 286], [306, 356]] : [[776, 58], [776, 140]];
    const q = n ? [78, 456] : [404, 262], wk = n ? [312, 456] : [706, 262];
    return (
      <>
        <Wire d={`M${me[0] + 28} ${me[1] - 8} H${s1[0] - 50}`} run="1" />
        <Wire d={`M${s1[0] - 50} ${s1[1] + 14} H${me[0] + 28}`} run="2" />
        <Wire d={n ? `M${s1[0] + 48} ${s1[1]} H${db[0] - 40}` : `M${s1[0]} ${s1[1] + 34} V${db[1] - 44}`} run="1" />
        <G on="3-" dim>
          <Wire d={n ? `M${s1[0]} ${s1[1] + 34} V${rd[1] - 24}` : `M${s1[0] + 48} ${s1[1]} H${rd[0] - 50}`} run="3" />
          <Wire d={n ? `M${rd[0]} ${rd[1] + 24} V${s2[1] - 34}` : `M${rd[0] + 50} ${rd[1]} H${s2[0] - 48}`} run="3" />
          {u.map(([x, y]) => <Wire key={y} d={`M${s2[0] + 48} ${s2[1] + (y < s2[1] ? -10 : 10)} C${s2[0] + 74} ${s2[1]} ${x - 56} ${y} ${x - 28} ${y}`} run="3" />)}
          <G hot="3"><rect className="b" x={rd[0] - 48} y={rd[1] - 23} width="96" height="46" rx="23" /></G>
          <T x={rd[0]} y={rd[1] + 5} t="Redis" />
          <G hot="3"><Server x={s2[0]} y={s2[1]} /></G>
          <T x={s2[0]} y={s2[1] + 54} t="Server 2" />
          {u.map(([x, y]) => <Person key={y} x={x} y={y} />)}
        </G>
        <G hot="1,2"><Server x={s1[0]} y={s1[1]} /></G>
        <T x={s1[0]} y={s1[1] - 44} t="Server 1" />
        <Person x={me[0]} y={me[1]} c="ba" />
        <T x={me[0]} y={me[1] - 44} t="Bidder" />
        <G hot="1"><Db x={db[0]} y={db[1]} w={n ? 72 : 80} h={n ? 72 : 80} /></G>
        <T x={db[0]} y={db[1] + (n ? 56 : 62)} t="PostgreSQL" />
        <G on="1-" pop><Ok x={db[0] + 34} y={db[1] - 32} /></G>
        <G on="4-" dim>
          <Wire d={n ? `M${s1[0] - 48} ${s1[1] + 26} H112 Q102 ${s1[1] + 26} 102 ${s1[1] + 36} V${q[1] - 42}` : `M${s1[0] + 48} ${s1[1] + 22} H330 Q342 ${s1[1] + 22} 342 ${s1[1] + 34} V${q[1] - 12} Q342 ${q[1]} 354 ${q[1]} H${q[0] - 8}`} run="4" />
          <Move x={q[0] - (n ? 62 : 0)} y={q[1]}>
            {[0, 1, 2].map((i) => <g key={i}><rect className={i === 2 ? "ba" : "b"} x={i * (n ? 50 : 62)} y="-24" width={n ? 44 : 54} height="48" rx="8" /><Ic n={(["file", "image", "mail"] as const)[i]} x={i * (n ? 50 : 62) + (n ? 22 : 27)} y={0} /></g>)}
          </Move>
          <T x={q[0] + (n ? 10 : 89)} y={q[1] + 46} t="BullMQ queue" />
          <Wire d={`M${q[0] + (n ? 90 : 190)} ${q[1]} H${wk[0] - 42}`} run="4" />
          <Tip x={wk[0] - 34} y={wk[1]} />
          <G hot="4"><rect className="b" x={wk[0] - 30} y={wk[1] - 30} width="60" height="60" rx="14" /></G>
          <Ic n="wrench" x={wk[0]} y={wk[1]} s={26} />
          <T x={wk[0]} y={wk[1] + 52} t="Worker" />
        </G>
      </>
    );
  },
};
