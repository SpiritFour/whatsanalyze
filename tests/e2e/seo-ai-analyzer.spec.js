const { expect, test } = require("./fixtures");

test("opens the AI analyzer from Wrapped", async ({ page }) => {
  await page.goto("/wrapped/");
  const link = page.getByTestId("wrapped-ai-analyzer-link");
  await expect(link).toContainText("AI WhatsApp chat analyzer");
  await link.click();
  await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?$/);
});
