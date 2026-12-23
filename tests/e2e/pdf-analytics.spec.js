const { EXAMPLE_CHAT, expect, gaEvents, test } = require("./fixtures");

/** What the PDF tool reports to GA4 while someone designs and saves a PDF. */
test.describe("the PDF tool's analytics", () => {
  const eventsOf = async (page, name) =>
    (await gaEvents(page)).filter((e) => e.name === name).map((e) => e.params);

  const openTool = async (page) => {
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
  };
  const changes = async (page) =>
    (await eventsOf(page, "pdf_design_change")).map(
      ({ option, value, pro }) => `${option}=${value}${pro ? " (pro)" : ""}`,
    );

  test("count every change, the first one included, and a reset once", async ({
    page,
  }) => {
    await openTool(page);
    await page.locator('label:has([data-style="android-dark"])').click();
    await expect.poll(() => changes(page)).toEqual(["style=android-dark"]);

    await page.locator('[data-controls="content"]').click();
    await page.getByLabel("Show times").uncheck();
    await expect
      .poll(() => changes(page))
      .toEqual(["style=android-dark", "show_times=false"]);

    // Whose side it is goes by position: names never leave the device.
    const people = page.locator('select[name="chat-me"] option:not(:checked)');
    const other = await people.first().getAttribute("value");
    await page.locator('select[name="chat-me"]').selectOption(other);
    await expect
      .poll(async () => (await changes(page)).at(-1))
      .toMatch(/^point_of_view=\d$/);

    await page.locator("[data-reset-design]").click();
    await expect.poll(() => eventsOf(page, "pdf_design_reset")).toHaveLength(1);
    // Past the pause a change waits for before it is sent.
    await page.waitForTimeout(1200);
    expect(await changes(page)).toHaveLength(3);
    expect(JSON.stringify(await gaEvents(page))).not.toContain("Doe");
  });

  test("say which tabs are opened and where the Pro note is seen", async ({
    page,
  }) => {
    await openTool(page);
    await page.locator('label:has([data-style="midnight"])').click();
    await page.locator('[data-controls="design"]').click();
    await page.locator('[data-tab="cover"]').click();
    expect(
      (await eventsOf(page, "pdf_tool_tab")).map((e) => [e.mode, e.step]),
    ).toEqual([
      ["settings", "design"],
      ["preview", "cover"],
    ]);
    expect(
      (await eventsOf(page, "pdf_pro_note_shown")).map((e) => e.where).sort(),
    ).toEqual(["download", "panel"]);
  });

  test("say what was made, where, and how long it took", async ({ page }) => {
    test.setTimeout(120_000);
    await openTool(page);
    const download = page.waitForEvent("download");
    await page
      .getByRole("button", { name: /Download free preview PDF/i })
      .click();
    await download;
    await expect
      .poll(() => eventsOf(page, "pdf_generated"))
      .toEqual([
        expect.objectContaining({
          file_type: "pdf_sample",
          where: "pdf_tool",
          duration_ms: expect.any(Number),
          pdf_style: "iphone-light",
          pdf_background: "none",
          pdf_custom_cover: false,
          pdf_analysis: true,
        }),
      ]);
    expect(await eventsOf(page, "file_download")).toEqual([
      expect.objectContaining({ file_type: "pdf_sample", where: "pdf_tool" }),
    ]);
  });

  test("say when a PDF could not be made", async ({ page }) => {
    await openTool(page);
    // The PDF's layout frame can't be made: every build fails.
    await page.evaluate(() => {
      const create = document.createElement.bind(document);
      document.createElement = (tag, ...rest) => {
        if (String(tag).toLowerCase() === "iframe") throw new TypeError("no");
        return create(tag, ...rest);
      };
    });
    await page
      .getByRole("button", { name: /Download free preview PDF/i })
      .click();
    await expect
      .poll(() => eventsOf(page, "pdf_failed"), { timeout: 30_000 })
      .toEqual([
        expect.objectContaining({
          where: "pdf_tool",
          mode: "sample",
          reason: "TypeError",
        }),
      ]);
    expect(await eventsOf(page, "pdf_generated")).toEqual([]);
  });
});
