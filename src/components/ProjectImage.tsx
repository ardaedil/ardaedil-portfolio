import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { ProjectMedia } from "../lib/project-media";

export default function ProjectImage({ media }: { media: ProjectMedia }) {
  const { figure } = media;
  return (
    <figure className={figure ? "ed-case-media ed-case-published" : "ed-case-media"}>
      <a className="ed-case-image" href={media.src} target="_blank" rel="noopener"
        style={figure ? { aspectRatio: `${figure.width} / ${figure.height}` } : undefined}
        aria-label={`Open full-size ${figure ? "figure" : "screenshot"} of ${media.title} in a new tab`}>
        <Image src={media.src} alt={media.alt} fill
          sizes={figure ? "(max-width: 800px) calc(100vw - 40px), 752px" : "(max-width: 800px) 94vw, 1160px"} />
        <span className="ed-expand"><Maximize2 size={17} aria-hidden="true" /></span>
      </a>
      <figcaption>
        <strong>{media.title}</strong>
        <span>{media.caption}</span>
        {figure && <small className="ed-figure-credit">{figure.credit} <a href={figure.source}>Source paper</a></small>}
      </figcaption>
    </figure>
  );
}
