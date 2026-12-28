/**
 * A saved chat's results on a page of their own (pages/results.vue): it has
 * an address that survives a reload and opens in a new tab, and every tool
 * with a saved chat open leads back to it.
 */
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  gaEvents,
  test,
} = require("./fixtures");

/** The charts of the chat, laid out and no longer behind the placeholder. */
async function expectCharts(page) {
  await expect(
    page
      .locator("#results")
      .getByRole("heading", { name: "Chat Timeline", exact: true }),
  ).toBeVisible();
  await expect(page.getByTestId("results-loading")).toHaveCount(0);
}

const name = (page) => page.getByRole("heading", { level: 1 });

test("results have an address: reload, new tab, and back from a tool @mobile", async ({
  page,
  context,
}) => {
  await page.goto("/tools/word-counter/");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  const back = page.getByTestId("to-results");
  await expect(back).toHaveText(/All results/);
  await back.click();
  await page.waitForURL(/\/results\/?\?chat=/);
  await expect(name(page)).toContainText("Jane Doe");
  await expectCharts(page);
  await expect(page.locator("head meta[name=robots]")).toHaveAttribute(
    "content",
    "noindex",
  );
  // The chat's own page: no way "to the results" on the results.
  await expect(back).toHaveCount(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.reload();
  await expect(name(page)).toContainText("Jane Doe");
  await expectCharts(page);

  const tab = await context.newPage();
  await tab.goto(page.url());
  await expect(name(tab)).toContainText("Jane Doe");
  await expectCharts(tab);
  expect(
    (await gaEvents(tab)).filter((e) => e.name === "library_opened"),
  ).toHaveLength(1);

  // From here into a tool, with this chat, and to the chat's hub page.
  await tab.goto("/tools/message-counter/");
  await expect(tab.getByTestId("to-results")).toBeVisible();
  await page.getByTestId("results-back").click();
  await expect(page).toHaveURL(/\/chats\/?\?chat=/);
});

test("the bare address shows the chat this tab has open, as after a payment", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page);
  await expect(page.locator(".library-status")).toContainText(
    "Saved on this device",
  );
  await expect(page.getByTestId("to-results")).toHaveCount(0);
  await page.goto("/results/");
  await expect(name(page)).toContainText("Jane Doe");
  await expectCharts(page);
});

test("a chat that isn't saved here says so, without showing another one", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page);
  await expect(page.locator(".library-status")).toContainText(
    "Saved on this device",
  );
  await page.goto("/results/?chat=nothing");
  await expect(page.getByTestId("results-missing")).toContainText(
    "isn't saved on this device",
  );
  await expect(page.locator("#download-graphs")).toHaveCount(0);
});
