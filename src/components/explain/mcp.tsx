import { Bot, G, Ic, Move, Ok, Pill, Server, T, Wire, type Drawing } from "./kit";
import type { IconName } from "../icons";

const Tile = ({ x, y, icon, t, below, c = "b" }: { x: number; y: number; icon: IconName; t?: string; below?: boolean; c?: string }) => (
  <Move x={x} y={y}><rect className={c} x="-28" y="-28" width="56" height="56" rx="13" /><Ic n={icon} x={0} y={0} s={26} />{t && <T x={0} y={below ? 48 : -38} t={t} />}</Move>
);

export const onePlug: Drawing = {
  title: "One plug instead of nine cables",
  label:
    "Three apps, a chat app, an IDE and your own agent, need three systems: a database, a CRM and a calendar. Without MCP each pair needs its own connection, nine in all. With MCP in between, every app and every system connects once.",
  steps: [
    { say: "Without a shared way to connect, every app needs its own cable to every system." },
    { say: "MCP gives that connection one shape, so each side plugs in once." },
    { say: "A tool built once now works for all of them." },
  ],
  h: [340, 370],
  draw: (n) => {
    const xs = n ? [56, 180, 304] : [180, 410, 640], top = 76, low = n ? 296 : 266, mid = n ? 186 : 171;
    return (
      <>
        <G on="1">{xs.flatMap((a) => xs.map((b) => <Wire key={`${a}${b}`} d={`M${a} ${top + 30} C${a} ${mid} ${b} ${mid} ${b} ${low - 30}`} />))}</G>
        <G on="2-">
          {xs.map((x) => <g key={x}><Wire d={`M${x} ${top + 30} V${mid - 26}`} run="3" /><Wire d={`M${x} ${mid + 26} V${low - 30}`} run="3" /></g>)}
          <G hot="2,3"><rect className="b hb" x={xs[0] - 40} y={mid - 24} width={xs[2] - xs[0] + 80} height="48" rx="24" /></G>
          <T x={xs[1]} y={mid + 6} t="MCP" c="n" />
        </G>
        {([["chat", "Chat app"], ["code", "IDE"], ["sparkles", "Your agent"]] as const).map(([i, t], k) => <Tile key={t} x={xs[k]} y={top} icon={i} t={t} />)}
        {([["database", "Database"], ["users", "CRM"], ["calendar", "Calendar"]] as const).map(([i, t], k) => <Tile key={t} x={xs[k]} y={low} icon={i} t={t} below c="bt" />)}
      </>
    );
  },
};

export const stateless: Drawing = {
  title: "What stateless changes",
  label:
    "Before, a session tied a client to one of three servers. Now each request describes itself, and the load balancer can send it to any of the three. Something that has to be remembered travels as a handle: one tool returns it, and the next call sends it along.",
  steps: [
    { say: "Before: a session tied the client to the one server that knew it." },
    { say: "Now each request describes itself, so any server can answer it." },
    { say: "What has to be remembered travels as a handle: one tool returns it, the next call brings it along.", ms: 4600 },
  ],
  h: [330, 480],
  draw: (n) => {
    const c = n ? [180, 60] : [76, 165], lb = n ? [180, 236] : [390, 165], sv = n ? [[62, 408], [180, 408], [298, 408]] : [[652, 56], [652, 165], [652, 274]];
    const out = (s: number[]) => (n ? `M${lb[0]} ${lb[1] + 28} C${lb[0]} 320 ${s[0]} 310 ${s[0]} ${s[1] - 34}` : `M${lb[0] + 76} ${lb[1]} C530 ${lb[1]} 530 ${s[1]} ${s[0] - 50} ${s[1]}`);
    const inn = n ? `M${c[0]} ${c[1] + 32} V${lb[1] - 28}` : `M${c[0] + 34} ${c[1]} H${lb[0] - 78}`;
    return (
      <>
        <Wire d={inn} run="1-3" />
        {sv.map((s, i) => (i === 1 ? <Wire key={i} d={out(s)} run="1-3" /> : <g key={i}><G on="1"><Wire d={out(s)} cut /></G><G on="2-"><Wire d={out(s)} run="2,3" /></G></g>))}
        <Tile x={c[0]} y={c[1]} icon="laptop" /><T x={c[0] + (n ? 42 : 0)} y={c[1] + (n ? 5 : 48)} t="Client" a={n ? "start" : "middle"} />
        <rect className="b" x={lb[0] - 72} y={lb[1] - 24} width="144" height="48" rx="12" /><T x={lb[0]} y={lb[1] + 5} t="Load balancer" />
        {sv.map((s, i) => <g key={i}>{i === 1 ? <G hot="1-"><Server x={s[0]} y={s[1]} /></G> : <><G on="1" dim><G hot="2-"><Server x={s[0]} y={s[1]} /></G></G><G on="2-"><G hot="2-"><Server x={s[0]} y={s[1]} /></G></G></>}</g>)}
        <G on="1"><Pill x={n ? 180 : 752} y={n ? 462 : 165} t="session" c="ba" /></G>
        <G on="3-"><Pill x={n ? 104 : 212} y={n ? 134 : 134} t="handle" c="ba" /></G>
      </>
    );
  },
};

