/** Architecture as a 3D stack of layers (top = what users see, bottom = data). */
export function ArchDiagram({ layers }: { layers: { layer: string; items: string[] }[] }) {
  return (
    <div className="arch3d" role="list" aria-label="Architecture">
      {layers.map((l, i) => (
        <div className="arch-layer" role="listitem" key={l.layer} style={{ ["--i" as string]: i }}>
          <span className="arch-name">{l.layer}</span>
          <div className="arch-items">
            {l.items.map((it) => (
              <span className="arch-item" key={it}>{it}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
