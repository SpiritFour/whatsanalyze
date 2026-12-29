/**
 * The last slide of the reader's own Wrapped with the AI slides on
 * (`wrappedAi`): everything on one screen, and one button to share, which
 * opens the share screen on a phone and copies the link on a computer. The
 * story's link always goes out; "Save image" has the image alone.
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

/**
 * A phone with a share screen, answered by the test. `refuses`: an in-app
 * browser that doesn't open it.
 */
const onPhone = (page, { refuses = false } = {}) =>
  page.addInitScript((refuses) => {
    const match = window.matchMedia.bind(window);
    window.matchMedia = (query) =>
      match(query === "(pointer: coarse)" ? "all" : query);
    window.__shared = [];
    navigator.canShare = () => !refuses;
    navigator.share = async (data) => {
      if (refuses) throw new DOMException("no", "NotAllowedError");
      window.__shared.push({
        text: data.text ?? null,
        files: (data.files ?? []).length,
      });
    };
  }, refuses);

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

  const sharedOnce = async (page) => {
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    return page.evaluate(() => window.__shared.pop());
  };

  test("on Android, sharing sends the image and the link at once, and Save image the image alone", async ({
    page,
  }) => {
    const docs = await stubShareStore(page.context());
    await onPhone(page);
    const share = await toLastSlide(page);

    // The image alone, to the photos or an app: nothing is uploaded
    await page.getByTestId("save-image").click();
    expect(await sharedOnce(page)).toEqual({ text: null, files: 1 });
    expect(docs.size).toBe(0);
    expect(await event(page, "wrapped_card_shared")).toMatchObject({
      method: "native",
      link: false,
    });

    await page.getByTestId("share-options").click();
    const options = page.getByTestId("share-options-dialog");
    await expect(options).toContainText(
      "Anyone who sees the post can open the story",
    );
    await expect(page.getByTestId("share-with-link")).toHaveCount(0);
    await page.getByTestId("hide-names").check();
    await page.getByTestId("share-options-done").click();
    await expect(options).toHaveCount(0);

    await expect(share).toBeEnabled();
    await share.click();
    const shared = await sharedOnce(page);
    expect(shared.files).toBe(1);
    expect(shared.text).toMatch(/utm_content=plain&ref=wp2_ai_plain#s=/);
    await expect.poll(() => docs.size).toBe(1);
  });

  test("on an iPhone, sharing sends the link, and Save image opens the share screen @ios", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "webkit", "about iOS Safari");
    const docs = await stubShareStore(page.context());
    await onPhone(page);
    const share = await toLastSlide(page);
    await share.click();
    const shared = await sharedOnce(page);
    // WhatsApp there keeps one of the two, so the link goes without the image
    expect(shared.files).toBe(0);
    expect(shared.text).toContain("I wrapped our chat");
    expect(shared.text).toMatch(/&ref=wp2_ai_link#s=/);
    await expect.poll(() => docs.size).toBe(1);
    await expect(page.getByTestId("send-link-after-card")).toHaveCount(0);
    expect(await event(page, "story_shared")).toMatchObject({
      method: "native",
      picture_arm: "ai",
    });

    await page.getByTestId("save-image").click();
    expect(await sharedOnce(page)).toEqual({ text: null, files: 1 });
  });

  test("the tap that closes the share screen doesn't step the story back", async ({
    page,
  }) => {
    await stubShareStore(page.context());
    await onPhone(page);
    await page.addInitScript(() => {
      navigator.share = () =>
        new Promise((_, reject) => {
          window.__dismiss = () => reject(new DOMException("", "AbortError"));
        });
    });
    const share = await toLastSlide(page);
    const box = await page.locator(".story-frame").boundingBox();
    const tapLeft = () => page.mouse.click(box.x + 20, box.y + 60);

    // iOS hands it to the page before the sheet reports closed, or after.
    await share.click();
    await page.waitForFunction(() => window.__dismiss);
    await tapLeft();
    await page.evaluate(() => window.__dismiss());
    await tapLeft();
    await page.waitForTimeout(800);
    await expect(share).toBeVisible();

    // The next one is the reader's.
    await tapLeft();
    await expect(share).toHaveCount(0);
  });

  test("a phone browser without a share screen copies the link", async ({
    page,
  }) => {
    await stubShareStore(page.context());
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);
    await onPhone(page, { refuses: true });
    await (await toLastSlide(page)).click();
    await expect(
      page.getByText("Secure link copied to your clipboard."),
    ).toBeVisible();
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
