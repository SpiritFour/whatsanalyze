/**
 * The header nav: "Privacy" has to land on the privacy statement, not on the
 * top of the imprint, and the product bar has to be the same on every page
 * (SpiritFour/whatsanalyze-internal#170).
 */
const { test, expect } = require("./fixtures");

const PRIVACY = /\/impressum\/?#datenschutz$/;

async function expectPrivacyStatement(page, prefix = "") {
  await expect(page).toHaveURL(
    new RegExp(`${prefix}/impressum/?#datenschutz$`),
  );
  await expect(page.locator("#datenschutz")).toBeInViewport();
}

test("Privacy in the header opens the privacy statement", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "the phone has its own test below");
  await page.goto("/");
  const support = page.locator(".site-header__nav--support");
  const privacy = support.getByRole("link", { name: "Privacy", exact: true });
  await expect(privacy).toHaveAttribute("href", PRIVACY);
  await privacy.click();
  await expectPrivacyStatement(page);
});

test("Privacy in the phone menu opens the privacy statement @mobile", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "the phone menu is hidden on desktop");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  const menu = page.locator(".site-header__mobile");
  await menu.getByRole("link", { name: "Privacy", exact: true }).click();
  await expectPrivacyStatement(page);
});

test("Privacy keeps the locale it is clicked in", async ({ page }) => {
  for (const locale of ["de", "fr", "ja"]) {
    await page.goto(`/${locale}/`);
    const links = page.locator(
      `.site-header a[href^="/${locale}/impressum/"][href$="#datenschutz"]`,
    );
    await expect(links).toHaveCount(1);
  }
  await page.goto("/de/");
  await page
    .locator('.site-header__nav--support a[href$="#datenschutz"]')
    .click();
  await expectPrivacyStatement(page, "/de");
});

test("the product bar is the same on every page, with the current one marked", async ({
  page,
}) => {
  const pages = [
    ["/", "analyzer"],
    ["/subscribe/", null],
    ["/tools/", "tools"],
    ["/tools/ai-chat-analyzer/", "tools"],
    ["/wrapped/", "wrapped"],
  ];
  for (const [path, current] of pages) {
    await page.goto(path);
    const nav = page.locator(".site-header__nav[aria-label='Products']");
    const links = nav.locator("a");
    await expect(links).toHaveCount(3);
    await expect(links.nth(0)).toHaveAttribute("data-product", "analyzer");
    await expect(links.nth(1)).toHaveAttribute("data-product", "wrapped");
    await expect(links.nth(2)).toHaveAttribute("data-product", "tools");
    const marked = nav.locator("a[aria-current='page']");
    if (current) {
      await expect(marked).toHaveCount(1);
      await expect(marked).toHaveAttribute("data-product", current);
    } else {
      await expect(marked).toHaveCount(0);
    }
  }
});
