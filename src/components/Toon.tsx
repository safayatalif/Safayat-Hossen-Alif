import { ToonStage } from "./Solid";

/**
 * Cartoon of Safayat, drawn from the hero photo
 * (wavy dark hair, short beard, black polo, watch on the left wrist).
 * The head turns and the eyes look around with the scroll: the page sets
 * --lx (-1 … 1, left/right) and --ly on <html>, see ScrollFX.
 * Where the browser can, the same figure stands there in 3D (lib/gl/toon.ts) and this drawing steps back.
 */
export function Toon({ pose = "stand", className = "" }: { pose?: "stand" | "wave"; className?: string }) {
  return (
    <ToonStage pose={pose} className={className}>
    <svg className={`toon toon-${pose}`} viewBox="0 0 360 600" role="img" aria-label="Cartoon of Safayat">
      <ellipse className="t-shadow" cx="180" cy="596" rx="120" ry="10" />
      <g className="t-body">
        {/* arms */}
        <path className="t-skin" d="M60 468 C58 510 64 548 76 576 L100 570 C96 540 94 505 94 474 Z" />
        {pose === "stand" ? (
          <g className="t-arm-r">
            <path className="t-skin" d="M300 468 C302 510 296 548 284 576 L260 570 C264 540 266 505 266 474 Z" />
            <rect className="t-watch" x="264" y="540" width="30" height="16" rx="5" />
            <circle className="t-watch-f" cx="279" cy="548" r="5" />
          </g>
        ) : (
          <g className="t-arm-r t-wave">
            <path className="t-skin" d="M290 392 C304 350 312 306 318 262 L340 264 C336 308 326 352 312 398 Z" />
            <ellipse className="t-skin" cx="330" cy="250" rx="15" ry="18" />
            <path className="t-line-s" d="M320 238 L322 226 M330 234 L331 220 M340 238 L342 226" />
            <rect className="t-watch" x="302" y="300" width="28" height="15" rx="5" transform="rotate(10 316 307)" />
            <path className="t-sh" d="M274 372 C292 366 306 372 314 392 L288 410 Z" />
          </g>
        )}
        {/* torso */}
        <path className="t-sh" d="M86 372 C100 348 136 336 156 330 L204 330 C224 336 260 348 274 372 L272 600 L88 600 Z" />
        <path className="t-sh" d="M88 372 C70 380 60 420 57 470 L96 478 L94 420 Z" />
        {pose === "stand" && <path className="t-sh" d="M272 372 C290 380 300 420 303 470 L264 478 L266 420 Z" />}
        <path className="t-hem" d="M57 466 L96 474 M303 466 L264 474" />
        <path className="t-fold" d="M120 430 C126 470 124 520 118 560 M240 430 C234 470 236 520 242 560" />
        {/* neck + collar */}
        <path className="t-skin t-neck" d="M157 268 L157 334 Q180 348 203 334 L203 268 Z" />
        <path className="t-skin-d" d="M162 332 L180 366 L198 332 Z" />
        <path className="t-collar" d="M156 328 L180 368 L146 362 L136 340 Z M204 328 L180 368 L214 362 L224 340 Z" />
        <rect className="t-placket" x="174" y="366" width="12" height="64" rx="2" />
        <circle className="t-btn" cx="180" cy="384" r="2.6" />
        <circle className="t-btn" cx="180" cy="410" r="2.6" />
      </g>

      <g className="t-head">
        <ellipse className="t-skin t-ear t-ear-l" cx="117" cy="208" rx="11" ry="18" />
        <ellipse className="t-skin t-ear t-ear-r" cx="243" cy="208" rx="11" ry="18" />
        <path className="t-skin t-face" d="M118 172 C118 118 242 118 242 172 L240 230 C236 270 210 298 180 300 C150 298 124 270 120 230 Z" />
        <path className="t-beard" d="M121 228 C125 270 152 300 180 302 C208 300 235 270 239 228 C232 258 214 278 198 282 C190 272 170 272 162 282 C146 278 128 258 121 228 Z" />
        <g className="t-feat">
          <path className="t-brow" d="M140 186 Q155 177 171 184" />
          <path className="t-brow" d="M189 184 Q205 177 220 186" />
          <g className="t-eyes">
            <ellipse className="t-white" cx="156" cy="203" rx="11" ry="6.5" />
            <ellipse className="t-white" cx="204" cy="203" rx="11" ry="6.5" />
            <g className="t-pupils">
              <circle className="t-iris" cx="156" cy="203" r="5.2" />
              <circle className="t-iris" cx="204" cy="203" r="5.2" />
              <circle className="t-pupil" cx="156" cy="203" r="2.6" />
              <circle className="t-pupil" cx="204" cy="203" r="2.6" />
              <circle className="t-glint" cx="158" cy="201" r="1.4" />
              <circle className="t-glint" cx="206" cy="201" r="1.4" />
            </g>
            <path className="t-lid" d="M144 200 Q156 193 168 200 M192 200 Q204 193 216 200" />
          </g>
          <path className="t-nose" d="M181 206 C179 222 173 232 175 238 C179 242 187 242 191 238" />
          <path className="t-stache" d="M160 254 C170 246 190 246 200 254 C192 251 168 251 160 254 Z" />
          <path className="t-mouth" d="M166 262 Q180 269 194 262" />
          <ellipse className="t-chin" cx="180" cy="287" rx="13" ry="7" />
        </g>
        <g className="t-hair">
          <path d="M110 198 C98 152 102 104 136 86 C150 64 184 58 206 70 C230 60 260 80 256 112 C268 132 260 172 250 198 C246 172 240 152 228 144 C208 152 172 150 150 138 C136 152 124 172 118 198 Z" />
          <path d="M148 138 C156 156 176 158 188 144 C182 160 164 166 150 156 Z" />
          <g className="t-curls">
            <circle cx="132" cy="96" r="13" />
            <circle cx="152" cy="78" r="14" />
            <circle cx="178" cy="70" r="14" />
            <circle cx="204" cy="72" r="14" />
            <circle cx="228" cy="82" r="13" />
            <circle cx="246" cy="102" r="12" />
            <circle cx="118" cy="122" r="11" />
          </g>
          <path className="t-hair-hi" d="M150 92 C166 82 184 80 200 86 M206 96 C220 92 234 98 240 110" />
        </g>
      </g>
    </svg>
    </ToonStage>
  );
}
