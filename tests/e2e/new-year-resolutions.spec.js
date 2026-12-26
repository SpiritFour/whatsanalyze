/**
 * /tools/new-year-resolutions: the New Year's deep dive. It shows what the
 * AI checks and the question each check leaves the reader, and hands the
 * chat to the AI with the New Year's question already picked, in season or
 * not (a link names it).
 */
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  expectAsked,
  newYearSeason,
  test,
} = require("./fixtures");

const PAGE = "/tools/new-year-resolutions";
const QUESTION = "Which New Year's resolutions does our chat need?";

test.describe("New Year's resolutions", () => {
  test("shows the seven checks, each with its question, in English and German", async ({
    page,
  }) => {
    await page.goto(PAGE);
    await expect(page.locator("h1")).toContainText(
      "Which resolutions does your chat need for 20",
    );
    await expect(page.locator(".check")).toHaveCount(7);
    await expect(page.locator(".check__ask").first()).toContainText(
      "Which of their messages did I leave hanging this year?",
    );
    // The example reads the same question the drop box hands over.
    await expect(page.locator(".example")).toContainText(QUESTION);

    await page.goto(`/de${PAGE}`);
    await expect(page.locator("html")).toHaveAttribute("lang", /^de/);
    await expect(page.locator(".check")).toHaveCount(7);
  });

  test("hands a dropped chat to the AI with the New Year's question", async ({
    page,
  }) => {
    await page.goto(PAGE);
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);
    await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?\?ask=newyear$/);
    await expect(page.locator("#ai-choose")).toBeVisible();
    await expectAsked(page, QUESTION);
  });

  test("asks for the reader's own chat when the sample is open", async ({
    page,
  }) => {
    // The sample's readings were made for the other questions.
    await page.goto("/tools/ai-chat-analyzer/?ask=newyear&try=sample");
    await expect(
      page.getByText("This question needs your own chat"),
    ).toBeVisible();
  });

  test("leads the results' AI questions for the reader's own chat", async ({
    page,
  }) => {
    test.skip(!newYearSeason(), "only from 20 December to 15 January");
    await page.goto("/");
    await analyzeChat(page);
    const first = page.locator("#ask-ai").getByRole("link").first();
    await expect(first).toHaveText(QUESTION);
    await first.click();
    await expect(page).toHaveURL(/\?ai=newyear/);
  });

  test("leads the AI page's questions while it is in season", async ({
    page,
  }) => {
    test.skip(!newYearSeason(), "only from 20 December to 15 January");
    await page.goto("/tools/");
    await expect(
      page.locator(`a[href$="${PAGE}/"], a[href$="${PAGE}"]`).first(),
    ).toBeAttached();
  });
});
