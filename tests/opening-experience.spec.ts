import { expect, test } from "@playwright/test";

test.describe("portfolio v2", () => {
  test("renders homepage and principal sections without horizontal overflow", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Arda Edil." })).toBeVisible();
    await expect(page.locator(".ed-statement")).toContainText("Building reliable software.");
    for (const id of ["projects", "experience", "research", "about"]) {
      await expect(page.locator("#" + id)).toBeAttached();
    }
    await expect(page.getByText("EPFL exchange · Spring 2027", { exact: false })).toBeVisible();
    await expect(page.locator("#project-paltune img")).toBeVisible();
    await expect(page.locator("#project-agentseo img")).toBeVisible();
    await expect(page.locator("#experience article")).toHaveCount(4);
    await expect(page.locator("#experience")).toContainText("Michigan Medicine");
    await expect(page.locator("#experience")).not.toContainText("Research lab assistant");
    await expect(page.locator("#experience")).not.toContainText("Innovation for Impact");
    await expect(page.locator("#leadership")).toContainText("Michigan Sports Engineering and Technology (M-SET)");
    await expect(page.locator("#projects a")).toHaveCount(7);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  });

  test("opens a case study and navigates back to work", async ({ page }) => {
    await page.goto("/");
    await page.locator("#project-agentseo").click();
    await expect(page).toHaveURL(new RegExp("/work/agentseo$"));
    await expect(page.getByRole("heading", { name: "AgentSEO." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "02 / THE APPROACH" })).toBeVisible();
    await page.getByRole("link", { name: "All work" }).click();
    await expect(page).toHaveURL(new RegExp("/#projects$"));
  });

  test("navigation and resume use accessible links", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Research" }).click();
    await expect(page).toHaveURL(/#research$/);
    await expect(page.getByRole("link", { name: "View résumé" })).toHaveAttribute("href", "/arda-edil-resume.pdf");
    await expect(page.getByRole("link", { name: "GitHub profile" })).toHaveAttribute("href", "https://github.com/ardaedil");
  });
});
