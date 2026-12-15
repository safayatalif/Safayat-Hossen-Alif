/**
 * Generated cover art for projects and posts that don't have a screenshot yet.
 * A 3D stack of "layers" (CSS transforms) labelled with the project's stack, plus the title.
 * Drop a real image into the project's `cover.src` and it replaces this automatically.
 */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export function CoverArt({ title, tags = [], sub }: { title: string; tags?: string[]; sub?: string }) {
  const h = hash(title);
  const variant = h % 3;
  const layers = (tags.length ? tags : ["UI", "API", "Data"]).slice(0, 3);
  const initials = title
    .replace(/[—–-].*$/, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <div className={`cover-art v${variant}`} style={{ ["--hue" as string]: `${(h % 40) - 20}deg` }}>
      <div className="ca-glow" />
      <div className="ca-stack" aria-hidden="true">
        {layers.map((l, i) => (
          <div className="ca-layer" key={l} style={{ ["--i" as string]: i }}>
            <span>{l}</span>
          </div>
        ))}
        <div className="ca-top" style={{ ["--i" as string]: layers.length }}>
          <b>{initials}</b>
        </div>
      </div>
      <div className="ca-text">
        {sub && <span className="ca-sub">{sub}</span>}
        <span className="ca-title">{title}</span>
      </div>
    </div>
  );
}
