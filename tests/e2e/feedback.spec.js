const { test, expect } = require("./fixtures");

test("the feedback form fits a narrow screen after keyboard submission @mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  // On a phone it is in the menu, which closes behind the dialog.
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const menu = page.locator(".site-header__mobile");
  await menu.getByRole("button", { name: "Write Us!" }).click();
  await expect(menu).toBeHidden();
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
  // On a wide screen only the footer has it: nothing in the header.
  await expect(
    page.getByRole("banner").getByRole("button", { name: "Write Us!" }),
  ).toHaveCount(0);
  await page
    .getByRole("contentinfo")
    .getByRole("button", { name: "Write Us!" })
    .click();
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

for (const route of ["/", "/wrapped/"]) {
  test(`the footer of ${route} opens the feedback form`, async ({ page }) => {
    await page.goto(route);
    await page
      .getByRole("contentinfo")
      .getByRole("button", { name: "Write Us!" })
      .click();
    await expect(
      page.getByRole("dialog").getByRole("textbox", { name: "E-mail" }),
    ).toBeVisible();
  });
}
