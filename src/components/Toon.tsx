import { ToonStage } from "./Solid";
import { BOTH, STAND, WAVE } from "./toon-paths";

/**
 * Cartoon of Safayat: simple round shapes, hair swept back, short beard, black polo, watch on the left wrist.
 * The head turns and the eyes look around with the scroll: the page sets
 * --lx (-1 … 1, left/right) and --ly on <html>, see ScrollFX.
 * Where the browser can, the same figure stands there in 3D (lib/gl/toon.ts) and this drawing steps back.
 */
export function Toon({ pose = "stand", className = "" }: { pose?: "stand" | "wave"; className?: string }) {
  const wave = pose === "wave", side = wave ? WAVE : STAND;
  // the outlines are those of the standing figure; the waving one is a little smaller, to leave room for the arm
  const fit = wave ? "translate(180 352) scale(.926) translate(-180 -360)" : undefined;
  return (
    <ToonStage pose={pose} className={className}>
    <svg className={`toon toon-${pose}`} viewBox="0 0 360 600" role="img" aria-label="Cartoon of Safayat">
      <ellipse className="t-shadow" cx="180" cy="596" rx="120" ry="10" />
      <g className="t-body">
        <path className="t-skin" d={side.limb} />
        <g transform={fit}>
          <path className="t-skin" d={BOTH.limbL} />
          <path className="t-skin t-neck" d="M143 316h74v64h-74z" />
        </g>
        <path className="t-sh" d={side.shirt} />
        <path className="t-hem" d={side.hem} />
        {!wave && <Watch {...STAND} />}
        <g transform={fit}>
          <path className="t-hem" d={BOTH.hemL} />
          <path className="t-skin" d="M143 330h74v22L180 421 143 352z" />
          <path className="t-hem" d={BOTH.placket} />
          <path className="t-collar" d={BOTH.collar} />
          <circle className="t-btn" cx="180" cy="440" r="4" />
          <circle className="t-btn" cx="180" cy="471" r="4" />
        </g>
        {wave && (
          <g className="t-wave">
            <path className="t-skin" d={WAVE.fore} />
            <Watch {...WAVE} />
          </g>
        )}
      </g>

      <g transform={fit}>
      <g className="t-head">
        <path className="t-skin" d={BOTH.face} />
        <path className="t-beard" d={BOTH.beard} />
        <g className="t-feat">
          <g className="t-eyes">
            <ellipse className="t-white" cx="143.4" cy="220" rx="17.4" ry="16.4" />
            <ellipse className="t-white" cx="216.6" cy="220" rx="17.4" ry="16.4" />
            <g className="t-pupils">
              {[143.8, 216.2].map((x) => (
                <g key={x}>
                  <circle className="t-iris" cx={x} cy="220.5" r="11.4" />
                  <circle className="t-pupil" cx={x} cy="220.5" r="6.3" />
                  <circle className="t-glint" cx={x - 4} cy="216" r="3.1" />
                </g>
              ))}
            </g>
            <path className="t-lid" d="M126 215.5Q143.4 195 161 215.5M199 215.5Q216.6 195 234 215.5" />
          </g>
          <path className="t-brow" d={BOTH.brow} />
          <path className="t-nose" d="M168 247Q180 262 192 247" />
          <path className="t-maw" d={BOTH.maw} />
          <path className="t-glint" d={BOTH.teeth} />
          <path className="t-stache" d={BOTH.stache} />
        </g>
        <g className="t-hair">
          <path d={BOTH.hair} />
          <path className="t-hair-hi" d="M141 88Q172 108 181 148M232 91Q228 122 217 148M73 141Q98 133 122 137M252 143Q266 141 280 150" />
        </g>
      </g>
      </g>
    </svg>
    </ToonStage>
  );
}

function Watch({ strap, steel, dial }: { strap: string; steel: string; dial: string }) {
  return <><path className="t-strap" d={strap} /><path className="t-watch" d={steel} /><path className="t-watch-f" d={dial} /></>;
}
