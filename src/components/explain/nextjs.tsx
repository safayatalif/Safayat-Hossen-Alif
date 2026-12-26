import { G, Ic, Ok, Pill, T, Win, Wire, type Drawing } from "./kit";

export const pageParts: Drawing = {
  title: "One page, three kinds of content",
  label:
    "A browser window with a page. The heading is static and is there at once. The product list is cached and comes with it. The cart and the user menu are personal. They first show a placeholder and stream in when they are ready.",
  steps: [
    { say: "Static parts, such as the heading, are there at once." },
    { say: "Cached parts, such as the product list, come with them." },
    { say: "Personal parts, such as the cart, show a placeholder first." },
    { say: "Then they stream in when they are ready." },
  ],
  h: [330, 460],
  draw: (n) => {
    const x = n ? 14 : 30, y = 14, w = n ? 332 : 470, h = n ? 286 : 300;
    const card = (i: number) => { const cw = (w - 40 - (n ? 20 : 28)) / 3; return [x + 20 + i * (cw + (n ? 10 : 14)), cw] as const; };
    const note = (i: number, on: string, name: string, how: string) => (
      <G on={on} dim key={name}>
        <rect className={["bd", "ba", "bt"][i]} x={n ? 18 : 556} y={n ? 328 + i * 44 : 52 + i * 88} width="18" height="18" rx="5" />
        <T x={n ? 46 : 586} y={n ? 342 + i * 44 : 67 + i * 88} t={name} c="n" a="start" /><T x={n ? 162 : 586} y={n ? 342 + i * 44 : 90 + i * 88} t={how} c="s" a="start" />
      </G>
    );
    return (
      <>
        <Win x={x} y={y} w={w} h={h} />
        <rect className="bd" x={x + 20} y={y + 42} width={w * 0.42} height="18" rx="5" /><path className="g" d={`M${x + 22} ${y + 78} h${w * 0.32}`} />
        <G on="2-">{[0, 1, 2].map((i) => { const [cx, cw] = card(i); return <g key={i}><rect className="ba" x={cx} y={y + 108} width={cw} height={n ? 84 : 96} rx="10" /><path className="g" d={`M${cx + 6} ${y + (n ? 212 : 226)} h${cw * 0.7} M${cx + 6} ${y + (n ? 228 : 244)} h${cw * 0.45}`} /></g>; })}</G>
        <G on="3"><rect className="hole" x={x + w - 104} y={y + 36} width="38" height="38" rx="10" /><rect className="hole" x={x + w - 56} y={y + 36} width="38" height="38" rx="19" /></G>
        <G on="4-" pop><rect className="bt" x={x + w - 104} y={y + 36} width="38" height="38" rx="10" /><Ic n="cart" x={x + w - 85} y={y + 55} s={20} /><rect className="bt" x={x + w - 56} y={y + 36} width="38" height="38" rx="19" /><Ic n="user" x={x + w - 37} y={y + 55} s={20} /></G>
        {note(0, "1-", "Static", "plain component")}
        {note(1, "2-", "Cached", '"use cache"')}
        {note(2, "3-", "Per request", "inside Suspense")}
      </>
    );
  },
};

