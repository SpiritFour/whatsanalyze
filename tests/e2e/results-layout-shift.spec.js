/**
 * The results arrive without moving what is already on screen: no layout
 * shift between the click and the finished analysis, on a desktop and a phone.
 */
const { EXAMPLE_CHAT, expect, expectAnalysis, test } = require("./fixtures");

/** Sums every layout shift from now on, as the Core Web Vitals count them. */
const watchShifts = (page) =>
  page.addInitScript(() => {
    window.__layoutShift = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) window.__layoutShift += entry.value;
      }
    }).observe({ type: "layout-shift" });
  });

/** The shift since `start`, once two more frames have been laid out. */
const shiftSince = (page, start) =>
  page.evaluate(
    (start) =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve(window.__layoutShift - start)),
        ),
      ),
    start,
  );

test.describe("the results", () => {
  test.beforeEach(async ({ page }) => {
    await watchShifts(page);
    await page.goto("/");
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
  });

  test("of the sample push nothing on screen @mobile", async ({ page }) => {
    const start = await page.evaluate(() => window.__layoutShift);
    await page.locator("#dropzone-slot").getByTestId("upload-sample").click();
    await expectAnalysis(page);
    await expect(page.getByTestId("results-loading")).toHaveCount(0);
    await expect(page.locator("#ask-ai")).toBeVisible();

    expect(await shiftSince(page, start)).toBeLessThan(0.05);
  });

  test("of an upload push nothing on screen @mobile", async ({ page }) => {
    const start = await page.evaluate(() => window.__layoutShift);
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await expectAnalysis(page);
    await expect(page.getByTestId("results-loading")).toHaveCount(0);
    // The save finishes last, after the charts are painted.
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    expect(await shiftSince(page, start)).toBeLessThan(0.05);
  });
});
