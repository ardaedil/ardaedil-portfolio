import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

export type ProjectScreenshot = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  note?: string;
};

const screenshots: Record<string, ProjectScreenshot[]> = {
  agentseo: [
    {
      src: "/projects/agentseo-evaluation.webp",
      alt: "AgentSEO billing evaluation comparing reliable and fallible MockAgent variants across tool selection, safety, and task success",
      title: "Evaluation results",
      caption: "A billing benchmark run locally with deterministic MockAgent variants.",
      note: "Synthetic MockAgent benchmark",
    },
    {
      src: "/projects/agentseo-compatibility.webp",
      alt: "AgentSEO compatibility check showing changes to tool descriptions, baseline and candidate scores, and a passing verdict",
      title: "Compatibility check",
      caption: "The local MockAgent run compares a baseline and candidate OpenAPI interface against the same contracts.",
    },
    {
      src: "/projects/agentseo-trace.webp",
      alt: "AgentSEO execution timeline and deterministic evaluator output for a failed synthetic billing task",
      title: "Execution trace",
      caption: "A fallible MockAgent task with an unexpected tool call and the corresponding evaluator output.",
    },
    {
      src: "/projects/agentseo-dashboard.webp",
      alt: "AgentSEO dashboard showing the seeded billing project and recent sandboxed benchmarks",
      title: "Dashboard",
      caption: "The credential-free billing demo and its synthetic benchmark runs.",
    },
  ],
  paltune: [
    {
      src: "/projects/paltune-landing.webp",
      alt: "Paltune pilot landing page, branded GripLab, with its labeled racket-grip concept illustration",
      title: "Pilot landing page",
      caption: "The local pilot site, including the concept illustration shown in the application.",
    },
    {
      src: "/projects/paltune-pilot.webp",
      alt: "Paltune pilot interest form with fields for racket setup, grip feedback, and price interest",
      title: "Pilot interest form",
      caption: "The local form before submission.",
    },
  ],
  "varlens-ai": [
    {
      src: "/projects/varlens-results.webp",
      alt: "VARLens AI showing a synthetic pitch clip, sample predictions with confidence scores, and referee review focus points",
      title: "Analysis results interface",
      caption: "Deterministic development output from a synthetic clip using the local stub backend.",
      note: "Deterministic demo result",
    },
    {
      src: "/projects/varlens-workbench.webp",
      alt: "VARLens AI workbench with clip upload, review scope, and duration controls",
      title: "Analysis workbench",
      caption: "The local upload interface and its supported review scope.",
    },
  ],
};

export function getProjectMedia(slug: string): ProjectScreenshot[] {
  return (screenshots[slug] ?? []).filter(({ src }) =>
    existsSync(join(process.cwd(), "public", src.slice(1))),
  );
}