export const oneCookie: Drawing = {
  title: "What one cookie does to a page",
  label:
    "A page is drawn as a tree of components. Before, one component deep in the tree reads a cookie and every part of the page becomes dynamic. With Cache Components only the part inside Suspense is dynamic, and the rest stays as it was.",
  steps: [
    { say: "One component, three levels down, reads a cookie." },
    { say: "Before, that could turn the whole page dynamic, without any warning." },
    { say: "With Cache Components, only the part inside Suspense renders for each request." },
  ],
  h: [330, 360],
  draw: (n) => {
    const c = n ? 180 : 330, d = n ? 82 : 120;
    const N: [number, number, string][] = [[c, 36, "Page"], [c - d, 130, "List"], [c + d, 130, "Header"], [c - d - d * 0.5, 230, ""], [c - d + d * 0.5, 230, ""], [c + d - (n ? 34 : 60), 230, "Logo"], [c + d + (n ? 46 : 60), 230, "User"]];
    const E: [number, number][] = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
    const w = n ? 66 : 92;
    return (
      <>
        {E.map(([a, b]) => <Wire key={`${a}${b}`} d={`M${N[a][0]} ${N[a][1] + 19} C${N[a][0]} ${N[a][1] + 54} ${N[b][0]} ${N[b][1] - 54} ${N[b][0]} ${N[b][1] - 19}`} />)}
        {N.map(([x, y, t], i) => (
          <g key={i}>
            <G on={i === 6 ? "1000" : "1,3-"}><rect className="bt" x={x - w / 2} y={y - 19} width={w} height="38" rx="10" /></G>
            {i === 6 ? <rect className="hole" x={x - w / 2} y={y - 19} width={w} height="38" rx="10" /> : <G on="2"><rect className="hole" x={x - w / 2} y={y - 19} width={w} height="38" rx="10" /></G>}
            {t && <T x={x} y={y + 5} t={t} />}
          </g>
        ))}
        <Pill x={N[6][0]} y={284} t="cookie" c="ba" />
        <G on="3-"><rect className="fence" x={N[6][0] - w / 2 - 10} y={200} width={w + 20} height="110" rx="16" /><T x={N[6][0] + (n ? 44 : 68)} y={n ? 332 : 260} t="Suspense" c="m acc" a={n ? "end" : "start"} /></G>
        {n ? <><rect className="bt" x="14" y="306" width="16" height="16" rx="5" /><T x={38} y={319} t="static, cached" c="s" a="start" /><rect className="hole" x="14" y="334" width="16" height="16" rx="5" /><T x={38} y={347} t="for each request" c="s" a="start" /></>
          : <><rect className="bt" x="622" y="28" width="18" height="18" rx="5" /><T x={652} y={42} t="static or cached" c="s" a="start" /><rect className="hole" x="622" y="60" width="18" height="18" rx="5" /><T x={652} y={74} t="for each request" c="s" a="start" /></>}
      </>
    );
  },
};

export const heavyPart: Drawing = {
  title: "Load the light part early, keep the heavy part for the click",
  label:
    "On the left is a page with a link. While the link is on screen, the title and the price of the product page load early. The two hundred reviews wait. When the visitor clicks, the reviews load too.",
  steps: [
    { say: "While the link is only on screen, the product's title and price load early." },
    { say: "The two hundred reviews wait behind navigation()." },
    { say: "They load on the real click." },
  ],
  h: [320, 470],
  draw: (n) => {
    const a = n ? [70, 10, 220, 120] : [30, 60, 250, 180], b = n ? [40, 200, 280, 256] : [480, 14, 310, 286];
    return (
      <>
        <Win x={a[0]} y={a[1]} w={a[2]} h={a[3]} /><path className="g" d={`M${a[0] + 20} ${a[1] + 44} h${a[2] * 0.6}`} />
        <G hot="1,3"><rect className="b" x={a[0] + 18} y={a[1] + (n ? 64 : 76)} width={n ? 150 : 170} height="38" rx="10" /></G><T x={a[0] + 34} y={a[1] + (n ? 88 : 100)} t="Open product" a="start" />
        <Pointer x={a[0] + (n ? 160 : 176)} y={a[1] + (n ? 92 : 104)} />
        <Wire d={n ? "M150 134 V196" : "M284 130 H476"} run="1" />
        <Win x={b[0]} y={b[1]} w={b[2]} h={b[3]} />
        <G on="1-"><rect className="ba" x={b[0] + 18} y={b[1] + 38} width="70" height="70" rx="10" /><T x={b[0] + 104} y={b[1] + 62} t="Title" c="n" a="start" /><T x={b[0] + 104} y={b[1] + 92} t="Price" c="n" a="start" /><Ok x={b[0] + b[2] - 26} y={b[1] + 58} r={11} /></G>
        <T x={b[0] + 20} y={b[1] + 142} t="200 reviews" a="start" />
        <G on="1,2"><rect className="hole" x={b[0] + 18} y={b[1] + 156} width={b[2] - 36} height={n ? 82 : 112} rx="10" /></G>
        <G on="2" pop><Ic n="clock" x={b[0] + b[2] / 2} y={b[1] + (n ? 197 : 212)} s={34} /></G>
        <G on="3-">{Array.from({ length: n ? 4 : 5 }, (_, i) => <path key={i} className="g" d={`M${b[0] + 24} ${b[1] + 168 + i * 21} h${(b[2] - 60) * (i % 2 ? 0.7 : 1)}`} />)}<Ok x={b[0] + b[2] - 26} y={b[1] + 138} r={11} /><Wire d={n ? "M210 134 V196" : "M284 170 H476"} run="3" /></G>
      </>
    );
  },
};
/** mouse pointer that presses on the last step */
const Pointer = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x} ${y})`}><G at="1:16,12 3:0,0"><path className="bd ptr" d="M0 0 L22 9 L12.5 13 L9 22.5 Z" /></G></g>
);
