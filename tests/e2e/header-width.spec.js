/**
 * #219: on small laptops, just above the width where the links move into the
 * menu button, the header ran off the edge in seven languages, and with
 * saved chats also on wide screens in French, Portuguese and Japanese.
 * Checked with a saved chat, so the saved-chats button takes its room too:
 * the widest the header gets. The smallest phones have the same problem.
 */
const { analyzeChat, expect, test } = require("./fixtures");

const LOCALES = [
  "en",
  "de",
  "es",
  "fr",
  "pt",
  "it",
  "ja",
  "ko",
  "zh-hant",
  "hi",
  "he",
];
// Just above the old switch to the menu (1024), either side of the switch
// now (1200), the width from which the bar stops growing, and beyond it.
const WIDTHS = [1025, 1040, 1199, 1200, 1280, 1440];
const PAGES = ["/tools/whatsapp-to-pdf/", "/wrapped/results/"];
const PHONE_PAGES = ["/", "/tools/whatsapp-to-pdf/", "/wrapped/"];

/** How far anything in the header reaches past its padding, in pixels. */
const overflow = (page) =>
  page.locator(".site-header__inner").evaluate((inner) => {
    const box = inner.getBoundingClientRect();
    const style = getComputedStyle(inner);
    const left = box.left + parseFloat(style.paddingLeft);
    const right = box.right - parseFloat(style.paddingRight);
    let worst = 0;
    for (const el of inner.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (!r.width) continue;
      worst = Math.max(worst, r.right - right, left - r.left);
    }
    return Math.round(worst);
  });

for (const locale of LOCALES) {
  test(`the header fits small laptops in ${locale}`, async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    for (const path of PAGES) {
      await page.goto(`${locale === "en" ? "" : `/${locale}`}${path}`);
      await expect(page.locator(".site-header__library")).toBeVisible();

      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        const products = page.locator(
          ".site-header__nav[aria-label='Products']",
        );
        if (width >= 1200) {
          await expect(products).toBeVisible();
          await expect(products.locator("a")).toHaveCount(3);
          await expect(page.locator(".site-header__burger")).toBeHidden();
        } else {
          await expect(products).toBeHidden();
          await expect(page.locator(".site-header__burger")).toBeVisible();
        }
        expect(
          await overflow(page),
          `${path} at ${width}px`,
        ).toBeLessThanOrEqual(0);
      }
    }
  });

  test(`the header fits the smallest phones in ${locale}`, async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    const check = async (parts, widths) => {
      await page.setViewportSize({ width: 375, height: 640 });
      for (const path of PHONE_PAGES) {
        await page.goto(`${locale === "en" ? "" : `/${locale}`}${path}`);
        for (const part of parts)
          await expect(page.locator(`.site-header__${part}`)).toBeVisible();

        for (const width of widths) {
          await page.setViewportSize({ width, height: 640 });
          expect(
            await overflow(page),
            `${path} at ${width}px`,
          ).toBeLessThanOrEqual(0);
        }
      }
    };
    const parts = ["logo", "wordmark", "library", "burger"];
    await check(parts, [320, 340, 359, 360, 374, 375]);

    // A subscriber has a badge in there too.
    await page.evaluate(() =>
      localStorage.setItem(
        "subscription",
        JSON.stringify({
          subscription: {
            email: "subscriber@example.com",
            subscriptionId: "sub_test_subscriber",
            expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
          },
          isVerified: true,
        }),
      ),
    );
    await check([...parts, "pro"], [320, 340, 359, 360, 374, 375]);
  });
}
