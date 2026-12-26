import { Doc, G, Ic, No, Ok, Pill, T, Wire, type Drawing } from "./kit";

export const stayLocal: Drawing = {
  title: "One download, then everything stays on your computer",
  label:
    "A model called Qwen is downloaded from the internet to a laptop once. After that the internet connection is cut. Questions and answers go back and forth inside the laptop, and your own code talks to the same model through a local address.",
  steps: [
    { say: "The model comes from the internet once." },
    { say: "After that you can cut the connection. It still works." },
    { say: "Your questions and its answers never leave the machine." },
    { say: "Your own code can ask it too, at an address on your computer." },
  ],
  h: [330, 430],
  draw: (n) => {
    const q = n ? [180, 208] : [500, 132], chat = n ? [82, 318] : [352, 132], code = n ? [278, 318] : [648, 132];
    const net = n ? [180, 44] : [96, 132], net2 = n ? "M180 78 V170" : "M140 116 C240 46 420 46 500 92";
    return (
      <>
        {n ? <><rect className="bt" x="16" y="132" width="328" height="248" rx="14" /><path className="b" d="M4 392 H356 L344 408 Q342 412 336 412 H24 Q18 412 16 408 Z" /></>
          : <><rect className="bt" x="258" y="18" width="484" height="246" rx="16" /><path className="b" d="M222 276 H778 L762 296 Q758 300 750 300 H250 Q242 300 238 296 Z" /></>}
        <G on="1"><Wire d={net2} run="1" /></G>
        <G on="2-"><Wire cut d={net2} /></G>
        <rect className="b" x={net[0] - 42} y={net[1] - 32} width="84" height="64" rx="32" />
        <Ic n="globe" x={net[0]} y={net[1]} s={30} />
        <T x={n ? net[0] + 54 : net[0]} y={n ? net[1] + 5 : net[1] + 54} t="Internet" a={n ? "start" : "middle"} />
        <G on="2-" pop><No x={n ? 180 : 209} y={n ? 106 : 83} r={14} /></G>
        <Wire d={n ? `M${chat[0]} ${chat[1] - 32} C${chat[0]} 250 100 ${q[1]} ${q[0] - 54} ${q[1]}` : `M${chat[0] + 36} ${chat[1] - 8} H${q[0] - 54}`} run="3" />
        <Wire d={n ? `M${chat[0] + 18} ${chat[1] - 32} C${chat[0] + 18} 262 112 ${q[1] + 20} ${q[0] - 54} ${q[1] + 20}` : `M${chat[0] + 36} ${chat[1] + 10} H${q[0] - 54}`} run="3" rev />
        <G on="4-" dim>
          <Wire d={n ? `M${code[0]} ${code[1] - 32} C${code[0]} 250 260 ${q[1]} ${q[0] + 54} ${q[1]}` : `M${code[0] - 36} ${code[1]} H${q[0] + 54}`} run="4" />
          <rect className="b" x={code[0] - 34} y={code[1] - 30} width="68" height="60" rx="10" /><Ic n="code" x={code[0]} y={code[1]} s={28} />
          <T x={code[0]} y={code[1] + 50} t="Your code" />
          <T x={n ? 180 : q[0]} y={n ? 268 : 238} t="localhost:11434" c="s" />
        </G>
        <G hot="3,4"><rect className="b hb" x={q[0] - 52} y={q[1] - 36} width="104" height="72" rx="14" /></G>
        <Ic n="cpu" x={q[0]} y={q[1] - 9} s={28} /><T x={q[0]} y={q[1] + 24} t="Qwen" />
        <rect className="b" x={chat[0] - 34} y={chat[1] - 30} width="68" height="60" rx="10" /><Ic n="chat" x={chat[0]} y={chat[1]} s={28} />
        <T x={chat[0]} y={chat[1] + 50} t="You" />
      </>
    );
  },
};

