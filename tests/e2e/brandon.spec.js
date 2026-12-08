/**
 * The What Brandon Thinks comparison: the questions people search for are
 * answered on the page, and every claim about the other product links to
 * the page of its own it came from.
 */
const { expect, test } = require("./fixtures");

test.describe("the What Brandon Thinks alternative", () => {
  test("answers safety, price, codes and Ask Brandon, with sources", async ({
    page,
  }) => {
    await page.goto("/what-brandon-thinks-alternative/");

    await expect(page).toHaveTitle(/^Is What Brandon Thinks Safe\?/);
    for (const name of [
      "Is What Brandon Thinks safe?",
      "Price, free version and promo codes",
      "Ask Brandon vs. the WhatsAnalyze AI coach",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
    await expect(
      page.getByRole("heading", { level: 3, name: "Promo and discount codes" }),
    ).toBeVisible();
    await expect(page.locator(".compare__table tbody tr")).toHaveCount(6);

    const sources = page.locator(".competitor-sources");
    await expect(sources).toHaveCount(4);
    await expect(sources.first()).toContainText("December 8, 2026");
    const links = sources.locator("a");
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute(
        "href",
        /^https:\/\/whatbrandonthinks\.com\/[a-z]+$/,
      );
      await expect(link).toHaveAttribute("rel", /nofollow/);
    }
  });

  test("says it in the locale's own language", async ({ page }) => {
    await page.goto("/de/what-brandon-thinks-alternative/");

    await expect(page).toHaveTitle(/^Ist What Brandon Thinks sicher\?/);
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Ist What Brandon Thinks sicher?",
      }),
    ).toBeVisible();
    await expect(page.locator(".competitor-sources").first()).toContainText(
      "8. Dezember 2026",
    );
  });
});
