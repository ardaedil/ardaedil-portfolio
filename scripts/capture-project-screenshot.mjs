import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const targets = {
  agentseo: { name: "agentseo-dashboard.png", heading: "Catch agent-breaking API changes before they ship", ready: "AgentSEO Billing Demo" },
  paltune: { name: "paltune-landing.png", heading: /Your racket.*Your grip/i, ready: "Join the pilot" },
  varlens: { name: "varlens-workbench.png", heading: "Analysis", ready: "API ok" }
};
const [slug, base = "http://localhost:3000", output = "artifacts/project-screenshots"] = process.argv.slice(2);
const target = targets[slug];
if (!target) throw new Error("Specify agentseo, paltune, or varlens");
const url = new URL(base);
if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) throw new Error("Capture only local demo instances.");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  const deadline = Date.now() + 120000;
  while (true) {
    try { const response = await page.goto(url.href, {waitUntil:"domcontentloaded", timeout:15000}); if (response?.ok()) break; } catch {}
    if (Date.now() > deadline) throw new Error("Application did not become ready");
    await new Promise(resolve => setTimeout(resolve, 1500));
  }
  await page.getByRole("heading", { name: target.heading }).first().waitFor({ timeout: 30000 });
  await page.getByText(target.ready, { exact: true }).first().waitFor({ timeout: 30000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(Array.from(document.images, image => image.decode().catch(() => {})));
  });
  await page.addStyleTag({ content: "nextjs-portal { display:none !important; }" });
  await page.screenshot({ path: path.join(output,target.name), animations:"disabled" });
  console.log("Captured actual application: " + target.name);
} finally { await browser.close(); }
