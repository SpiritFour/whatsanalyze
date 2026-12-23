const { test, expect } = require("./fixtures");

test("the feedback form fits a narrow screen after keyboard submission @mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  // On a phone the button waits for the first scroll: nothing lies over the
  // first screen.
  const button = page.getByRole("button", { name: "Write Us!" });
  await expect(page.locator(".bottom-right .tab")).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 400));
  await button.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("textbox", { name: "E-mail" }).press("Enter");
  await expect(dialog.getByRole("alert")).toHaveCount(3);
  const form = dialog.locator("form");
  expect(await form.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
});

// From the Nuxt 4 move (Sep 2026) until Dec 2026 the Send button never
// enabled, so no feedback reached us. Firestore is answered with an error
// here: nothing is stored and no email goes out.
test("the feedback form sends what was filled in", async ({ page }) => {
  const writes = [];
  await page.route(/firestore\.googleapis\.com/, (route) => {
    writes.push(route.request());
    return route.abort();
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Write Us!" }).click();
  const dialog = page.getByRole("dialog");
  const send = dialog.getByRole("button", { name: "Send" });
  await expect(send).toBeEnabled();

  // Without a rating the form says what is missing and sends nothing.
  await dialog.getByRole("textbox", { name: "Name" }).fill("Mia");
  await dialog.getByRole("textbox", { name: "E-mail" }).fill("mia@example.com");
  await dialog.getByRole("textbox", { name: "Text" }).fill("Love the PDF");
  await send.click();
  await expect(dialog.getByRole("alert")).not.toHaveCount(0);
  expect(writes).toHaveLength(0);

  await dialog.getByRole("button", { name: "Rating 5 of 5" }).click();
  await send.click();
  await expect.poll(() => writes.length).toBeGreaterThan(0);
});
