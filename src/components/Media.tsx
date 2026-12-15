import { Icon } from "./icons";
import type { Media as MediaType } from "@/data/projects";

export function Media({
  media,
  className = "",
  note,
  dual = false,
  alt = "",
}: {
  media: MediaType;
  className?: string;
  note?: string;
  dual?: boolean;
  alt?: string;
}) {
  return (
    <div className={`media ${className}`.trim()}>
      {media.src ? (
        media.kind === "video" ? (
          <video src={media.src} autoPlay muted loop playsInline />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={media.src} alt={alt} />
        )
      ) : (
        <>
          <div className="media-badges">
            {(dual || media.kind === "image") && (
              <span className="media-badge">
                <Icon name="image" /> Image
              </span>
            )}
            {(dual || media.kind === "video") && (
              <span className="media-badge">
                <Icon name="video" /> Video
              </span>
            )}
          </div>
          {media.kind === "video" && (
            <span className="media-play">
              <Icon name="play" />
            </span>
          )}
          {note && <span className="media-note">{note}</span>}
        </>
      )}
    </div>
  );
}
