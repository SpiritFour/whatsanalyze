const { expect, gaEvents, test } = require("./fixtures");

// The ways to the PDF tool from pages that only talked about the PDF.

test("the home page's PDF section leads to the PDF tool @mobile", async ({
  page,
}) => {
  await page.goto("/");
  const button = page.getByTestId("home-pdf-cta");
  await expect(button).toHaveText("Make my PDF");
  await button.click();
  await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf\/?$/);
  await expect(page.locator("#dropzone-slot")).toBeVisible();
  expect(
    (await gaEvents(page)).filter((e) => e.name === "tool_cta_click"),
  ).toContainEqual({
    name: "tool_cta_click",
    params: expect.objectContaining({
      tool_name: "home",
      cta_type: "pdf_tool",
    }),
  });
});

test("another messenger's page opens the PDF tool for that messenger", async ({
  page,
}) => {
  await page.goto("/signal-chat-analyzer");
  await expect(page.getByTestId("home-pdf-cta")).toHaveAttribute(
    "href",
    /\/tools\/whatsapp-to-pdf\/?\?messenger=signal$/,
  );
});

for (const locale of ["", "/de", "/he"]) {
  test(`every export guide says how to get a PDF (${locale || "en"})`, async ({
    page,
  }) => {
    for (const guide of [
      "whatsapp",
      "instagram",
      "telegram",
      "facebook-messenger",
      "signal",
    ]) {
      await page.goto(`${locale}/how-to-export-your-${guide}-chat`);
      const heading = page.locator("#pdf");
      await expect(heading).toHaveCount(1);
      await expect(heading).toContainText("PDF");
      await expect(
        page
          .locator(".content-page, article, main")
          .first()
          .locator(`a[href="${locale}/tools/whatsapp-to-pdf/"]`)
          .first(),
      ).toBeAttached();
    }
  });
}

test("the PDF pages answer how to print a chat", async ({ page }) => {
  for (const [path, question] of [
    ["whatsapp-to-pdf", "How do I print a WhatsApp chat?"],
    ["court-evidence", "How do I print WhatsApp messages for court?"],
    [
      "proof-of-relationship",
      "How do I print WhatsApp messages for a visa application?",
    ],
  ]) {
    await page.goto(`/tools/${path}`);
    await page.getByText(question, { exact: true }).click();
    await expect(page.locator("details[open] p")).toContainText("print");
  }
});
