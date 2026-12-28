/**
 * Chrome's page translation swaps every text node for <font> elements. The
 * words of the Wrapped banner and the home headline change order between
 * languages, so switching the language on a translated page threw
 * NotFoundError (insertBefore) and left them in the old language.
 */
const { expect, test } = require("./fixtures");

const translatePage = () => {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.data.trim() && !node.parentElement.closest("script, style")) {
      texts.push(node);
    }
  }
  for (const text of texts) {
    const font = document.createElement("font");
    font.textContent = text.data;
    text.replaceWith(font);
  }
};

for (const { from, to, path, text } of [
  { from: "/es/", to: "en", path: "/", text: /Wrapped \d{4} is here/ },
  { from: "/", to: "ja", path: "/ja/", text: /チャット/ },
]) {
  test(`switches from ${from} to ${to} on a page the browser translated`, async ({
    page,
  }) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.text().includes("NotFoundError")) errors.push(message.text());
    });

    await page.goto(from);
    await page.waitForFunction(
      () => document.querySelector("#__nuxt")?.__vue_app__,
    );
    await page.evaluate(translatePage);

    await page.locator("#language-select").selectOption(to);
    await expect(page).toHaveURL((url) => url.pathname === path);
    await expect(page.locator("body")).toContainText(text);
    await expect(page.locator("h1")).not.toContainText(
      to === "ja" ? "Analyze" : "Analiza",
    );
    expect(errors).toEqual([]);
  });
}
