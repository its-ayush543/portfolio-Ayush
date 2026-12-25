import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/projects/payments-qa-framework",
  "/projects/unshuffle",
  "/projects/julley",
  "/projects/model-extraction-attack",
  "/projects/interview-edge",
  "/projects/languify",
];

for (const path of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${path} is accessible and fits the screen in ${colorScheme}`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      await expect(page.locator('[data-ready="false"]')).toHaveCount(0);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target).slice(0, 4)])
      ).toEqual([]);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
}

test("every internal link and anchor works", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
    hrefs.forEach((href) => seen.add(href));
  }
  for (const href of seen) {
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
    const id = href.split("#")[1];
    if (id) expect(await res.text(), href).toContain(`id="${id}"`);
  }
});

test("sitemap, robots and share image use the real address", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("undefined");
  expect(sitemap.match(/<loc>https?:\/\//g)).toHaveLength(pages.length);
  expect(await (await request.get("/robots.txt")).text()).toMatch(
    /Sitemap: https?:\/\/.+\/sitemap\.xml/
  );

  for (const path of pages) {
    await page.goto(path);
    const image = page.locator('meta[property="og:image"]');
    await expect(image).toHaveCount(1);
    const url = new URL((await image.getAttribute("content"))!);
    const res = await request.get(url.pathname + url.search);
    expect(res.headers()["content-type"], path).toBe("image/png");
  }
});

test("theme choice survives a reload", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await page.getByRole("button", { name: /switch between/i }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("the extraction chart answers to its controls", async ({ page }) => {
  await page.goto("/projects/model-extraction-attack");
  await expect(page.getByText("91.0%").first()).toBeVisible();
  await page.getByRole("radio", { name: "20%" }).click();
  await expect(page.getByText("81.0%").first()).toBeVisible();
  await page.getByRole("radio", { name: "3,000" }).click();
  await expect(page.getByText("99.3%").first()).toBeVisible();
});

test("unknown pages return a helpful 404", async ({ page }) => {
  const res = await page.goto("/projects/nope");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "This page doesn’t exist"
  );
});

test("the double payment demo shows the bug and the fix", async ({ page }) => {
  await page.goto("/");
  const result = page.getByTestId("double-pay-result");
  const verdict = page.getByTestId("double-pay-verdict");
  await expect(result).toContainText("Charged once");
  await expect(result).toContainText("₹50,000 to ₹48,500");
  await page.getByRole("radio", { name: "Without the rule" }).click();
  await expect(result).toContainText("Charged twice");
  await expect(result).toContainText("₹50,000 to ₹47,000");
  await expect(verdict).toContainText(
    "fails on line 92: expected 409, got 201"
  );
  await page.getByRole("radio", { name: "With the rule" }).click();
  await expect(verdict).toContainText("The test passes");
});

test("the sticky menu stays readable over other sections", async ({ page }) => {
  await page.goto("/");
  const colour = await page
    .getByRole("banner")
    .evaluate((header) => getComputedStyle(header).backgroundColor);
  expect(colour).toMatch(/^rgb\(/);
});

test("project links open the page with animations on, and Back returns", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.getByRole("link", { name: "How I built Unshuffle" }).click();
  await expect(page).toHaveURL(/projects\/unshuffle$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Unshuffle");
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "I test banking software."
  );
});

test("explanations finish in the right place once scrolled to", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const second = page.locator("[data-arrive] .travel").nth(1);
  const demo = page
    .locator("[data-arrive]")
    .filter({ has: page.locator(".travel") });
  await expect(demo).toHaveAttribute("data-arrive", "wait");
  await second.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 200);
  await expect(demo).toHaveAttribute("data-arrive", "go");
  await expect(page.getByText("Stopped", { exact: true })).toHaveCSS(
    "opacity",
    "1"
  );
});

test("quick theme clicks always end on the right theme", async ({ page }) => {
  await page.emulateMedia({
    colorScheme: "light",
    reducedMotion: "no-preference",
  });
  await page.goto("/");
  const root = page.locator("html");
  const toggle = page.getByRole("button", { name: /switch between/i });
  await toggle.click();
  await expect(root).toHaveClass(/dark/);
  await toggle.click();
  await expect(root).not.toHaveClass(/dark/);
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(root).toHaveClass(/dark/);
});

test("screenshots open at full size, and Escape returns to the page", async ({
  page,
}) => {
  await page.goto("/projects/unshuffle");
  const open = page.getByRole("button", { name: /Enlarge the Unshuffle/ });
  await open.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer.getByRole("img").first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(open).toBeFocused();
});

test("the phone menu reaches every section", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The full menu is always visible on a desktop");
  await page.goto("/projects/languify");
  for (const name of ["Work", "Experience", "Skills", "Contact"]) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("dialog");
    await menu.getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`/#${name.toLowerCase()}$`));
    await expect(menu).toBeHidden();
    await expect(page.locator(`#${name.toLowerCase()}`)).toBeInViewport();
  }
});

test("the test samples show the code for each part", async ({ page }) => {
  await page.goto("/projects/payments-qa-framework");
  await expect(page.getByText("test_duplicate_idempotency_key")).toBeVisible();
  await page.getByRole("radio", { name: "Database" }).click();
  await expect(
    page.getByText("test_total_money_is_conserved_across_payments")
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /See test_data_integrity.py/ })
  ).toHaveAttribute("href", /#L30-L35$/);
});

test("a click made before a demo has loaded still counts", async ({ page }) => {
  // The browser never becomes idle, so only the click can load the demo.
  await page.addInitScript(() => {
    window.requestIdleCallback = () => 0;
  });
  await page.goto("/projects/payments-qa-framework");
  await page
    .getByRole("button", { name: "Pay twice", exact: true })
    .dispatchEvent("click");
  await expect(page.getByTestId("result")).toContainText(
    "Refused: duplicate idempotency key"
  );
});
