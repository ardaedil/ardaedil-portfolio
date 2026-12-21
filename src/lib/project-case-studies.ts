import type { ProjectSlug } from "./portfolio-v2";

type CaseStudy = {
  role: string;
  facts: Array<{ value: string; label: string }>;
  sections: Array<{ title: string; paragraphs: string[] }>;
  technologies: Array<{ label: string; description: string }>;
  reference?: { href: string; label: string };
};

export const caseStudies: Record<ProjectSlug, CaseStudy> = {
  tactiq: {
    role: "Independent research and development",
    facts: [
      { value: "7", label: "Bundesliga matches in the tracking data" },
      { value: "48 of 57", label: "Corners aligned with tracking data" },
      { value: "86", label: "Paired simulations compared" },
    ],
    sections: [
      {
        title: "Who covers the far post?",
        paragraphs: [
          "When a defender follows a runner toward the ball, someone else has to cover the space they leave behind. I wanted to see how much that decision matters on a corner kick. So I built TactIQ to replay the same delivery with different instructions for the defenders.",
        ],
      },
      {
        title: "From player positions to a replay",
        paragraphs: [
          "I represented each player as a point in a moving graph. That lets a motion model learn how players respond to nearby teammates and opponents. I used professional tracking data to evaluate motion forecasts on matches held out of training.",
          "For the simulation, I fixed the starting positions and the ball’s launch. In one run, defenders stayed with their marks. In the other, one defender held space on the far side. I tracked first contact, how far the defenders moved and how much space they left exposed over time.",
        ],
      },
      {
        title: "Winning the header can leave more space open",
        paragraphs: [
          "In the separate synthetic replay below, balanced coverage turns an attacking flick into a defensive header. Yet the defenders travel an extra 4.54 metres together and their exposure score rises from 0.952 to 1.028.",
          "Across 86 paired simulations, balanced coverage reduced exposure in 73 and required more movement in 85. Attackers still reached the ball first eight times with balanced coverage and three times with persistent marking. Exposure measures space over time. It can’t tell us the probability of conceding a goal.",
        ],
      },
    ],
    technologies: [
      { label: "Computer vision", description: "Player tracking and camera calibration map broadcast footage onto pitch coordinates." },
      { label: "Graph learning", description: "Graph attention models interactions between players, and a gated recurrent unit tracks motion over time." },
      { label: "Python simulation", description: "Constrained optimization guides defensive movement while a 3D ball flight model checks for contact between time steps." },
    ],
    reference: { href: "https://github.com/ardaedil/TactIQ/blob/45f4ab303878a16a4f54aa973e7cf3db022fb8f2/README.md", label: "Simulation results and methodology" },
  },
  agentseo: {
    role: "Founder & full-stack developer",
    facts: [
      { value: "53", label: "Synthetic benchmark tasks" },
      { value: "23", label: "OpenAPI operations" },
      { value: "3", label: "Sandbox domains" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "A change to a tool description can alter an AI agent’s behavior even when the API schema, parameters, and response types stay compatible. I wanted a release check that showed whether the agent could still complete the same task and which decision caused a regression.",
        ],
      },
      {
        title: "The approach",
        paragraphs: [
          "I built an OpenAPI importer that normalizes operations into provider-neutral tool definitions. The compatibility runner compares a baseline and a candidate with the same contract, model configuration, starting state, and evaluator. Resetting the sandbox for each task isolates the effect of the interface change.",
          "The evaluator checks the final state against deterministic assertions. The dashboard puts those assertions alongside tool calls, errors, latency, and estimated cost so a reviewer can trace a failure from the verdict back to the action that caused it.",
        ],
      },
      {
        title: "What the benchmark caught",
        paragraphs: [
          "In the repository’s live-provider billing example, Claude and Gemini regressed on a critical subscription-cancellation contract after the interface changed. Protocol and schema checks still passed. The behavior check surfaced the regression and the policy rule that blocked the pull request.",
          "The screenshots here reproduce the workflow locally with deterministic MockAgent variants. The 53-task catalog covers e-commerce, subscription billing, and CRM sandboxes.",
        ],
      },
    ],
    technologies: [
      { label: "Interface ingestion", description: "OpenAPI 3.x, JSON and YAML parsing, and provider-neutral tool definitions." },
      { label: "Evaluation & storage", description: "Python, FastAPI, Pydantic, SQLAlchemy, Alembic, and PostgreSQL for run configuration, execution, and trace persistence." },
      { label: "Review & CI", description: "Next.js, React, and TypeScript for the dashboard, plus a CLI and GitHub Action for compatibility checks." },
    ],
    reference: { href: "https://github.com/ardaedil/AgentSEO/blob/b029a5f6fdd6de475dddbd2b96a06732ebf8d083/README.md", label: "Benchmark catalog and billing example" },
  },
  paltune: {
    role: "Product concept & pilot development",
    facts: [
      { value: "4", label: "Pilot research inputs" },
      { value: "$49", label: "Proposed price for the interest test" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Paltune is a GripLab concept for a customizable tennis racket grip insert. Before developing the physical product, I want to know what players would change about their grips, how their racket handles vary, and whether they would consider buying an insert at the proposed price.",
        ],
      },
      {
        title: "The approach",
        paragraphs: [
          "I built a mobile-friendly pilot site that explains the concept and asks about racket model, grip size, grip feedback, and interest at the proposed price. The responses are intended to guide which handle profiles and fit problems to investigate first.",
          "I designed the signup flow around server-side validation and separate choices for pilot contact and product updates. The database flow preserves the initial response and consent when the same address retries.",
        ],
      },
      {
        title: "What comes next",
        paragraphs: [
          "The pilot site is built. The product is still a concept. I plan to learn more about players’ needs, test demand, and verify fit on specific racket handles before moving forward with physical prototypes and manufacturing.",
        ],
      },
    ],
    technologies: [
      { label: "Pilot site", description: "Next.js App Router and TypeScript for the concept page, accessible form, and server-side submission flow." },
      { label: "Response handling", description: "Supabase and PostgreSQL for validated submissions, duplicate handling, and separate records of contact choices." },
      { label: "Testing", description: "Browser tests cover form validation, keyboard navigation, retries, and mobile layout." },
    ],
  },
  "varlens-ai": {
    role: "Full-stack development & model-serving integration",
    facts: [
      { value: "2", label: "Prediction outputs" },
      { value: "15 s", label: "Default clip duration limit" },
      { value: "50 MiB", label: "Default upload limit" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "A short soccer clip can hide the point of contact or make the order of events hard to judge. I built VARLens AI as an educational analysis tool that calls out what a viewer should inspect and communicates uncertainty alongside the result.",
        ],
      },
      {
        title: "The approach",
        paragraphs: [
          "The Next.js workbench sends a clip to a FastAPI service and uses a shared response contract to display the estimated foul action and sanction, plausible alternatives, and review notes. The API validates uploaded files, uses temporary storage for analysis, and removes the clip when processing finishes.",
          "The serving layer can load separate VideoMAE checkpoints for action and sanction classification. A deterministic stub supports local development and browser tests without requiring model artifacts.",
        ],
      },
      {
        title: "What the demo shows",
        paragraphs: [
          "The demo uses a synthetic pitch clip and the deterministic stub to exercise the full upload-to-results flow. Its purpose is to show how the interface presents alternatives, confidence, and limitations. The current scope is foul and sanction review.",
        ],
      },
    ],
    technologies: [
      { label: "Analysis workbench", description: "Next.js and TypeScript for clip upload, playback, and confidence-aware results." },
      { label: "API & serving", description: "FastAPI, Python, PyTorch, and VideoMAE for request validation, transient processing, and configurable checkpoints." },
      { label: "Contracts & testing", description: "Shared JSON, TypeScript, and Python schemas plus API, contract, and model tests." },
    ],
    reference: { href: "https://github.com/ardaedil/varlens-ai/blob/b503030c257f794764de3d203630010c5fdde492/services/api/app/core/settings.py", label: "Default upload and duration settings" },
  },
  "people-connect": {
    role: "Technical Project Manager",
    facts: [
      { value: "5", label: "Student developers I lead" },
      { value: "4", label: "Prototype views" },
      { value: "9", label: "Fictional positions in the demo" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Someone new to a department may only know the task they need help with. In this student consulting project for Michigan Medicine Family Medicine, we built two entry points. One starts with a person or team, and the other starts with a task.",
        ],
      },
      {
        title: "The approach",
        paragraphs: [
          "I lead a five-developer team and translate stakeholder requirements into sprint milestones. I coordinate the GitHub workflow, help integrate the directory and task-search workstreams, and prepare the prototype for stakeholder review.",
          "The team built views for exploring reporting relationships, searching the directory, browsing teams, and finding help by task. A visitor can follow a task to a mapped team and open a role to understand where it sits in the organization.",
        ],
      },
      {
        title: "What the demo shows",
        paragraphs: [
          "The offline prototype uses fictional roles and task mappings. The walkthrough shows how someone can start with a grant-submission question, find an example support team, and open a relevant position. It also shows how the directory exposes reporting relationships and role details.",
        ],
      },
    ],
    technologies: [
      { label: "Interface", description: "React and TypeScript for directory search, filters, team views, and a reporting hierarchy explorer." },
      { label: "Data & workflows", description: "Spreadsheet-style position records and explicit task-to-team mappings in the offline demo." },
      { label: "Delivery", description: "GitHub workflows, sprint planning, integration checks, and stakeholder review." },
    ],
  },
  oxpal: {
    role: "Research co-author & prototype contributor",
    facts: [
      { value: "2", label: "Feedback measures, heart rate and HRV" },
      { value: "3", label: "Breathing techniques in the proposed study" },
      { value: "2024", label: "HCI International presentation" },
    ],
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "Our team explored how to make physiological feedback easier for children to understand. OxPal pairs a handheld sensor with a mobile interface that presents heart rate and heart-rate variability alongside guided breathing.",
        ],
      },
      {
        title: "The approach",
        paragraphs: [
          "I contributed to sensor integration, signal processing, and the companion app. The 3D-printed housing positions a finger on a photoplethysmography sensor. The signal is processed into heart rate and heart-rate variability, which the application turns into more approachable feedback.",
          "The mobile design combines Bluetooth connectivity, a child-friendly display, and breathing guidance. I worked on the flow from the sensor signal through preprocessing to what the user sees on screen.",
        ],
      },
      {
        title: "What we published",
        paragraphs: [
          "We presented OxPal at HCI International 2024. The Springer chapter describes the prototype, its interface, and a proposed evaluation. The figures here show the physical housing and internal mounting frame. The proposed study outlines how the team would evaluate the design.",
        ],
      },
    ],
    technologies: [
      { label: "Hardware", description: "A PPG sensor, Arduino Uno, and a 3D-printed enclosure with an internal mounting frame." },
      { label: "Signal processing", description: "Noise reduction, signal smoothing, and heart-rate variability analysis." },
      { label: "Interaction", description: "Bluetooth data transfer, mobile feedback, and guided breathing exercises." },
    ],
  },
};
