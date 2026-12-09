# Project screenshots

The homepage uses a representative image for each project with media. Case studies show the other captures or figures, with links to full-size WebPs.

| Project | Captured screens | Local source and data |
| --- | --- | --- |
| AgentSEO | Dashboard, compatibility check, evaluation, execution trace | [AgentSEO](https://github.com/ardaedil/AgentSEO/tree/b029a5f6fdd6de475dddbd2b96a06732ebf8d083), seeded billing sandbox and two deterministic MockAgent variants |
| Paltune | Landing page and unsubmitted pilot interest form | [griplab](https://github.com/ardaedil/griplab/tree/18d4447d886690be9dfa2c4bc0fcb1a50a32d0ac), no Supabase configuration. The source app uses the GripLab name and includes a labeled product concept illustration. |
| VARLens AI | Analysis workbench and populated results | [varlens-ai](https://github.com/ardaedil/varlens-ai/tree/b503030c257f794764de3d203630010c5fdde492), deterministic stub with a short synthetic pitch clip |
| People Connect | Organization explorer and task-to-team search | Supplied offline prototype in its fictional demo mode. The captures show the reporting hierarchy and a grant-submission example. |
| OxPal | Printed prototype and internal hardware layout | Author-created figures 2 and 3 from [the OxPal chapter](https://doi.org/10.1007/978-3-031-78561-0_2), credited on the site. The WebPs preserve the published images’ proportions. |

The interactive OxPal view reconstructs the red shell from the published design and prototype photo (Figures 1 and 2) and the internal frame from Figures 3 and 4. The plate width follows the published drawing. The shell geometry, vertical spacing, and Arduino details are approximate. The viewer links to the prototype photo and the published internal hardware layout.

The BGTS CaseForge pipeline is an HTML diagram based on the [internship notes](../content/experience/bgts.md). It describes the librarian module using abstract inputs and outputs.

The leadership section uses two existing WebPs from the [TSA event albums](https://ardaedil.github.io/tsa-website/events.html). The [TSA photo manifest](https://github.com/ardaedil/tsa-website/blob/dec9bfa9f0887840ab52c1856ce43777d497abd7/data/photo-sources.json) records the original filenames for the Vic South welcome barbecue and intramural soccer group photos.

The [M-SET](https://maizepages.umich.edu/organization/mset) and [Innovation for Impact](https://maizepages.umich.edu/organization/innovationforimpact) logos use their U-M Maize Pages profile images, resized to 320 pixels square as WebPs.

## Reproduce the captures

Install the portfolio dependencies and Chromium with `npm ci` and `npx playwright install chromium`. Follow each linked repository's README to install and start its local application. The [capture workflow](../.github/workflows/project-screenshots.yml) records the exact app revisions and setup.

- **AgentSEO.** Start from a fresh SQLite demo database and run `python scripts/seed_demo.py`. Persist the mock compatibility run in the same database with the command below. Set the API's `CORS_ORIGINS` to the local frontend origin if using a different port from the README. The capture script runs the seeded benchmark through the browser and confirms that only the two MockAgent variants are selected.
- **Paltune.** Start the site without Supabase credentials. The script opens the pilot form and leaves it unsubmitted.
- **VARLens AI.** Start the API with `VARLENS_INFERENCE_BACKEND=stub`. The script verifies the backend mode, uploads its own synthetic clip to the local API, and waits for the rendered results.

```sh
agentseo compare \
  --baseline examples/compatibility-ci-demo/baseline/openapi.yaml \
  --candidate examples/compatibility-ci-demo/candidate-safe/openapi.yaml \
  --tasks examples/compatibility-ci-demo/contracts \
  --models mock:reliable,mock:fallible --max-cost 0 --repository billing-demo
```

Run these commands from the portfolio checkout, adjusting the ports to match the running apps:

```sh
node scripts/capture-project-screenshot.mjs agentseo http://127.0.0.1:3101
node scripts/capture-project-screenshot.mjs paltune http://127.0.0.1:3102
node scripts/capture-project-screenshot.mjs varlens http://127.0.0.1:3103
```

Raw PNGs are written to `artifacts/project-screenshots/`. After checking each capture for accuracy and sensitive information, convert it to a 2304 × 1440 WebP and save it under `public/projects/`. Keep the source screenshot and caption in sync with `src/lib/project-media.ts`.

For People Connect, open the supplied offline prototype in an isolated browser with network access blocked. Check for the fictional demo indicator and capture **Explore**. Open **Tasks**, search for **submit a grant**, select the displayed match, and open one of the mapped demo positions before capturing the results. The portfolio uses only the reviewed captures.