export const memoryFit: Drawing = {
  title: "Pick by memory: one 8 GB card, two models",
  label:
    "On a graphics card with 8 GB, the model qwen3.5:4b fits together with the conversation, so it runs fast. The model qwen3.5:9b is too big for the same card. The part that does not fit goes to normal RAM, which is much slower.",
  steps: [
    { say: "The model has to share the card's memory with your conversation." },
    { say: "qwen3.5:4b fits, with room left for the conversation. It runs fast." },
    { say: "qwen3.5:9b does not fit. The rest goes to normal RAM and the processor, which is much slower.", ms: 4600 },
  ],
  h: [300, 366],
  draw: (n) => {
    const u = n ? 27 : 52, x0 = n ? 14 : 30, card = 8 * u, ram = x0 + card + (n ? 14 : 30);
    const row = (y: number, on: string, name: string, size: number, spill: boolean) => {
      const m = size * u, talk = 2 * u, inCard = Math.min(talk, card - m - 8);
      return (
        <>
          <T x={x0} y={y - 14} t={n ? "Your card: 8 GB" : "Memory of your graphics card: 8 GB"} a="start" />
          <T x={ram} y={y - 14} t={n ? "RAM" : "Normal RAM"} a="start" c="s" />
          <rect className="b" x={x0} y={y} width={card} height="72" rx="12" />
          <rect className="hole" x={ram} y={y} width={n ? 84 : 160} height="72" rx="12" />
          <G on={on} dim>
            <rect className="bd" x={x0 + 6} y={y + 6} width={m - 6} height="60" rx="8" />
            <T x={x0 + m / 2} y={y + 41} t={name} c="m od" />
            <rect className="ba" x={x0 + m + 4} y={y + 6} width={inCard} height="60" rx="8" />
            {!spill && <Ic n="chat" x={x0 + m + 4 + inCard / 2} y={y + 36} />}
            {spill && <><rect className="ba" x={ram + 6} y={y + 6} width={talk - inCard + 26} height="60" rx="8" /><Ic n="chat" x={ram + 6 + (talk - inCard + 26) / 2} y={y + 36} /></>}
          </G>
        </>
      );
    };
    const y1 = n ? 46 : 46, y2 = n ? 230 : 206;
    return (
      <>
        {row(y1, "2-", "qwen3.5:4b", 4, false)}
        <G on="2-" pop><Pill x={n ? 58 : 706} y={n ? y1 + 98 : y1 + 36} t="Fast" c="bt" /><Ok x={n ? 90 : 738} y={n ? y1 + 84 : y1 + 21} r={11} /></G>
        {row(y2, "3-", "qwen3.5:9b", 7, true)}
        <G on="3-" pop><Pill x={n ? 88 : 732} y={n ? y2 + 98 : y2 + 36} t="Much slower" c="b" /><No x={n ? 146 : 791} y={n ? y2 + 84 : y2 + 21} r={11} /></G>
      </>
    );
  },
};

export const contextWindow: Drawing = {
  title: "The context is a window over your chat",
  label:
    "A long chat is drawn as twelve sheets. A window of about 4,000 tokens covers only the last three, so the model no longer sees the first nine. A window of 16,384 tokens covers all twelve.",
  steps: [
    { say: "Context is how much text the model can see at once. A short chat fits in it." },
    { say: "The chat grows and the window moves along. With about 4,000 tokens, the start drops out." },
    { say: "Raise num_ctx to 16384, and the window covers the whole chat. It needs more memory." },
  ],
  h: [184, 280],
  draw: (n) => {
    const W = n ? 44 : 50, gap = n ? 11 : 12, x0 = n ? 21 : 44, per = n ? 6 : 12, rowH = 92;
    const at = (i: number) => [x0 + (i % per) * (W + gap), (n ? 58 : 62) + Math.floor(i / per) * rowH] as const;
    const [sx, sy] = at(9), [ex] = at(11);
    return (
      <>
        {Array.from({ length: 12 }, (_, i) => {
          const [x, y] = at(i), full = i < 3 ? "1,3-" : i < 9 ? "3-" : "2-";
          return (
            <g key={i}>
              {i < 9 && <G on="2"><rect className="hole" x={x} y={y} width={W} height="62" rx="5" /></G>}
              <G on={full}><Doc x={x} y={y} w={W} h={62} /></G>
            </g>
          );
        })}
        <G on="1,2" at={`1:0,0 2:${sx - x0},${sy - at(0)[1]}`}><rect className="fence" x={x0 - 6} y={at(0)[1] - 13} width={ex - sx + W + 15} height="88" rx="14" /><T x={x0 + (ex - sx + W) / 2} y={at(0)[1] + 98} t="about 4,000 tokens" c="m acc" /></G>
        <G on="3-"><rect className="fence" x={x0 - 9} y={at(0)[1] - 13} width={per * (W + gap) - gap + 18} height={n ? 180 : 88} rx="14" /><T x={n ? 180 : 410} y={n ? 262 : 160} t="16,384 tokens" c="m acc" /></G>
        <T x={x0} y={n ? 28 : 30} t="Start of the chat" a="start" c="s" />
        {!n && <G on="2-"><T x={776} y={30} t="Now" a="end" c="s" /></G>}
      </>
    );
  },
};
