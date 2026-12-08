# Real project screenshots

The portfolio automatically uses reviewed images from public/projects when the corresponding file is present. Until then it uses only clearly identified project artifacts or text listings.

The capture workflow starts pinned public application source locally, with no production credentials, no paid model calls, no real uploads, and read-only repository permissions. It creates reviewable PNG artifacts, not automatic commits.

- AgentSEO: agentseo-dashboard.png (seeded billing demo)
- Paltune: paltune-landing.png (public-facing pilot landing page from the source)
- VARLens AI: varlens-workbench.png (local workbench with deterministic development service)
- MarioMind: mariomind-experiment.png (actual run plot or gameplay from a legal local environment)
- People Connect: people-connect-demo.png (approved synthetic data only; no client or patient information)
- OxPal: oxpal-prototype.png (actual prototype photo, permission cleared)
- RAG Stock Analyzer: rag-stock-analyzer.png (actual interface, if available)

To capture from a running local app, install the portfolio dependencies, run npx playwright install chromium, then run:

    node scripts/capture-project-screenshot.mjs agentseo http://localhost:3000
    node scripts/capture-project-screenshot.mjs paltune http://localhost:3000
    node scripts/capture-project-screenshot.mjs varlens http://localhost:3000

Start each project's app separately according to its README. Review every image for accuracy and sensitive information before copying it to public/projects and committing. Do not use generated or generic mockups as actual screenshots.
