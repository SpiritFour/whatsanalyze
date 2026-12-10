/**
 * "Which one is you?" on the first slide of the reader's own Wrapped: the
 * answer puts their messages on the right of the first-messages slide and
 * marks them as "you", and it is kept with the saved chat, so the chat
 * opened again isn't asked twice.
 */
const { EXAMPLE_CHAT, expect, gaEvents, test } = require("./fixtures");

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 30) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

const uploadOwnChat = async (page) => {
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
};

const meAnswered = async (page) =>
  (await gaEvents(page))
    .filter((event) => event.name === "wrapped_me_answered")
    .map((event) => event.params);

const bubble = (page, author) =>
  page.locator(".first-bubble").filter({
    has: page.locator(".first-bubble__author", { hasText: author }),
  });

test.describe("Wrapped: which one is you?", () => {
  test("asks after the upload and tells the story from the reader's side", async ({
    page,
  }) => {
    await uploadOwnChat(page);
    const ask = page.getByTestId("me-question");
    await expect(ask).toBeVisible();
    await expect(ask.getByRole("button", { name: "John" })).toBeVisible();
    // The story waits for the answer, then asks about the picture.
    await ask.getByRole("button", { name: "Jane" }).click();
    await expect(ask).toHaveCount(0);
    await expect(page.getByTestId("picture-consent")).toBeVisible();

    expect(await meAnswered(page)).toMatchObject([
      { picked: true, people_count: 2 },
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
    await expect(bubble(page, "John").getByTestId("you-tag")).toHaveCount(0);

    // Kept with the saved chat: opening it again doesn't ask.
    await page.goto("/wrapped/");
    await page
      .locator(".library-picker")
      .getByRole("button", { name: "Open" })
      .click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toBeVisible();
    await expect(page.getByTestId("me-question")).toHaveCount(0);
    await stepTo(page, page.locator(".first-bubble").first());
    await expect(bubble(page, "Jane")).toHaveClass(/first-bubble--right/);
  });

  test("skipping keeps the story as it was and isn't asked again on reload", async ({
    page,
  }) => {
    await uploadOwnChat(page);
    await page
      .getByTestId("me-question")
      .getByRole("button", { name: "Skip" })
      .click();
    expect(await meAnswered(page)).toMatchObject([
      { picked: false, people_count: 2 },
    ]);
    await page.reload();
    await expect(page.locator(".cover-names")).toBeVisible();
    await expect(page.getByTestId("me-question")).toHaveCount(0);
    await expect(page.getByTestId("you-tag")).toHaveCount(0);
  });

  test("never asks on the sample chat", async ({ page }) => {
    await page.goto("/wrapped/");
    await page.getByTestId("wrapped-sample").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toBeVisible();
    await expect(page.getByTestId("me-question")).toHaveCount(0);
  });
});
