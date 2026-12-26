import { Db, G, Ic, Move, No, Ok, Person, Pill, Server, T, Tip, Wire, type Drawing } from "./kit";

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

export const secondServer: Drawing = {
  title: "Why a second server needs an adapter",
  label:
    "With one server, all six users get an event. With two servers, each one only knows its own users, so the three users of server 2 miss the event. When both servers are connected through Redis, all six get it again.",
  steps: [
    { say: "With one server, every user hears about the new bid." },
    { say: "Add a second server, and each one only knows its own users. Half of them miss the event." },
    { say: "An adapter passes the event through Redis, and everybody hears it again." },
  ],
  h: [350, 350],
  draw: (n) => {
    const L = n ? [36, 92, 148] : [120, 220, 320], R = n ? [212, 268, 324] : [500, 600, 700];
    const a = L[1], b = R[1], mid = (a + b) / 2, top = 58, sy = 200;
    const up = (from: number, x: number) => `M${from} ${sy - 34} C${from} ${sy - 74} ${x} ${top + 78} ${x} ${top + 32}`;
    return (
      <>
        {L.map((x) => <Wire key={x} d={up(a, x)} run="1-3" />)}
        <G on="1">{R.map((x) => <Wire key={x} d={up(a, x)} run="1" />)}</G>
        <G on="2-">{R.map((x) => <Wire key={x} d={up(b, x)} run="3" />)}</G>
        {[...L, ...R].map((x) => <Person key={x} x={x} y={top} />)}
        {L.map((x) => <Ok key={x} x={x + 18} y={top - 24} r={10} />)}
        {R.map((x) => (
          <g key={x}><G on="1,3-" pop><Ok x={x + 18} y={top - 24} r={10} /></G><G on="2" pop><No x={x + 18} y={top - 24} r={10} /></G></g>
        ))}
        <G hot="1,2"><Server x={a} y={sy} /></G>
        <G on="2-"><G hot="3"><Server x={b} y={sy} /></G></G>
        <G on="3-">
          <Wire d={`M${a} ${sy + 34} V${sy + 74} Q${a} ${sy + 88} ${a + 14} ${sy + 88} H${mid - 48}`} run="3" />
          <Wire d={`M${mid + 48} ${sy + 88} H${b - 14} Q${b} ${sy + 88} ${b} ${sy + 74} V${sy + 34}`} run="3" />
          <G hot="3"><rect className="b" x={mid - 48} y={sy + 65} width="96" height="46" rx="23" /></G>
          <T x={mid} y={sy + 93} t="Redis" />
        </G>
        <T x={a - 58} y={sy + 5} t={n ? "1" : "Server 1"} a="end" />
        <G on="2-"><T x={b + 58} y={sy + 5} t={n ? "2" : "Server 2"} a="start" /></G>
      </>
    );
  },
};

export const twoBids: Drawing = {
  title: "Two bids in the same moment",
  label:
    "Bid A and bid B arrive at the same moment on two different servers. Both have to go through one database. The update for bid A returns a row, so A won. The update for bid B returns nothing, so its user is told that someone was faster.",
  steps: [
    { say: "Two bids land in the same moment, on two different servers." },
    { say: "Neither server knows about the other bid. The database is the one place both go through." },
    { say: "The first update returns a row. That bid won, and the event goes out." },
    { say: "The second one returns nothing. Someone was faster, and the user is told so." },
  ],
  h: [330, 470],
  draw: (n) => {
    const pA = n ? [52, 66] : [62, 84], pB = n ? [308, 66] : [62, 250];
    const sA = n ? [84, 196] : [262, 84], sB = n ? [276, 196] : [262, 250];
    const db = n ? [180, 342] : [508, 167];
    const inA = n ? `M${sA[0]} 230 V${db[1] - 12} Q${sA[0]} ${db[1]} ${sA[0] + 12} ${db[1]} H${db[0] - 48}` : `M312 84 H420 C450 84 440 150 ${db[0] - 48} 150`;
    const inB = n ? `M${sB[0]} 230 V${db[1] - 12} Q${sB[0]} ${db[1]} ${sB[0] - 12} ${db[1]} H${db[0] + 48}` : `M312 250 H420 C450 250 440 184 ${db[0] - 48} 184`;
    const out = n ? [[86, 446], [270, 446]] : [[700, 100], [700, 234]];
    return (
      <>
        <Wire d={n ? `M${pA[0]} 96 C${pA[0]} 130 ${sA[0]} 130 ${sA[0]} 160` : "M92 84 H212"} run="1" />
        <Wire d={n ? `M${pB[0]} 96 C${pB[0]} 130 ${sB[0]} 130 ${sB[0]} 160` : "M92 250 H212"} run="1" />
        <Wire d={inA} run="2" />
        <Wire d={inB} run="2" />
        <Person x={pA[0]} y={pA[1]} /><Person x={pB[0]} y={pB[1]} />
        {n ? <><Pill x={132} y={62} t="Bid A" /><Pill x={228} y={62} t="Bid B" /></> : <><Pill x={62} y={24} t="Bid A" /><Pill x={62} y={306} t="Bid B" /></>}
        <G hot="1"><Server x={sA[0]} y={sA[1]} /></G><G hot="1"><Server x={sB[0]} y={sB[1]} /></G>
        <G hot="2-4"><Db x={db[0]} y={db[1]} w={96} h={98} /></G>
        <T x={db[0]} y={db[1] + (n ? -62 : 70)} t="One database" />
        <G on="3-">
          <Wire d={n ? `M${db[0] - 30} ${db[1] + 48} C${db[0] - 30} 414 ${out[0][0]} 404 ${out[0][0]} ${out[0][1] - 18}` : `M${db[0] + 50} 150 C600 150 580 ${out[0][1]} ${out[0][0] - 88} ${out[0][1]}`} run="3" />
          <G hot="3"><Pill x={out[0][0]} y={out[0][1]} t="1 row: won" w={n ? 128 : 150} /></G>
          <Ok x={out[0][0] + (n ? -62 : 74)} y={out[0][1] - 15} r={11} />
        </G>
        <G on="4-">
          <Wire d={n ? `M${db[0] + 30} ${db[1] + 48} C${db[0] + 30} 414 ${out[1][0]} 404 ${out[1][0]} ${out[1][1] - 18}` : `M${db[0] + 50} 184 C600 184 580 ${out[1][1]} ${out[1][0] - 88} ${out[1][1]}`} run="4" />
          <Pill x={out[1][0]} y={out[1][1]} t="0 rows: too late" w={n ? 156 : 160} />
          <No x={out[1][0] + (n ? 74 : 79)} y={out[1][1] - 15} r={11} />
        </G>
      </>
    );
  },
};
