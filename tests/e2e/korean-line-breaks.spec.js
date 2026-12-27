/**
 * Korean lines break between words (assets/variables.scss), Chinese and
 * Japanese ones anywhere, and long names, links and words still stay inside
 * their boxes.
 */
const { expect, test } = require("./fixtures");

const wrapping = (locator) =>
  locator.evaluate((element) => {
    const { wordBreak, overflowWrap } = getComputedStyle(element);
    return [wordBreak, overflowWrap];
  });

// Against the width asked for: on a phone `innerWidth` grows with the page.
const pageWidth = (page) =>
  page.evaluate(() => document.documentElement.scrollWidth);

/** The words of visible Korean headings and card titles cut over two lines. */
const cutWords = (page) =>
  page.evaluate(() => {
    const cut = [];
    const range = document.createRange();
    const texts = document.createTreeWalker(
      document.querySelector("#__nuxt"),
      NodeFilter.SHOW_TEXT,
    );
    while (texts.nextNode()) {
      const node = texts.currentNode;
      for (const word of node.data.matchAll(/[가-힣]{2,}/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const lines = new Set(
          [...range.getClientRects()].map((rect) => Math.round(rect.top)),
        );
        if (lines.size > 1) cut.push(word[0]);
      }
    }
    return cut;
  });

for (const [locale, expected] of [
  ["/ko", ["keep-all", "anywhere"]],
  ["/ja", ["normal", "normal"]],
  ["/zh-hant", ["normal", "normal"]],
  ["", ["normal", "normal"]],
]) {
  test(`${locale || "/en"} breaks lines its own way`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(`${locale}/`);
    expect(await wrapping(page.locator("h1").first())).toEqual(expected);
    if (locale === "/ko") expect(await cutWords(page)).toEqual([]);
    expect(await pageWidth(page)).toBeLessThanOrEqual(320);
  });
}

test("short Korean buttons stay on one line where it is tight", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/ko/wrapped/");
  expect(await cutWords(page)).toEqual([]);
});

test("a Korean page keeps long names, links and other languages in the box", async ({
  page,
}) => {
  const texts = [
    "ㅋ".repeat(150),
    `https://example.com/${"a".repeat(160)}`,
    "これは長い日本語の文章ですがスペースがないのでどこでも改行できるはずです".repeat(
      2,
    ),
  ];
  const names = [
    "가나다라마바사아자차카타파하".repeat(3),
    "사랑하는우리엄마항상건강하세요",
  ];
  const chat = Array.from(
    { length: 30 },
    (_, i) =>
      `[1/${1 + (i % 27)}/21, 09:0${i % 10}:00] ${names[i % 2]}: ${texts[i % 3]}`,
  ).join("\n");
  await page.setViewportSize({ width: 390, height: 760 });
  await page.goto("/ko/");
  await page.locator("#uploadmytextfile").setInputFiles({
    name: "chat.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(chat),
  });
  await expect(page.locator("#chat .message").first()).toBeAttached();
  // A word without spaces doesn't widen its chip past the card: the page hides
  // what overflows, so its width alone wouldn't tell.
  const chips = page.locator(".wa-scope .rounded-full", { hasText: "ㅋㅋㅋ" });
  await expect(chips.first()).toBeAttached();
  for (const box of await chips.all()) {
    const { x, width } = await box.boundingBox();
    expect(x + width).toBeLessThanOrEqual(390);
  }
  const hours = page
    .locator(".wa-scope .rounded-token-lg")
    .getByText(/^\d\d:00$/);
  await expect(hours.first()).toBeAttached();
  for (const hour of await hours.all()) {
    const { x, width } = await hour.boundingBox();
    expect(x + width).toBeLessThanOrEqual(390);
  }
  // The chat's own rule stands.
  expect((await wrapping(page.locator("#chat .message").first()))[0]).toBe(
    "break-word",
  );
  expect(await pageWidth(page)).toBeLessThanOrEqual(390);
});

test("the Korean page's PDF preview breaks lines as the PDF does", async ({
  page,
}) => {
  await page.goto("/ko/tools/whatsapp-to-pdf/");
  await page.getByTestId("upload-sample").first().click();
  // In a shadow root, which inherits from the page; the PDF is laid out in a
  // document of its own (utils/pdf/document.ts), with the browser's defaults.
  const preview = page.locator(".chat-preview .cv-root").first();
  await expect(preview).toBeAttached();
  expect(await wrapping(preview)).toEqual(["normal", "normal"]);
});
