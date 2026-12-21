import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const organizations = [
  "Michigan Medicine — Family Medicine People Connect",
  "BGTS",
  "Menlo Innovations",
  "Setas Masterbatch",
];

const screenshotsPerProject = new Map([
  ["tactiq", 2],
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
    const logoFiles = ["michigan-medicine.svg", "bgts.png", "menlo-innovations.svg", "setas-masterbatch.png"];
    await expect(experience.locator("img")).toHaveCount(logoFiles.length);
    for (const [index, file] of logoFiles.entries()) {
      const entry = experience.getByRole("article").filter({ has: page.getByRole("heading", { name: organizations[index], exact: true }) });
      await expect(entry.locator("img")).toHaveAttribute("src", `/experience/${file}`);
    }
    const leadership = page.locator("#leadership");
    await expect(leadership.getByRole("article")).toHaveCount(3);
    await expect(leadership).toContainText("Turkish Student Association");
    await expect(leadership).toContainText("President");
    await expect(leadership).toContainText("Michigan Sports Engineering and Technology (M-SET)");
    const mset = leadership.getByRole("article").filter({ hasText: "Michigan Sports Engineering and Technology (M-SET)" });
    await expect(mset.getByText("Club treasurer", { exact: true })).toBeVisible();
    await expect(mset).toContainText("university grants and corporate sponsorships");
    await expect(mset).toContainText("materials, equipment, and testing");
    await expect(mset.locator("img")).toHaveAttribute("src", "/leadership/mset-logo.webp");
    const ifi = leadership.getByRole("article").filter({ hasText: "Innovation for Impact (IFI)" });
    await expect(ifi).toContainText("University of Michigan technology consulting club");
    await expect(ifi.locator("img")).toHaveAttribute("src", "/leadership/ifi-logo.webp");
    await expect(leadership.getByRole("img")).toHaveCount(2);
    await expect(leadership.getByText("Welcome barbecue at Vic South")).toBeVisible();
    await expect(leadership.getByText("TSA intramural soccer")).toBeVisible();
    await expect(page.locator("#research").getByRole("link", { name: "Open the OxPal hardware case study" })).toBeVisible();
    await expect(page.getByText("EPFL exchange · Spring 2027")).toBeVisible();
    await expect(page.locator("#about")).toContainText("Lausanne, Switzerland");
    await expect(page.locator("#about")).toContainText("soccer, basketball, and futsal");
    await expect(page.locator("#about")).not.toContainText(/tennis/i);
    const work = page.locator("#projects");
    await expect(work.locator("a")).toHaveCount(screenshotsPerProject.size);
    await expect(work.locator("img")).toHaveCount(screenshotsPerProject.size);
    await expect(work.getByText("Synthetic corner simulation")).toBeVisible();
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

  test("explores the OxPal reconstruction and reads the credited abstract excerpt", async ({ page }, testInfo) => {
    await page.goto("/#research");
    const research = page.locator("#research");
    await expect(research.getByRole("heading", { name: "Abstract excerpt" })).toBeVisible();
    await expect(research.locator("blockquote")).toBeVisible();
    await expect(research.locator("blockquote")).toContainText("we propose OxPal");
    await expect(research.getByRole("link", { name: "Full abstract at Springer" })).toHaveAttribute("href", /978-3-031-78561-0_2$/);
    await expect(page.locator("canvas")).toHaveCount(0);

    const trigger = research.getByRole("button", { name: "Explore in 3D" });
    await trigger.click();
    const viewer = page.getByRole("dialog", { name: "Inside OxPal" });
    await expect(viewer).toBeVisible();
    await expect(viewer).toContainText("Approximate model based on the published prototype and drawings.");
    const canvas = viewer.getByRole("img", { name: /rotatable reconstruction/i });
    await expect(canvas).toBeVisible();
    await expect(canvas).toHaveAccessibleName(/red shell and finger sensor opening/);
    const isometric = await canvas.screenshot();
    if (testInfo.project.use.isMobile) {
      const bounds = await canvas.boundingBox();
      if (!bounds) throw new Error("The OxPal model has no viewport bounds.");
      const x = Math.round(bounds.x + bounds.width / 2);
      const y = Math.round(bounds.y + bounds.height / 2);
      const touch = await page.context().newCDPSession(page);
      await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
      await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + 48, y: y - 18 }] });
      await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await touch.detach();
    } else {
      await canvas.focus();
      await page.keyboard.press("ArrowRight");
    }
    const rotatedShell = await canvas.screenshot();
    expect(rotatedShell.equals(isometric)).toBe(false);
    await viewer.getByRole("button", { name: "Remove shell" }).click();
    await expect(canvas).toHaveAccessibleName(/three-plate frame and Arduino Uno/);
    const hardware = await canvas.screenshot();
    expect(hardware.equals(rotatedShell)).toBe(false);
    await viewer.getByRole("button", { name: "Replace shell" }).click();
    await expect(canvas).toHaveAccessibleName(/red shell and finger sensor opening/);
    expect((await canvas.screenshot()).equals(hardware)).toBe(false);
    await viewer.getByRole("button", { name: "Top", exact: true }).click();
    await viewer.getByRole("button", { name: "Exploded view" }).click();
    await expect(canvas).toHaveAccessibleName(/three-plate frame and Arduino Uno/);
    await expect(viewer.getByRole("button", { name: "Exploded view" })).toHaveAttribute("aria-pressed", "true");
    await viewer.getByRole("button", { name: "Reset" }).click();
    await expect(viewer.getByRole("button", { name: "Exploded view" })).toHaveAttribute("aria-pressed", "false");
    await expect(viewer.getByRole("link", { name: /Prototype photo/i })).toHaveAttribute("href", "/projects/oxpal-figure-2.webp");
    await expect(viewer.getByRole("link", { name: /published figure 3/i })).toHaveAttribute("href", "/projects/oxpal-figure-3.webp");
    await checkAccessibility(page);
    if (testInfo.project.use.isMobile) {
      await viewer.getByRole("button", { name: "Close 3D viewer" }).click();
    } else {
      await page.keyboard.press("Escape");
    }
    await expect(viewer).not.toBeVisible();
    await expect(trigger).toBeFocused();

    await page.goto("/work/oxpal");
    await expect(page.getByRole("heading", { name: "Abstract excerpt" })).toBeVisible();
    await page.getByRole("button", { name: "Explore in 3D" }).click();
    await expect(page.getByRole("dialog", { name: "Inside OxPal" })).toBeVisible();
  });

  test("shows the original OxPal figure when WebGL is unavailable", async ({ page }) => {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
        if (type.startsWith("webgl")) return null;
        return Reflect.apply(getContext, this, [type, ...args]);
      } as typeof getContext;
    });
    await page.goto("/#research");
    await page.getByRole("button", { name: "Explore in 3D" }).click();
    const viewer = page.getByRole("dialog", { name: "Inside OxPal" });
    await expect(viewer.getByRole("status")).toHaveText("3D is unavailable. Showing the published figure.");
    await expect.poll(() => viewer.getByRole("img").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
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
      if (slug === "tactiq") {
        const video = page.getByLabel("TactIQ corner analysis");
        await expect(video).toHaveAttribute("preload", "none");
        await expect(video).toHaveJSProperty("controls", true);
        await video.evaluate(async (element: HTMLVideoElement) => {
          await element.play();
          element.pause();
        });
        await expect(video).toHaveJSProperty("videoWidth", 1920);
      }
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

test("previews TactIQ on mouse hover and keeps the card navigable", async ({ page, isMobile }) => {
  await page.goto("/");
  const card = page.locator("article:has(#project-tactiq)");
  const video = card.locator("video");
  await card.scrollIntoViewIfNeeded();
  await expect(video).not.toHaveAttribute("src");
  if (isMobile) {
    await card.tap();
  } else {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await card.hover();
    await expect(video).not.toHaveAttribute("src");
    await page.mouse.move(0, 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await card.getByRole("link").hover();
    await expect(video).toBeVisible();
    await expect(video).toHaveJSProperty("muted", true);
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0);
    await page.mouse.move(0, 0);
    await expect(video).toBeHidden();
    await expect(video).toHaveJSProperty("paused", true);
    await expect(video).toHaveJSProperty("currentTime", 0);
    await card.hover({ position: { x: 800, y: 120 } });
    await expect(video).toBeVisible();
    await card.click();
  }
  await expect(page).toHaveURL(/\/work\/tactiq$/);
});
