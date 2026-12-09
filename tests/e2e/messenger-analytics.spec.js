const { test, expect, analyzeChat, gaEvents } = require("./fixtures");

/** The params of every event of one name the page has sent so far. */
const sent = async (page, name) =>
  (await gaEvents(page))
    .filter((event) => event.name === name)
    .map((event) => event.params);

test("a WhatsApp upload on the home page is counted as WhatsApp", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page);

  expect(await sent(page, "file_parsed_success")).toEqual([
    expect.objectContaining({ messenger: "whatsapp" }),
  ]);
  expect(await sent(page, "chat_analyzed")).toEqual([
    expect.objectContaining({ messenger: "whatsapp" }),
  ]);
});

test("a Telegram upload is counted as Telegram", async ({ page }) => {
  await page.goto("/telegram-chat-analyzer/");
  await page.locator("#uploadmytextfile").setInputFiles({
    name: "result.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        type: "personal_chat",
        name: "Weekend plans",
        messages: [
          {
            type: "message",
            from: "Mia",
            date_unixtime: "1796126400",
            text: "Sunday works for me",
          },
          {
            type: "message",
            from: "Noah",
            date_unixtime: "1796126460",
            text: "See you then!",
          },
        ],
      }),
    ),
  });
  await expect(page.locator("#chat")).toContainText("Sunday works for me");

  expect(await sent(page, "file_parsed_success")).toEqual([
    expect.objectContaining({ messenger: "telegram" }),
  ]);
  expect(await sent(page, "chat_analyzed")).toEqual([
    expect.objectContaining({ messenger: "telegram" }),
  ]);
});

test("picking a messenger in the works-with row is counted", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Show 4 more apps" }).click();
  await page.getByRole("button", { name: "Signal", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Signal", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");

  expect(await sent(page, "expand_messengers")).toEqual([
    expect.objectContaining({ hidden_count: 4, source_page: "/" }),
  ]);
  expect(await sent(page, "select_messenger")).toEqual([
    expect.objectContaining({ messenger: "signal", source_page: "/" }),
  ]);
});

// The first screen of a phone, with the browser's bars showing, has to hold
// both ways in: a visitor who never scrolls still sees the upload button and
// the sample chat. 375×635 is a 5.4" iPhone's Safari.
for (const path of [
  "/",
  "/signal-chat-analyzer/",
  "/instagram-chat-analyzer/",
  "/facebook-messenger-chat-analyzer/",
  "/telegram-chat-analyzer/",
]) {
  test(`both upload buttons are on a phone's first screen on ${path} @mobile @ios`, async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "about phone screens");
    for (const viewport of [page.viewportSize(), { width: 375, height: 635 }]) {
      await page.setViewportSize(viewport);
      await page.goto(path);
      for (const name of ["Select Chat File", "Try With Sample Chat"]) {
        const box = await page
          .locator("#dropzone-slot")
          .getByText(name, { exact: true })
          .boundingBox();
        const label = `${name} at ${viewport.width}×${viewport.height}`;
        expect(box, label).not.toBe(null);
        expect(box.y + box.height, label).toBeLessThanOrEqual(viewport.height);
      }
    }
  });
}
