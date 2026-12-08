import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { ProjectScreenshot as Screenshot } from "../lib/project-media";

export default function ProjectScreenshot({ screenshot }: { screenshot: Screenshot }) {
  return (
    <figure className="ed-case-media">
      <a className="ed-case-image" href={screenshot.src} target="_blank" rel="noopener"
        aria-label={`Open full-size screenshot of ${screenshot.title} in a new tab`}>
        <Image src={screenshot.src} alt={screenshot.alt} fill sizes="(max-width: 800px) 94vw, 1160px" />
        <span className="ed-expand"><Maximize2 size={17} aria-hidden="true" /></span>
      </a>
      <figcaption>
        <strong>{screenshot.title}</strong>
        <span>{screenshot.caption}</span>
      </figcaption>
    </figure>
  );
}
