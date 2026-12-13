/**
 * The comparison table on the WhatsApp export guide: every answer says which
 * tool it is about, on a phone too, where the column headings can't be seen;
 * each claim's source is linked; and it is in the reader's language.
 */
const { expect, test } = require("./fixtures");

const GUIDE = "/how-to-export-your-whatsapp-chat/";
const TOOLS = [
  "WhatsAnalyze",
  "WhatsApp Chat Exporter",
  "ChatGPT",
  "What Brandon Thinks",
  "ChatStats",
];

test.describe("the comparison on the export guide", () => {
  test("names every tool's answers and links the sources", async ({ page }) => {
    await page.goto(GUIDE);
    const compare = page.locator("#compare");
    const table = compare.locator("table");

    for (const name of TOOLS) {
      await expect(
        table.getByRole("columnheader", { name, exact: true }),
      ).toBeAttached();
    }
    await expect(table.getByRole("rowheader")).toHaveCount(4);
    const labels = await table
      .locator("tbody td")
      .evaluateAll((cells) => cells.map((td) => td.dataset.label));
    expect(labels).toHaveLength(4 * TOOLS.length);
    expect([...new Set(labels)]).toEqual(TOOLS);

    // Where each claim comes from, read on a stated day.
    await expect(compare.getByText(/own pages, read on/)).toBeVisible();
    const sources = compare.locator(".export-guide__sources a");
    await expect(sources).toHaveCount(6);
    for (const link of await sources.all()) {
      await expect(link).toHaveAttribute("rel", /nofollow/);
    }
    await expect(
      compare.getByRole("link", { name: /What Brandon Thinks in detail/ }),
    ).toHaveAttribute("href", /\/what-brandon-thinks-alternative\/?$/);
  });

  test("fits a phone and labels every answer there @mobile @ios", async ({
    page,
  }) => {
    // The size the task names, in the desktop project as well.
    await page.setViewportSize({ width: 393, height: 852 });
    await page.goto(GUIDE);
    const table = page.locator("#compare table");
    await table.scrollIntoViewIfNeeded();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);

    // The headings row is hidden on a phone, so each answer shows its tool.
    const shown = await table
      .locator("tbody td")
      .evaluateAll((cells) =>
        cells.map((td) =>
          getComputedStyle(td, "::before").content.replace(/"/g, ""),
        ),
      );
    expect([...new Set(shown)]).toEqual(TOOLS);
    const width = page.viewportSize().width;
    for (const cell of await table.locator("tbody td").all()) {
      const box = await cell.boundingBox();
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
  });

  test("is in the reader's language", async ({ page }) => {
    await page.goto(`/de${GUIDE}`);
    await expect(
      page.getByRole("heading", {
        name: "WhatsAnalyze im Vergleich mit anderen Tools",
      }),
    ).toBeVisible();
    await expect(
      page.locator("#compare").getByRole("rowheader", { name: "Preis" }),
    ).toBeAttached();
  });
});
