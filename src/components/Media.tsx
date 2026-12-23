import { CoverArt } from "./CoverArt";
import type { Media as MediaType } from "@/data/projects";

export function Media({
  media,
  className = "",
  alt = "",
  art,
}: {
  media: MediaType;
  className?: string;
  alt?: string;
  /** shown when there is no image or video yet */
  art?: { title: string; tags?: string[]; sub?: string };
  /** @deprecated kept for older call sites */
  note?: string;
  /** @deprecated kept for older call sites */
  dual?: boolean;
}) {
  return (
    <div className={`media ${className}`.trim()}>
      {media.src ? (
        media.kind === "video" ? (
          <video src={media.src} autoPlay muted loop playsInline />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={media.src} alt={alt} loading="lazy" decoding="async" />
        )
      ) : (
        art && <CoverArt {...art} />
      )}
    </div>
  );
}
