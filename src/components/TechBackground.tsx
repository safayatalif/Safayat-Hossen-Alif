import { Icon, type IconName } from "./icons";

type G = { t: string; top: string; left: string; size: number };
type I = { name: IconName; top: string; left: string; size: number; dur: number };

const GLYPHS: G[] = [
  { t: "</>", top: "6%", left: "5%", size: 22 },
  { t: "const dev = true;", top: "15%", left: "88%", size: 18 },
  { t: "{ }", top: "27%", left: "3%", size: 20 },
  { t: "git commit -m", top: "36%", left: "72%", size: 15 },
  { t: "() => {}", top: "49%", left: "2%", size: 18 },
  { t: "npm run dev", top: "58%", left: "90%", size: 16 },
  { t: "[ ]", top: "67%", left: "6%", size: 20 },
  { t: "docker up", top: "77%", left: "86%", size: 15 },
  { t: "return 0;", top: "86%", left: "4%", size: 16 },
  { t: "async/await", top: "22%", left: "44%", size: 14 },
  { t: "SELECT *", top: "72%", left: "40%", size: 15 },
  { t: "./deploy.sh", top: "92%", left: "60%", size: 15 },
];

const ICONS: I[] = [
  { name: "laptop", top: "10%", left: "66%", size: 50, dur: 16 },
  { name: "keyboard", top: "19%", left: "24%", size: 42, dur: 19 },
  { name: "mouse", top: "30%", left: "84%", size: 40, dur: 21 },
  { name: "terminal", top: "41%", left: "33%", size: 46, dur: 17 },
  { name: "database", top: "52%", left: "60%", size: 44, dur: 23 },
  { name: "server", top: "62%", left: "28%", size: 46, dur: 18 },
  { name: "cpu", top: "70%", left: "68%", size: 42, dur: 20 },
  { name: "gitBranch", top: "82%", left: "50%", size: 40, dur: 22 },
  { name: "cloud", top: "88%", left: "78%", size: 44, dur: 19 },
  { name: "cursor", top: "12%", left: "48%", size: 38, dur: 24 },
  { name: "code", top: "45%", left: "90%", size: 40, dur: 16 },
  { name: "monitor", top: "60%", left: "10%", size: 44, dur: 20 },
];

export function TechBackground({ compact = false }: { compact?: boolean }) {
  const glyphs = compact ? GLYPHS.slice(0, 4) : GLYPHS;
  const icons = compact ? ICONS.slice(0, 3) : ICONS;
  return (
    <div className="techbg" aria-hidden="true">
      {glyphs.map((g, i) => (
        <span key={`g${i}`} className="g" style={{ top: g.top, left: g.left, fontSize: g.size }}>
          {g.t}
        </span>
      ))}
      {icons.map((ic, i) => (
        <span
          key={`i${i}`}
          className="ic"
          style={{ top: ic.top, left: ic.left, width: ic.size, height: ic.size, animationDuration: `${ic.dur}s` }}
        >
          <Icon name={ic.name} />
        </span>
      ))}
    </div>
  );
}
