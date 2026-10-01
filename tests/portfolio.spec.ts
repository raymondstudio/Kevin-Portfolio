import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("doors reveal the portrait, hand off focus, and reverse on scroll", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".door-left")).toBeVisible();
  await expect(page.locator(".portrait-scene")).toHaveAttribute("inert", "");
  await page.getByRole("button", { name: "Open the introduction and meet Kelvin" }).click();
  await expect(page.getByRole("link", { name: "Explore the work" })).toBeFocused();
  await expect(page.locator(".portrait-scene")).toHaveAttribute("aria-hidden", "false");
  const left = await page.locator(".door-left").boundingBox();
  expect(left!.x + left!.width).toBeLessThan(5);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(page.getByRole("button", { name: "Open the introduction and meet Kelvin" })).toBeVisible();
  await expect(page.locator(".portrait-scene")).toHaveAttribute("inert", "");
  expect(errors).toEqual([]);
});

test("navigation, all case studies, and returning to work retain valid routes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation").getByRole("link", { name: "Work" }).click();
  await expect(page).toHaveURL(/#projects$/);
  const paths = await page.locator(".work-row").evaluateAll(links => links.map(link => link.getAttribute("href")!));
  expect(paths).toHaveLength(4);
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator(".case-hero h1")).toBeVisible();
    await expect(page.getByRole("heading", { name: "What changed." })).toBeVisible();
    await expect(page.locator(".case-gallery img").first()).toBeVisible();
    await expect(page.locator(".case-next-project")).toHaveAttribute("href", /^\/projects\//);
  }
  await page.locator(".case-breadcrumb").getByRole("link", { name: "Selected work" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  expect(await page.locator("#projects").evaluate(el => el.getBoundingClientRect().top)).toBeGreaterThanOrEqual(70);
});

test("theme, contact copy, disclosure, and CV work", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("navigation").getByRole("link", { name: "About" }).click();
  await page.getByText("Automation with a purpose.", { exact: true }).click();
  await expect(page.locator("details").nth(1)).toHaveAttribute("open", "");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download my CV" }).click();
  expect((await download).suggestedFilename()).toBe("Adongo-KelvinCV.docx");
  await page.getByRole("navigation").getByRole("link", { name: "Contact" }).click();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("oryiman.adongo@pau.edu.ng");
});

for (const viewport of [{ width: 390, height: 844 }, { width: 390, height: 568 }, { width: 844, height: 390 }, { width: 320, height: 568 }]) {
  test(`hero controls and content fit ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const button = page.getByRole("button", { name: "Open the introduction and meet Kelvin" });
    const box = await button.boundingBox();
    expect(box!.y + box!.height).toBeLessThanOrEqual(viewport.height);
    await button.click();
    await expect(page.getByRole("link", { name: "Explore the work" })).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
    for (const selector of [".portrait-name", ".hero-portrait", ".portrait-facts", ".portrait-caption"]) {
      const bounds = await page.locator(selector).boundingBox();
      expect(bounds!.y, selector).toBeGreaterThanOrEqual(65);
      expect(bounds!.y + bounds!.height, selector).toBeLessThanOrEqual(viewport.height + 1);
    }
    await page.goto("/projects/smart-energy-iot-data-aggregator");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
  });
}

for (const colorScheme of ["light", "dark"] as const) {
  test(`reduced motion and accessibility in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce", colorScheme });
    await page.goto("/");
    await expect(page.locator(".doors")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Explore the work" })).toBeVisible();
    expect(await page.locator(".hero").evaluate(el => el.getBoundingClientRect().height)).toBeLessThanOrEqual(900);
    const home = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(home.violations).toEqual([]);
    await page.goto("/projects/campus-design-a-thon");
    const detail = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(detail.violations).toEqual([]);
  });
}

