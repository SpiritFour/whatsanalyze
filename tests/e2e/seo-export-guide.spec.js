/**
 * The export guide as search engines see it: one canonical slash address
 * (most of its historic impressions sit on the old slash-less one), and the
 * short answers above the steps.
 */
const { expect, test } = require("./fixtures");

test.describe("the export guide in search", () => {
  test("answers what Export chat does, who finds out and the Web question", async ({
    page,
  }) => {
    await page.goto("/how-to-export-your-whatsapp-chat/");

    await expect(page).toHaveTitle(
      "How to Export a WhatsApp Chat: iPhone, Android, Web & PDF",
    );
    for (const name of [
      'What does "Export chat" do?',
      "Does the other person know if I export a chat?",
      "Export chat not available on WhatsApp Web?",
    ]) {
      await expect(page.getByRole("heading", { name })).toBeVisible();
    }
    await expect(
      page.getByRole("link", {
        name: "WhatsApp's help page on Restricted chat",
      }),
    ).toHaveAttribute("href", "https://faq.whatsapp.com/715385484388016");

    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://whatsanalyze.com/how-to-export-your-whatsapp-chat/",
    );
    const sitemap = await (await page.request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(
      "<loc>https://whatsanalyze.com/how-to-export-your-whatsapp-chat/</loc>",
    );
    expect(sitemap).not.toContain(
      "<loc>https://whatsanalyze.com/how-to-export-your-whatsapp-chat</loc>",
    );
  });

  test("gives the same answers in Spanish", async ({ page }) => {
    await page.goto("/es/how-to-export-your-whatsapp-chat/");
    await expect(
      page.getByRole("heading", {
        name: "¿La otra persona se entera si exporto un chat?",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "¿No aparece «Exportar chat» en WhatsApp Web?",
      }),
    ).toBeVisible();
  });
});
