/**
 * What search engines read on and around the AI analyzer: its own snippet
 * and FAQ in the prerendered HTML, and the plain links that lead to it.
 */
const { expect, test } = require("./fixtures");

test.describe("the AI analyzer in search", () => {
  test("serves its FAQ in the HTML and its own address as og:url", async ({
    page,
  }) => {
    // Prerendered, not only after hydration: that is what a crawler reads.
    const html = await (
      await page.request.get("/tools/ai-chat-analyzer/")
    ).text();
    expect(html).toContain("Can I analyze a WhatsApp chat with ChatGPT?");
    expect(html).toContain("How does AI chat analysis work?");

    await page.goto("/de/tools/ai-chat-analyzer/");
    await expect(page).toHaveTitle(/WhatsApp Chat Analyse mit KI/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      /\/de\/tools\/ai-chat-analyzer\/$/,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      /\/de\/tools\/ai-chat-analyzer\/$/,
    );
    await expect(
      page.locator(".landing-faq__question", { hasText: "ChatGPT" }),
    ).toHaveCount(1);
  });

  test("is linked from the Wrapped landing and the export guide", async ({
    page,
  }) => {
    for (const path of ["/wrapped/", "/how-to-export-your-whatsapp-chat/"]) {
      const html = await (await page.request.get(path)).text();
      expect(html, path).toContain('href="/tools/ai-chat-analyzer/"');
    }

    await page.goto("/wrapped/");
    const link = page.getByTestId("wrapped-ai-analyzer-link");
    await expect(link).toContainText("AI WhatsApp chat analyzer");
    await link.click();
    await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?$/);
  });
});
