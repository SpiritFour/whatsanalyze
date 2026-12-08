const { test, expect } = require("./fixtures");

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
  await expect(dialog.locator(".v-messages__message")).not.toHaveCount(0);
  expect(writes).toHaveLength(0);

  await dialog.getByRole("button", { name: "Rating 5 of 5" }).click();
  await send.click();
  await expect.poll(() => writes.length).toBeGreaterThan(0);
});
