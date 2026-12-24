/**
 * The last slide of the reader's own Wrapped with the AI slides on
 * (`wrappedAi`): everything on one screen, and one button to share, which
 * opens the share screen on a phone and copies the link on a computer.
 * The earlier slide, behind the switch, is in wrapped-story.spec.js.
 */
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  stubShareStore,
  test,
} = require("./fixtures");

const toLastSlide = async (page) => {
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
  const share = page.getByTestId("share-image");
  for (let i = 0; i < 30 && !(await share.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(share).toBeEnabled();
  return share;
};

/** A phone with a share screen, answered by the test. */
const onPhone = (page) =>
  page.addInitScript(() => {
    const match = window.matchMedia.bind(window);
    window.matchMedia = (query) =>
      match(query === "(pointer: coarse)" ? "all" : query);
    window.__shared = [];
    navigator.canShare = () => true;
    navigator.share = async (data) => {
      window.__shared.push({ text: data.text ?? null });
    };
  });

const event = async (page, name) =>
  (await gaEvents(page)).find((e) => e.name === name)?.params;

test.describe("Wrapped's last slide on one screen", () => {
  test("on a computer, sharing copies the link, and it opens for the other person", async ({
    page,
    otherPerson,
  }) => {
    const docs = await stubShareStore(page.context());
    await stubShareStore(otherPerson.context(), docs);
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);

    const share = await toLastSlide(page);
    await expect(page.getByTestId("whatsapp-link")).toHaveCount(0);
    await expect(page.getByTestId("copy-link")).toHaveCount(0);
    // Said before the tap; nothing has left the device yet.
    await expect(
      page.getByText("With the link to our story, names included"),
    ).toBeVisible();
    expect(docs.size).toBe(0);

    await share.click();
    await expect(
      page.getByText("Secure link copied to your clipboard."),
    ).toBeVisible();
    expect(docs.size).toBe(1);
    expect(await event(page, "story_shared")).toMatchObject({ method: "copy" });

    const link = await page.evaluate(() => navigator.clipboard.readText());
    await otherPerson.goto(link.replace(/^https?:\/\/[^/]+/, ""));
    await expect(otherPerson.locator(".cover-names")).toHaveText("John & Jane");
  });

  test("on a phone, sharing opens the share screen, with the link unless unticked", async ({
    page,
  }) => {
    const docs = await stubShareStore(page.context());
    await onPhone(page);
    const share = await toLastSlide(page);

    await page.getByTestId("share-options").click();
    const options = page.getByTestId("share-options-dialog");
    await expect(options).toContainText(
      "Anyone who sees the post can open the story",
    );
    await page.getByTestId("share-with-link").uncheck();
    await page.getByTestId("hide-names").check();
    await page.getByTestId("share-options-done").click();
    await expect(options).toHaveCount(0);
    await expect(page.getByText("Only the image, without names")).toBeVisible();

    const shared = (index) =>
      page.evaluate((index) => window.__shared[index]?.text, index);
    await share.click();
    await expect.poll(() => shared(0)).toContain("utm_content=plain");
    expect(await shared(0)).not.toContain("#s=");
    expect(docs.size).toBe(0);

    await page.getByTestId("share-options").click();
    await page.getByTestId("share-with-link").check();
    await page.getByTestId("share-options-done").click();
    await share.click();
    await expect.poll(() => shared(1)).toContain("#s=");
    await expect.poll(() => docs.size).toBe(1);
  });

  test("a story that didn't upload can be tried again", async ({ page }) => {
    let failing = true;
    const docs = await stubShareStore(page.context());
    await page
      .context()
      .route("https://firestore.googleapis.com/**", async (route) => {
        if (!failing || route.request().method() !== "POST") {
          return route.fallback();
        }
        return route.fulfill({
          status: 503,
          headers: { "access-control-allow-origin": "*" },
          json: { error: { code: 503, status: "UNAVAILABLE" } },
        });
      });
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);

    await (await toLastSlide(page)).click();
    const error = page.getByRole("alert");
    await expect(error).toContainText("The story didn't upload");
    failing = false;
    await error.getByRole("button", { name: "Try again" }).click();
    await expect(page.getByText("Done. The link works now.")).toBeVisible();
    expect(docs.size).toBe(1);
  });

  test("a new chat goes back to the Wrapped upload", async ({ page }) => {
    await toLastSlide(page);
    await page.getByTestId("another-chat").click();
    await expect(page).toHaveURL(/\/wrapped\/$/);
  });

  for (const height of [664, 553]) {
    test(`fits a phone ${height}px high without scrolling @mobile`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 375, height });
      await toLastSlide(page);
      await expect(page.getByTestId("share-card")).toBeInViewport();
      await expect(page.getByTestId("ai-pro")).toBeInViewport({ ratio: 1 });
      // Once everything has slid in.
      await expect
        .poll(() =>
          page
            .locator(".story-slide__body")
            .evaluate((slide) => slide.scrollHeight - slide.clientHeight),
        )
        .toBeLessThanOrEqual(1);
    });
  }
});
