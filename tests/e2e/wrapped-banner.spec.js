/**
 * The Wrapped banner under the header (WRAPPED_BANNER in config/wrapped.js):
 * on the first screen of every page of the main site, not on /wrapped or
 * /subscribe, and gone for good once closed.
 */
const { expect, gaEvents, test } = require("./fixtures");
const { WRAPPED_BANNER } = require("../../config/wrapped.js");

test.skip(!WRAPPED_BANNER, "The Wrapped banner is off");

const banner = (page) => page.getByTestId("wrapped-banner");

for (const path of ["/", "/tools/", "/tools/whatsapp-to-pdf/", "/de/"]) {
  test(`shows the banner on the first screen of ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(path);
    await expect(banner(page)).toBeInViewport({ ratio: 1 });
  });
}

test("leads to /wrapped for the page's messenger, and counts the click", async ({
  page,
}) => {
  await page.goto("/signal-chat-analyzer/");
  await expect(banner(page)).toContainText(/Signal Wrapped \d{4} is here/);
  await banner(page).getByRole("link").click();
  await expect(page).toHaveURL(/\/wrapped\/\?messenger=signal$/);
  // Not on the page it leads to.
  await expect(banner(page)).toHaveCount(0);
  expect(
    (await gaEvents(page)).filter(
      (e) =>
        e.name === "tool_cta_click" &&
        e.params.tool_name === "wrapped_banner" &&
        e.params.cta_type === "wrapped",
    ),
  ).toHaveLength(1);
});

test("is not on the subscribe page", async ({ page }) => {
  await page.goto("/subscribe/");
  await expect(page.locator("main")).toBeVisible();
  await expect(banner(page)).toHaveCount(0);
});

test("stays closed once closed", async ({ page }) => {
  await page.goto("/");
  await banner(page).getByRole("button", { name: "Close" }).click();
  await expect(banner(page)).toHaveCount(0);
  await page.goto("/tools/");
  await expect(page.locator("main")).toBeVisible();
  await expect(banner(page)).toHaveCount(0);
});
