const { test, expect } = require("./fixtures");

/** Every place that shows pages of the chat PDF shows the same picture. */
for (const path of [
  "/",
  "/signal-chat-analyzer",
  "/how-to-export-your-whatsapp-chat",
  "/tools/whatsapp-to-pdf",
]) {
  test(`shows the current PDF design on ${path}`, async ({ page }) => {
    await page.goto(path);
    const example = page.locator('img[src*="whatsapp-to-pdf-example"]');
    await expect(example).toHaveCount(1);
    await example.scrollIntoViewIfNeeded();
    await expect
      .poll(() => example.evaluate((img) => img.naturalWidth))
      .toBe(2430);
  });
}
