import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { oxpalPaper } from "./portfolio-v2";

export type ProjectMedia = {
  src: string;
  alt: string;
  title: string;
  caption: string;
  note?: string;
  figure?: { width: number; height: number; credit: string; source: string };
};

const oxpalCredit = "Özkurt et al. First published in HCI International 2024 – Late Breaking Posters, CCIS vol. 2321, p. 17 (2025), by Springer Nature.";

const mediaByProject: Record<string, ProjectMedia[]> = {
  tactiq: [
    {
      src: "/projects/tactiq-contact.webp",
      alt: "Two simulated ball paths ending in an attacking flick under persistent marking and a defensive header under balanced coverage",
      title: "First contact",
      caption: "In this synthetic replay, the white line traces the ball. Mint defenders travel 20.06 m collectively on the left and 24.60 m on the right.",
      note: "Synthetic corner simulation",
    },
    {
      src: "/projects/tactiq-setup.webp",
      alt: "Identical starting positions for both strategies with lines between nearby players",
      title: "Before the kick",
      caption: "The demo starts with 11 fictional players. Lines connect players less than five metres apart.",
    },
  ],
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
  "people-connect": [
    {
      src: "/projects/people-connect-explorer.webp",
      alt: "People Connect offline prototype showing a fictional Family Medicine reporting hierarchy with a selected position and its details",
      title: "Organization explorer",
      caption: "Explore a fictional role, its reporting line, and position details in the offline demo.",
      note: "Fictional demo data",
    },
    {
      src: "/projects/people-connect-task-search.webp",
      alt: "People Connect demo mapping a fictional grant submission task to an example team and two positions",
      title: "Task-to-team search",
      caption: "A fictional grant submission task mapped to an example support team and roles.",
    },
  ],
  oxpal: [
    {
      src: "/projects/oxpal-figure-2.webp",
      alt: "Red 3D-printed OxPal sphere with a finger sensor opening on one side",
      title: "3D-printed prototype",
      caption: "Figure 2 shows the physical housing for the finger sensor.",
      note: "Prototype photo · Figure 2",
      figure: { width: 1001, height: 1001, credit: oxpalCredit, source: oxpalPaper },
    },
    {
      src: "/projects/oxpal-figure-3.webp",
      alt: "CAD rendering of OxPal’s internal mounting frame with an Arduino board on the lower level",
      title: "Internal hardware layout",
      caption: "Figure 3 shows the internal frame that holds the electronics inside the sphere.",
      figure: { width: 1001, height: 780, credit: oxpalCredit, source: oxpalPaper },
    },
  ],
};

export function getProjectMedia(slug: string): ProjectMedia[] {
  return (mediaByProject[slug] ?? []).filter(({ src }) =>
    existsSync(join(process.cwd(), "public", src.slice(1))),
  );
}
