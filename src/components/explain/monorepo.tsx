import { Doc, G, Ic, Move, No, Ok, T, Tip, Wire, type Drawing } from "./kit";

export const importRules: Drawing = {
  title: "Who may import whom",
  label:
    "Two apps, web and api, stand above four packages: contracts, db, ui and config. Arrows go down from the apps to the packages. An arrow up from a package to an app is crossed out, and so is the one between the two apps. What web needs from api goes through the contracts package.",
  steps: [
    { say: "Apps may import packages." },
    { say: "Packages never import apps." },
    { say: "And the two apps never import each other." },
    { say: "If web needs something from api, it goes through the contract." },
  ],
  h: [330, 390],
  draw: (n) => {
    const A = n ? [[84, 62], [276, 62]] : [[220, 62], [600, 62]], aw = n ? 132 : 190;
    const P = (n ? [[96, 236], [264, 236], [96, 326], [264, 326]] : [[110, 262], [310, 262], [510, 262], [710, 262]]) as [number, number][];
    const pw = n ? 144 : 168, top = A[0][1] + 34, low = P[0][1] - 28;
    return (
      <>
        <G on="1,2">
          <Wire d={n ? `M84 ${top} V${low - 6}` : `M170 ${top} C170 180 110 170 110 ${low - 6}`} run="1" /><Tip x={P[0][0] - (n ? 12 : 0)} y={low - 2} r={90} />
          <Wire d={n ? `M276 ${top} V${low - 6}` : `M650 ${top} C650 180 710 170 710 ${low - 6}`} run="1" /><Tip x={n ? 276 : 710} y={low - 2} r={90} />
          {!n && <><Wire d={`M250 ${top} C250 180 310 170 310 ${low - 6}`} run="1" /><Tip x={310} y={low - 2} r={90} /><Wire d={`M570 ${top} C570 180 510 170 510 ${low - 6}`} run="1" /><Tip x={510} y={low - 2} r={90} /></>}
        </G>
        <G on="2"><Wire cut d={n ? "M180 206 V112" : "M410 232 V122"} /><Tip x={n ? 180 : 410} y={n ? 108 : 118} r={270} /><No x={n ? 180 : 410} y={n ? 160 : 178} r={15} /></G>
        <G on="3"><Wire cut d={`M${A[0][0] + aw / 2 + 6} 62 H${A[1][0] - aw / 2 - 8}`} /><No x={n ? 180 : 410} y={62} r={n ? 13 : 15} /></G>
        <G on="4-">
          <Wire d={n ? `M84 ${top} V${low - 6}` : `M200 ${top} C200 170 120 160 120 ${low - 6}`} run="4" /><Tip x={n ? 84 : 120} y={low - 2} r={90} />
          <Wire d={n ? `M264 ${top} C264 170 120 150 120 ${low - 6}` : `M560 ${top} C560 190 170 150 150 ${low - 6}`} run="4" /><Tip x={n ? 120 : 150} y={low - 2} r={n ? 95 : 100} />
        </G>
        {(["web", "api"] as const).map((t, i) => (
          <Move key={t} x={A[i][0]} y={A[i][1]}><G hot="3,4"><rect className="b" x={-aw / 2} y="-30" width={aw} height="60" rx="14" /></G><Ic n={i ? "server" : "monitor"} x={n ? -36 : -52} y={0} s={24} /><T x={n ? 16 : 16} y={-1} t={t} c="n" /><T x={n ? 16 : 16} y={17} t={i ? "NestJS" : "Next.js"} c="s" /></Move>
        ))}
        {(["contracts", "db", "ui", "config"] as const).map((t, i) => (
          <Move key={t} x={P[i][0]} y={P[i][1]}>{i === 0 ? <G hot="4-"><rect className="b hb" x={-pw / 2} y="-26" width={pw} height="52" rx="12" /></G> : <rect className="b" x={-pw / 2} y="-26" width={pw} height="52" rx="12" />}<T x={0} y={5} t={t} /></Move>
        ))}
        <T x={n ? 14 : 26} y={20} t="apps" c="s" a="start" /><T x={n ? 180 : 410} y={n ? 378 : 316} t="packages" c="s" />
      </>
    );
  },
};

export const contract: Drawing = {
  title: "One contract that both sides have to agree with",
  label:
    "In the middle is the contract, a schema with fields. The form in web and the endpoint in api both use it. When one field is renamed in the contract, both sides stop compiling. When both use the new name, everything passes again.",
  steps: [
    { say: "The form and the API check their data with the same schema." },
    { say: "Somebody renames a field in the contract. Both apps stop compiling at once." },
    { say: "They compile again once both of them use the new name." },
  ],
  h: [256, 440],
  draw: (n) => {
    const c = n ? [180, 214] : [410, 128], a = n ? [180, 50] : [120, 128], b = n ? [180, 384] : [700, 128];
    const side = ([x, y]: number[], t: string, sub: string, old: string) => (
      <>
        <G hot="3-"><rect className="b" x={x - 98} y={y - 40} width="196" height="80" rx="14" /></G>
        <T x={x - 80} y={y - 12} t={t} c="n" a="start" /><T x={x + 80} y={y - 12} t={sub} c="s" a="end" />
        <G on="1,2"><T x={x - 80} y={y + 20} t={old} a="start" /></G><G on="3-"><T x={x - 80} y={y + 20} t="dueDate" a="start" /></G>
        <G on="2" pop><No x={x + 96} y={y - 38} r={14} /></G><G on="1,3-" pop><Ok x={x + 96} y={y - 38} r={14} /></G>
      </>
    );
    return (
      <>
        <Wire d={n ? `M180 94 V${c[1] - 80}` : `M222 128 H${c[0] - 86}`} run="1,3" rev /><Wire d={n ? `M180 ${c[1] + 80} V340` : `M${c[0] + 86} 128 H598`} run="1,3" />
        {side(a, "web", "form", "date")}
        {side(b, "api", "endpoint", "date")}
        <Doc x={c[0] - 78} y={c[1] - (n ? 74 : 88)} w={156} h={n ? 148 : 176} n={0} c="bt" />
        <T x={c[0] - 58} y={c[1] - (n ? 42 : 56)} t="contract" c="n" a="start" />
        {["customerId", "", "lines"].map((t, i) => t && <T key={t} x={c[0] - 58} y={c[1] - (n ? 10 : 18) + i * 28} t={t} a="start" />)}
        <G on="1"><T x={c[0] - 58} y={c[1] + (n ? 18 : 10)} t="date" a="start" /></G>
        <G on="2-"><rect className="ba" x={c[0] - 66} y={c[1] + (n ? 1 : -7)} width="78" height="24" rx="6" /><T x={c[0] - 58} y={c[1] + (n ? 18 : 10)} t="dueDate" a="start" /></G>
      </>
    );
  },
};
