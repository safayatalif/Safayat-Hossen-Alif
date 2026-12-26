import { Doc, G, Ic, Move, Ok, Person, T, Wire, type Drawing } from "./kit";

export const widerCircle: Drawing = {
  title: "The circle you look after gets wider",
  label:
    "Three stops along a rising line. As an implementation engineer you stand beside the people who use the software. As a software engineer you sit in front of the code. As a lead, a wide circle holds the product and the whole team.",
  steps: [
    { say: "Implementation: you see what happens after the release, next to the people who use it." },
    { say: "Development: you learn why it is slow, and what protects a payment." },
    { say: "Lead: the work moves from your keyboard to everything around it." },
  ],
  h: [384, 684],
  draw: (n) => {
    const s = n ? [[92, 110], [92, 300], [180, 520]] : [[116, 250], [362, 200], [652, 168]], R = n ? [62, 62, 108] : [74, 74, 132];
    const lab = (i: number, t: string, sub: string) => (n && i < 2 ? <><T x={176} y={s[i][1] - 4} t={t} c="n" a="start" /><T x={176} y={s[i][1] + 18} t={sub} c="s" a="start" /></> : <><T x={s[i][0]} y={s[i][1] + R[i] + 28} t={t} c="n" /><T x={s[i][0]} y={s[i][1] + R[i] + 49} t={sub} c="s" /></>);
    return (
      <>
        <Wire d={n ? "M92 176 V234" : `M192 236 L286 214`} run="2" /><Wire d={n ? "M92 366 C92 396 116 404 122 424" : "M438 190 L516 180"} run="3" />
        <G on="1-" dim>
          <circle className="hole" cx={s[0][0]} cy={s[0][1]} r={R[0]} />
          <Move x={s[0][0]} y={s[0][1]}><Person x={-24} y={6} c="ba" /><Person x={26} y={6} c="bt" /></Move>
          {lab(0, "Implementation", "beside the users")}
        </G>
        <G on="2-" dim>
          <circle className="hole" cx={s[1][0]} cy={s[1][1]} r={R[1]} />
          <Move x={s[1][0]} y={s[1][1]}><Person x={0} y={-14} c="ba" /><rect className="b" x="-34" y="6" width="68" height="38" rx="6" /><Ic n="code" x={0} y={25} s={22} /></Move>
          {lab(1, "Development", "in front of the code")}
        </G>
        <G on="3-" dim>
          <circle className="fence" cx={s[2][0]} cy={s[2][1]} r={R[2]} />
          <Move x={s[2][0]} y={s[2][1]}>
            {(n ? [[-58, -34], [58, -34], [-56, 42], [56, 42]] : [[-74, -44], [74, -44], [-74, 50], [74, 50]]).map(([x, y], i) => <g key={i}><path className="w" d={`M${x * 0.36} ${y * 0.36} L${x * 0.62} ${y * 0.62}`} />{i === 1 ? <><rect className="b" x={x - 24} y={y - 20} width="48" height="40" rx="8" /><Ic n="rocket" x={x} y={y} s={22} /></> : i === 2 ? <Doc x={x - 18} y={y - 24} w={36} h={46} n={3} /> : <Person x={x} y={y} c="bt" />}</g>)}
            <Person x={0} y={2} c="ba" />
          </Move>
          {lab(2, "Lead", "the product and the people")}
        </G>
      </>
    );
  },
};

export const vagueRequest: Drawing = {
  title: "From one big sentence to pieces you can finish",
  label:
    "The sentence: we need a customer portal, stands in one big block. It is cut into six pieces. The pieces then stand in a row, in order, and after the second one there is already something useful to show.",
  steps: [
    { say: '"We need a customer portal" is not a task yet.' },
    { say: "Cut it into pieces that one person can finish in a few days." },
    { say: "Then put them in an order that shows something useful early." },
  ],
  h: [272, 330],
  draw: (n) => {
    const cw = n ? 88 : 104, ch = n ? 62 : 66, cols = 3, cx = n ? 48 : 254, cy = n ? 60 : 62;
    const mess = [3, 0, 4, 1, 5, 2];
    const spot = (k: number) => (n ? [16 + (k % 3) * 116, 96 + Math.floor(k / 3) * 150] : [26 + k * 132, 118]);
    return (
      <>
        {mess.map((k, i) => {
          const x = cx + (i % cols) * cw, y = cy + Math.floor(i / cols) * ch, [fx, fy] = spot(k);
          const gx = (i % cols) - 1, gy = Math.floor(i / cols) - 0.5;
          return (
            <Move key={i} x={x} y={y}><G at={`1:0,0 2:${gx * 16},${gy * 22} 3:${fx - x},${fy - y}`}>
              <G hot="3-"><rect className={k < 2 ? "ba" : "bt"} x="0" y="0" width={cw} height={ch} rx="9" /></G>
              <G on="3-"><T x={cw / 2} y={ch / 2 + 7} t={String(k + 1)} c="n" /></G>
            </G></Move>
          );
        })}
        <G on="1"><rect className="b" x={cx - 6} y={cy - 6} width={cw * 3 + 12} height={ch * 2 + 12} rx="14" /><T x={cx + cw * 1.5} y={cy + ch - 4} t={n ? '"We need a\ncustomer portal"' : '"We need a customer portal"'} c="n" lh={22} /></G>
        <G on="2-"><T x={n ? 180 : 410} y={28} t={'"We need a customer portal"'} c="s" /></G>
        <G on="3-">
          {n ? <><path className="la" d="M16 176 V184 Q16 190 22 190 H214 Q220 190 220 184 V176" /><Ok x={118} y={190} r={12} /><T x={118} y={222} t="something useful, early" c="m acc" /></>
            : <><path className="la" d="M26 200 V210 Q26 218 34 218 H254 Q262 218 262 210 V200" /><Ok x={144} y={218} r={13} /><T x={144} y={254} t="something useful, early" c="m acc" /></>}
        </G>
      </>
    );
  },
};
