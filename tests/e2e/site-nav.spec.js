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

test("the 30px header chart keeps all 18 squares sharp at 1x", async ({
  page,
}) => {
  await page.goto("/");
  const logo = page.locator(".site-header__logo");
  await expect(logo).toHaveCSS("height", "30px");
  await expect(logo).toHaveCSS("width", "30px");

  // Test the actual header raster. A correct SVG path can still leave
  // half-painted pixels or different widths when scaled down to 30px.
  const png = await logo.screenshot();
  const rows = await page.evaluate(async (data) => {
    const image = new Image();
    image.src = "data:image/png;base64," + data;
    await image.decode();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    ctx.drawImage(image, 0, 0);
    return Array.from({ length: image.height }, (_, y) => {
      const row = ctx.getImageData(0, y, image.width, 1).data;
      let pixels = "";
      for (let x = 0; x < row.length; x += 4) {
        pixels += row[x] === 255 ? "." : row[x] < 32 ? "#" : "?";
      }
      return pixels;
    });
  }, png.toString("base64"));

  // Every dark run is three pixels wide. Each tier lasts three rows.
  expect(rows.join("")).not.toContain("?");
  const tiers = rows.filter((row) => row.includes("#"));
  expect(tiers).toEqual(
    ["..#..", "#.#.#", "#.###", "#####", "#####"].flatMap((tier) => {
      const row = tier
        .split("")
        .map((pixel) => pixel.repeat(3))
        .join(".");
      return Array(3).fill("......" + row + ".....");
    }),
  );
});

test("the header keeps its type and positions across layouts @mobile @ios", async ({
  page,
  isMobile,
}) => {
  // This includes three client navigations and three full page loads.
  if (isMobile) test.slow();
  await page.emulateMedia({ reducedMotion: "reduce" });
  const header = page.locator(".site-header");
  const nav = header.locator(
    isMobile
      ? ".site-header__mobile"
      : ".site-header__nav[aria-label='Products']",
  );
  async function measure(current) {
    if (isMobile) await header.locator(".site-header__burger").click();
    await expect(
      nav.locator("[data-product][aria-current=page]"),
    ).toHaveAttribute("data-product", current);
    return header
      .locator(
        ".site-header__inner, .site-header__logo, .site-header__wordmark, .language-switcher, [data-product]:visible, [data-product]:visible svg",
      )
      .evaluateAll((elements) =>
        elements.map((el) => {
          const { fontFamily, fontSize, lineHeight } = getComputedStyle(el);
          const { x, y, width, height } = el.getBoundingClientRect();
          return { fontFamily, fontSize, lineHeight, x, y, width, height };
        }),
      );
  }

  await page.goto("/fr/");
  const initial = await measure("analyzer");
  for (const product of ["wrapped", "tools", "analyzer"]) {
    const link = nav.locator(`[data-product="${product}"]`);
    const destination = await link.getAttribute("href");
    await link.click();
    await page.waitForURL(destination);
    if (isMobile) await nav.waitFor({ state: "hidden" });
    expect(await measure(product)).toEqual(initial);
  }
  for (const product of ["wrapped", "tools"]) {
    await page.goto(`/fr/${product}/`);
    expect(await measure(product)).toEqual(initial);
  }
});
