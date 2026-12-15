/** Text-only logo: "Safayat Hossen Alif". */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wm ${className}`.trim()}>
      Safayat Hossen <strong>Alif</strong>
    </span>
  );
}
