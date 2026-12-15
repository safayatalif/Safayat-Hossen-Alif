/** Text-only logotype: "Safayat Hossen Alif" in bold Syne. Stacks to two lines on small screens so the full name always shows. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`.trim()}>
      <span className="wm-a">Safayat Hossen</span> <strong>Alif<i className="wm-dot" aria-hidden="true" /></strong>
    </span>
  );
}
