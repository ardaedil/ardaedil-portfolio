import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const organizations = [
  "Michigan Medicine — Family Medicine People Connect",
  "BGTS",
  "Menlo Innovations",
  "Setas Masterbatch",
];

const screenshotsPerProject = new Map([
  ["agentseo", 4],
  ["paltune", 2],
  ["varlens-ai", 2],
  ["people-connect", 2],
  ["oxpal", 2],
]);

async function checkLayout(page: Page) {
  const element = page.locator("html");
  expect(await element.evaluate((html) => html.scrollWidth - html.clientWidth)).toBeLessThanOrEqual(1);
}

async function checkImages(page: Page) {
  for (const image of await page.locator("main img").all()) {
    // scrollIntoViewIfNeeded uses an observer. The scroll also enables native lazy images.
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
}

async function checkAccessibility(page: Page) {
  const report = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(report.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target) }))).toEqual([]);
}

test.describe("portfolio v2", () => {
  test("renders project covers, consulting experience, leadership, and EPFL plans", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Arda Edil." })).toBeVisible();
    await expect(page.getByText("Software engineering & applied AI", { exact: true })).toBeVisible();

    const experience = page.locator("#experience");
    await expect(experience.getByRole("article").getByRole("heading", { level: 3 })).toHaveText(organizations);
    await expect(experience.getByText(/Student consulting project/)).toHaveCount(2);
    const leadership = page.locator("#leadership");
    await expect(leadership.getByRole("article")).toHaveCount(3);
    await expect(leadership).toContainText("Turkish Student Association");
    await expect(leadership).toContainText("President");
    await expect(leadership).toContainText("Michigan Sports Engineering and Technology (M-SET)");
    await expect(leadership).toContainText("Treasurer");
    await expect(leadership).toContainText("Innovation for Impact (IFI)");
    await expect(leadership).toContainText("University of Michigan technology consulting club");
    await expect(leadership.getByRole("img")).toHaveCount(2);
    await expect(leadership.getByText("Welcome barbecue at Vic South")).toBeVisible();
    await expect(leadership.getByText("TSA intramural soccer")).toBeVisible();
    await expect(page.locator("#research").getByRole("link", { name: "Open the OxPal hardware case study" })).toBeVisible();
    await expect(page.getByText("EPFL exchange · Spring 2027")).toBeVisible();
    await expect(page.locator("#about")).toContainText("Lausanne, Switzerland");
    await expect(page.locator("#about")).toContainText("soccer, basketball, and futsal");
    await expect(page.locator("#about")).not.toContainText(/tennis/i);
    const work = page.locator("#projects");
    await expect(work.locator("a")).toHaveCount(5);
    await expect(work.locator("img")).toHaveCount(5);
    await expect(work.getByText("Fictional demo data", { exact: true })).toBeVisible();
    await expect(work.getByText("Prototype photo · Figure 2")).toBeVisible();
    await expect(work.getByText(/MarioMind|Stock Analyzer/)).toHaveCount(0);
    const pipeline = experience.getByRole("figure", { name: "From RFP requirements to proposal evidence" });
    await expect(pipeline.getByRole("listitem")).toHaveCount(3);
    await expect(pipeline.getByText("Librarian module", { exact: true })).toBeVisible();
    await expect(page.getByText("Deterministic demo result")).toBeVisible();
    await checkLayout(page);
    await checkImages(page);
    await checkAccessibility(page);
  });

  test("follows case study and in-page navigation, including a keyboard skip link", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "Skip to content" });
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main")).toBeFocused();

    await page.getByRole("link", { name: "AgentSEO", exact: true }).click();
    await expect(page).toHaveURL(/\/work\/agentseo$/);
    await expect(page.getByRole("heading", { name: "AgentSEO." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "The approach" })).toBeVisible();

    const [imagePage] = await Promise.all([
      page.waitForEvent("popup"),
      page.getByRole("link", { name: /open full-size screenshot of evaluation results/i }).click(),
    ]);
    await expect(imagePage).toHaveURL(/\/projects\/agentseo-evaluation\.webp$/);
    await expect.poll(() => imagePage.locator("img").evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(2304);
    await imagePage.close();

    await page.getByRole("link", { name: "All work" }).click();
    await expect(page).toHaveURL(/\/#projects$/);
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL(/#research$/);
    await expect(page.getByRole("link", { name: "View résumé" })).toHaveAttribute("href", "/arda-edil-resume.pdf");
    await expect(page.getByRole("link", { name: "GitHub profile" })).toHaveAttribute("href", "https://github.com/ardaedil");
    const resume = await page.request.get("/arda-edil-resume.pdf");
    expect(resume.ok()).toBe(true);
    expect(resume.headers()["content-type"]).toContain("application/pdf");
  });

  test("serves every project and its screenshots without page errors or overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    for (const [slug, screenshotCount] of screenshotsPerProject) {
      const response = await page.goto(`/work/${slug}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.locator("main img")).toHaveCount(screenshotCount);
      await expect(page.getByRole("region", { name: "Project at a glance" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Technologies used" })).toBeVisible();
      await expect(page.getByText("My role", { exact: true })).toBeVisible();
      if (slug === "paltune") {
        await expect(page.getByText("Proposed price for the interest test")).toBeVisible();
        await expect(page.getByText(/product is still a concept/)).toBeVisible();
      }
      if (slug === "people-connect") {
        await expect(page.getByText(/fictional grant submission task mapped/)).toBeVisible();
      }
      if (slug === "oxpal") {
        await expect(page.getByRole("link", { name: "Source paper", exact: true })).toHaveCount(2);
        await expect(page.getByText(/First published in HCI International 2024/)).toHaveCount(2);
      }
      await checkLayout(page);
      await checkImages(page);
      await checkAccessibility(page);
    }
    expect(errors).toEqual([]);
    for (const slug of ["mariomind", "rag-stock-analyzer", "project-that-does-not-exist"]) {
      const missing = await page.goto(`/work/${slug}`);
      expect(missing?.status()).toBe(404);
    }
  });
});
