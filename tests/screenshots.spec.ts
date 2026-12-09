import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

test("captures the homepage and illustrated case studies", async ({ page }, testInfo) => {
  const outDir = path.join(process.cwd(), "artifacts", "screenshots");
  await mkdir(outDir, { recursive: true });

  const pages = [
    ["homepage", "/"],
    ["agentseo-case-study", "/work/agentseo"],
    ["people-connect-case-study", "/work/people-connect"],
    ["oxpal-case-study", "/work/oxpal"],
  ];
  for (const [name, route] of pages) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(Array.from(document.images, async (image) => {
        image.loading = "eager";
        await image.decode();
      }));
    });
    await page.screenshot({
      path: path.join(outDir, `${name}-${testInfo.project.name}.png`),
      fullPage: true,
      animations: "disabled",
      style: "nextjs-portal { display: none !important; }",
    });
  }
});