export const jobTool: Drawing = {
  title: "Build tools around jobs, not endpoints",
  label:
    "With one tool for every endpoint, the agent has to make five calls one after the other and carry three IDs between them to do one thing. With one tool for the job, called orders_search, it makes a single call.",
  steps: [
    { say: "One tool per endpoint: five calls and three IDs to do one thing." },
    { say: "One tool for the job: a single call, and the steps that belong together happen inside it." },
  ],
  h: [326, 400],
  draw: (n) => {
    const p = n ? [[118, 58], [204, 58], [290, 58], [290, 148], [204, 148]] : [[190, 76], [306, 76], [422, 76], [538, 76], [654, 76]];
    const ids = n ? [[161, 28], [247, 28], [290, 103]] : [[248, 40], [364, 40], [480, 40]];
    const y2 = n ? 298 : 252, bot = n ? [40, 64] : [66, 80];
    return (
      <>
        <T x={n ? 14 : 40} y={18} t={n ? "" : "A tool per endpoint"} c="n" a="start" />
        <Bot x={bot[0]} y={bot[1] + 2} />
        <Wire d={`M${bot[0] + 32} ${p[0][1] + 6} H${p[0][0] - 30}`} run="1" />
        {p.slice(1).map((q, i) => { const a = p[i]; return <Wire key={i} d={a[1] === q[1] ? `M${a[0] + (q[0] > a[0] ? 28 : -28)} ${a[1]} H${q[0] - (q[0] > a[0] ? 28 : -28)}` : `M${a[0]} ${a[1] + 26} V${q[1] - 26}`} run="1" />; })}
        {p.map(([x, y], i) => <Move key={i} x={x} y={y}><G hot="1"><rect className="b" x="-25" y="-25" width="50" height="50" rx="12" /></G><T x={0} y={7} t={String(i + 1)} c="n" /></Move>)}
        {ids.map(([x, y], i) => <Pill key={i} x={x + (n && i === 2 ? 34 : 0)} y={y} t="ID" w={40} c="ba" />)}
        {n ? <><Wire d="M176 148 H146" run="1" /><Ok x={128} y={148} r={14} /></> : <><Wire d="M682 76 H738" run="1" /><Ok x={760} y={76} r={15} /></>}
        <T x={n ? 180 : 422} y={n ? 208 : 136} t="five calls, three IDs" c="s" />
        <G on="2-" dim>
          <T x={40} y={194} t={n ? "" : "A tool for the job"} c="n" a="start" />
          <Bot x={bot[0]} y={y2 + 2} />
          <Wire d={`M${bot[0] + 32} ${y2} H${n ? 92 : 250}`} run="2" />
          <G hot="2"><rect className="b" x={n ? 96 : 256} y={y2 - 34} width={n ? 176 : 332} height="68" rx="16" /></G>
          <T x={n ? 184 : 422} y={y2 + 6} t="orders_search" />
          <Wire d={n ? `M276 ${y2} H306` : `M592 ${y2} H738`} run="2" /><Ok x={n ? 326 : 760} y={y2} r={15} />
          <T x={n ? 184 : 422} y={y2 + 60} t="one call" c="s" />
        </G>
      </>
    );
  },
};
