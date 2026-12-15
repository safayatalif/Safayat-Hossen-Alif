import { ALIF_PATH } from "@/lib/alif";

/** Logo mark: dark tile with the Arabic letter Alif (ا) — the "Alif" in Safayat Hossen Alif. */
export function LogoMark() {
  return (
    <span className="logo-mark">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect className="lr" width="64" height="64" rx="16" />
        <path className="la" d={ALIF_PATH} transform="translate(26.25,52)" />
      </svg>
    </span>
  );
}

/** Full wordmark: "Safayat Hossen Alif" + a blinking ا cursor. */
export function Wordmark() {
  return (
    <span className="wm">
      Safayat Hossen <strong>Alif</strong>
      <svg className="wm-cursor" viewBox="-1 -42 14 44" aria-hidden="true">
        <path d={ALIF_PATH} />
      </svg>
    </span>
  );
}
