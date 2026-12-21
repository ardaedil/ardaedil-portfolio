export const oxpalPaper = "https://doi.org/10.1007/978-3-031-78561-0_2";

export const projects = [
  {
    slug: "agentseo",
    title: "AgentSEO",
    category: "AI infrastructure",
    year: "2026",
    stack: ["FastAPI", "PostgreSQL", "Next.js", "LLMs"],
    summary: "Behavioral compatibility CI for agent-facing APIs and MCP servers.",
    url: "https://github.com/ardaedil/AgentSEO",
    urlLabel: "View source",
  },
  {
    slug: "paltune",
    title: "Paltune",
    category: "Product engineering",
    year: "2026",
    stack: ["Next.js", "Supabase", "Product design"],
    summary: "A customizable tennis racket grip concept with a pilot site for researching fit and demand.",
    url: "https://github.com/ardaedil/griplab",
    urlLabel: "View source",
  },
  {
    slug: "varlens-ai",
    title: "VARLens AI",
    category: "Computer vision",
    year: "2026",
    stack: ["VideoMAE", "FastAPI", "Next.js"],
    summary: "Educational soccer clip analysis that shows uncertainty and alternative interpretations.",
    url: "https://github.com/ardaedil/varlens-ai",
    urlLabel: "View source",
  },
  {
    slug: "tactiq",
    title: "TactIQ",
    category: "Soccer analytics",
    year: "2026",
    stack: ["Python", "Computer vision", "Graph learning"],
    summary: "I simulated the same corner kick with two defensive strategies to see who gets to the ball first and who covers the far post.",
    url: "https://github.com/ardaedil/TactIQ",
    urlLabel: "View source",
  },
  {
    slug: "people-connect",
    title: "People Connect",
    category: "Student consulting",
    year: "2026",
    stack: ["TypeScript", "Python", "Project management"],
    summary: "An organizational directory and task-discovery tool for Michigan Medicine Family Medicine.",
    url: null,
  },
  {
    slug: "oxpal",
    title: "OxPal",
    category: "Published research",
    year: "2024",
    stack: ["HCI", "PPG", "Biofeedback"],
    summary: "Human-centered biofeedback combining heart-rate variability sensing and guided breathing.",
    url: oxpalPaper,
    urlLabel: "Read the paper",
  },
] as const;

export type ProjectSlug = (typeof projects)[number]["slug"];

export const experience = [
  {
    org: "Michigan Medicine — Family Medicine People Connect",
    role: "Technical Project Manager",
    period: "Oct 2026 – Present",
    context: "Student consulting project",
    detail: "Lead five student developers building an organizational directory and task-discovery tool. Coordinate sprint planning, requirements, GitHub workflows, integration, and stakeholder review.",
    projectSlug: "people-connect",
    logo: { src: "/experience/michigan-medicine.svg", width: 227, height: 28 },
  },
  {
    org: "BGTS",
    role: "Software Engineering Intern",
    period: "Jun – Aug 2026",
    context: "Internship",
    detail: "Built the librarian module for CaseForge, an intern-cohort project that helps proposal teams find relevant evidence from past engagements.",
    logo: { src: "/experience/bgts.png", width: 384, height: 168 },
  },
  {
    org: "Menlo Innovations",
    role: "Project Manager & Software Developer",
    period: "Sep 2025 – May 2026",
    context: "Student consulting project · Project Punch",
    detail: "Led development of a timesheet data system, translating requirements into SQLite and SQLAlchemy schemas and coordinating Python data-import work.",
    logo: { src: "/experience/menlo-innovations.svg", width: 154, height: 48 },
  },
  {
    org: "Setas Masterbatch",
    role: "Supply Chain Analyst Intern",
    period: "Jun – Aug 2025",
    context: "Internship",
    detail: "Applied clustering and forecasting in Python and R. Forecast accuracy improved by about 13% in offline backtests.",
    logo: { src: "/experience/setas-masterbatch.png", width: 119, height: 25 },
  },
];

export const linkedIn = "https://www.linkedin.com/in/arda-edil-7908b5291/";
