/** A small hand-drawn agent robot. Its eyes follow the same --lx/--ly as the cartoon. */
export function Bot({ say, className = "" }: { say?: string; className?: string }) {
  return (
    <div className={`bot ${className}`.trim()} aria-hidden="true">
      {say && <span className="bot-say">{say}</span>}
      <svg viewBox="0 0 200 230">
        <ellipse className="b-shadow" cx="100" cy="222" rx="46" ry="6" />
        <g className="b-all">
          <line className="b-ant" x1="100" y1="42" x2="100" y2="18" />
          <circle className="b-ant-b" cx="100" cy="14" r="7" />
          <rect className="b-ear" x="28" y="70" width="16" height="34" rx="8" />
          <rect className="b-ear" x="156" y="70" width="16" height="34" rx="8" />
          <rect className="b-head" x="40" y="40" width="120" height="94" rx="34" />
          <rect className="b-screen" x="54" y="56" width="92" height="62" rx="22" />
          <g className="b-eyes">
            <rect className="b-eye" x="74" y="74" width="14" height="20" rx="7" />
            <rect className="b-eye" x="112" y="74" width="14" height="20" rx="7" />
          </g>
          <path className="b-smile" d="M88 104 Q100 112 112 104" />
          <g className="b-arm-l"><path className="b-limb" d="M70 156 C54 164 46 178 44 192" /><circle className="b-hand" cx="44" cy="196" r="8" /></g>
          <g className="b-arm-r"><path className="b-limb" d="M130 156 C146 150 156 138 162 122" /><circle className="b-hand" cx="164" cy="117" r="8" /></g>
          <rect className="b-body" x="66" y="140" width="68" height="62" rx="22" />
          <rect className="b-panel" x="84" y="156" width="32" height="20" rx="6" />
          <path className="b-code" d="M92 162 L88 166 L92 170 M108 162 L112 166 L108 170" />
          <rect className="b-leg" x="78" y="198" width="14" height="18" rx="7" />
          <rect className="b-leg" x="108" y="198" width="14" height="18" rx="7" />
        </g>
      </svg>
    </div>
  );
}
