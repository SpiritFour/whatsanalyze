/**
 * "Which one is you?" (composables/useWhoAreYou.ts): asked in every upload
 * box right after an upload or a saved chat is picked, kept with the saved
 * chat, and read by Wrapped and the PDF, so no page asks twice.
 */
const { EXAMPLE_CHAT, expect, gaEvents, savedMe, test } = require("./fixtures");

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 30) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

const meAnswered = async (page) =>
  (await gaEvents(page))
    .filter((event) => event.name === "me_answered")
    .map((event) => event.params);

const bubble = (page, author) =>
  page.locator(".first-bubble").filter({
    has: page.locator(".first-bubble__author", { hasText: author }),
  });

test.describe("Which one is you?", () => {
  test.beforeEach(async ({ page }) => {
    await page.keepWhoAreYou();
  });

  test("Wrapped asks after the upload and tells the story from the reader's side", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    const dialog = page.getByTestId("who-are-you");
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("button", { name: "John Doe" }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: "Jane Doe" }).click();
    await page.waitForURL(/wrapped\/results/);
    expect(await meAnswered(page)).toMatchObject([
      { picked: true, people_count: 2, surface: "wrapped" },
    ]);

    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "No thanks" })
      .click();
    // Jane wrote first, which used to put her on the left. She is "you" now:
    // on the right, marked.
    await stepTo(page, page.locator(".first-bubble").first());
    await expect(bubble(page, "Jane")).toHaveClass(/first-bubble--right/);
    await expect(bubble(page, "Jane").getByTestId("you-tag")).toHaveText("you");
    await expect(bubble(page, "John")).toHaveClass(/first-bubble--left/);

    // Kept with the saved chat: the PDF page picks the open chat up, nobody
    // asks, and the PDF is seen from Jane's phone.
    await page.goto("/tools/whatsapp-to-pdf/");
    await expect(page.locator("select[name=chat-me]")).toHaveValue("Jane Doe");
    await expect(dialog).toHaveCount(0);
  });

  test("a tool asks after an upload, and the PDF starts from the answer", async ({
    page,
  }) => {
    await page.goto("/tools/whatsapp-to-pdf/");
    await page.locator("input[type=file]").first().setInputFiles(EXAMPLE_CHAT);
    const dialog = page.getByTestId("who-are-you");
    // The most active person comes first.
    await expect(dialog.getByRole("button").first()).toHaveText(/John Doe/);
    await dialog.getByRole("button", { name: "Jane Doe" }).click();
    await expect(page.locator("select[name=chat-me]")).toHaveValue("Jane Doe");
    expect(await meAnswered(page)).toMatchObject([
      { picked: true, people_count: 2, surface: "tool_pdf" },
    ]);
  });

  test("the answer given on home holds when a tool reopens the upload", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await page
      .getByTestId("who-are-you")
      .getByRole("button", { name: "Jane Doe" })
      .click();
    await expect(page.locator("#results")).toBeVisible();
    // The answer is written to the saved chat once its save is done.
    await expect.poll(() => savedMe(page)).toBe("Jane Doe");

    // The tool reads the kept file again: not asked, and still Jane's side.
    await page.goto("/tools/whatsapp-to-pdf/");
    await expect(page.locator("select[name=chat-me]")).toHaveValue("Jane Doe");
    await expect(page.getByTestId("who-are-you")).toHaveCount(0);
    await page.reload();
    await expect(page.locator("select[name=chat-me]")).toHaveValue("Jane Doe");
  });

  test("the home page asks too; a skip keeps the most active person", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await page.getByTestId("who-are-you-skip").click();
    await expect(page.getByTestId("who-are-you")).toHaveCount(0);
    await expect(page.locator("#results")).toBeVisible();
    expect(await meAnswered(page)).toMatchObject([
      { picked: false, people_count: 2, surface: "home" },
    ]);

    // Skipped, so asked again when the chat is picked from "Your chats".
    await page.goto("/wrapped/");
    await page
      .locator(".library-chats")
      .getByRole("button", { name: "Open", exact: true })
      .click();
    await expect(page.getByTestId("who-are-you")).toBeVisible();
  });

  test("never asks for the sample chat", async ({ page }) => {
    await page.goto("/wrapped/");
    await page.getByTestId("upload-sample").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toBeVisible();
    await expect(page.getByTestId("who-are-you")).toHaveCount(0);
  });

  test("never asks for the sample on home or the AI page, which read it as Emma", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator("#dropzone-slot")
      .getByRole("button", { name: "See a sample chat" })
      .click();
    await expect(page.locator("#results")).toBeVisible();
    await expect(page.getByTestId("who-are-you")).toHaveCount(0);
    expect(await meAnswered(page)).toEqual([]);

    await page.goto("/tools/ai-chat-analyzer/");
    await page.getByRole("button", { name: "See a sample chat" }).click();
    await expect(page.locator("#ai-choose")).toBeVisible();
    await expect(
      page.locator("#ai-ask .chip--on", { hasText: "Emma" }),
    ).toBeVisible();
    await expect(page.getByTestId("who-are-you")).toHaveCount(0);
    // Emma is where the sample starts, not an answer.
    expect(await meAnswered(page)).toEqual([]);
    expect(await savedMe(page)).toBeNull();
  });
});
