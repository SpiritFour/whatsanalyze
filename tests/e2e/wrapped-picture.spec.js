/**
 * Wrapped's illustrated share picture (utils/wrapped/picture.ts): asked once
 * on the reader's own story, drawn while they watch from an anonymized
 * sample of the chat, shared at the end with a link tagged as the
 * picture's. The image model never runs here: createShareImage is answered
 * by the test.
 */
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  stubCallableFailure,
  stubShareStore,
  stubStreamingCallable,
  test,
  withoutWrappedAi,
} = require("./fixtures");

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 45) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

/** A portrait JPEG, as the image model sends it (base64). */
const illustration = (page) =>
  page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#21a68d";
    ctx.fillRect(0, 0, 1024, 1536);
    return canvas.toDataURL("image/jpeg", 0.9).split(",")[1];
  });

/**
 * The share sheet, answered by the test: what was shared, and what the tap
 * copied (the story's link, on an iPhone). The story's upload goes to a
 * stand-in for Firestore; its documents are returned.
 */
const fakeShareSheet = async (page) => {
  await page.addInitScript(() => {
    window.__shared = [];
    window.__copied = [];
    navigator.canShare = () => true;
    navigator.share = async (data) => {
      window.__shared.push({
        text: data.text ?? null,
        files: (data.files ?? []).map((f) => f.name),
      });
    };
    const copy = document.execCommand.bind(document);
    document.execCommand = (command, ...rest) => {
      if (command !== "copy") return copy(command, ...rest);
      window.__copied.push(document.activeElement?.value ?? "");
      return true;
    };
  });
  return stubShareStore(page.context());
};

/**
 * The story's own link, as it goes with the share image, tagged with the
 * sharer's group in the picture test (the suite's: `ai`).
 */
const STORY_LINK =
  /\/wrapped\/results\/?\?utm_source=wrapped_share&utm_medium=card&utm_content=(picture|plain)&ref=wp2_ai_\1#\S+/;

const openOwnStory = async (page) => {
  await withoutWrappedAi(page);
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
};

test.describe("Wrapped's illustrated share picture", () => {
  test("asks once, draws it from the anonymized chat, and shares it with a tagged link", async ({
    page,
  }) => {
    const docs = await fakeShareSheet(page);
    await page.goto("/wrapped/");
    const image = await illustration(page);
    const calls = await stubStreamingCallable(page, "createShareImage", {
      image,
      mediaType: "image/jpeg",
      caption: "Two people, one shared calendar, zero agreement.",
      style: "explainer",
      remaining: 1,
      limit: 2,
    });

    await openOwnStory(page);
    const ask = page.getByTestId("picture-consent");
    await expect(ask).toBeVisible();
    await expect(ask).toContainText("anonymized excerpts");
    // Nothing goes out before the answer
    expect(calls).toHaveLength(0);
    await ask.getByRole("button", { name: "Yes, draw it" }).click();

    // Drawn straight away from the chat's own messages, anonymized: no
    // name goes out, and it is free, so no login
    await expect.poll(() => calls.length).toBe(1);
    const sent = calls[0].postDataJSON().data;
    expect(sent.source).toBe("wrapped");
    expect(sent.email).toBeUndefined();
    expect(sent.subscriptionId).toBeUndefined();
    expect(sent.card).toBeUndefined();
    expect(sent.chat.people).toEqual(["Person A", "Person B"]);
    expect(sent.chat.year).toBe(2021);
    expect(sent.chat.transcript).toMatch(/Person A: /);
    expect(sent.chat.transcript.split("\n").length).toBeGreaterThan(20);
    expect(JSON.stringify(sent)).not.toMatch(/John|Jane/);

    // The finale shares the picture, its link tagged as the picture's
    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    await expect(page.getByTestId("picture-drawing")).toHaveCount(0);
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    expect(shared.files).toHaveLength(1);
    // The story's own link goes with it, tagged as the picture's, and the
    // encrypted story is uploaded so the link opens
    expect(shared.text).toContain("I wrapped our chat");
    expect(shared.text).toMatch(STORY_LINK);
    expect(shared.text).toContain("utm_content=picture&ref=wp2_ai_picture#");
    await expect.poll(() => docs.size).toBeGreaterThan(0);

    const events = await gaEvents(page);
    expect(
      events
        .filter((e) =>
          ["ai_consent", "wrapped_picture", "wrapped_card_shared"].includes(
            e.name,
          ),
        )
        .map((e) => [
          e.name,
          e.params.granted ?? e.params.outcome ?? e.params.picture,
        ]),
    ).toEqual([
      ["ai_consent", true],
      ["wrapped_picture", "ready"],
      ["wrapped_card_shared", true],
    ]);
    expect(events.find((e) => e.name === "ai_consent").params).toMatchObject({
      surface: "wrapped",
      consent_version: "wrapped-picture-2",
    });
    expect(
      events.find((e) => e.name === "wrapped_card_shared").params,
    ).toMatchObject({
      card: "summary",
      picture: true,
      link: true,
      picture_arm: "ai",
    });

    // Asked once: the next story gets its picture without asking again. The
    // same chat again shows the picture kept with it on this device, rather
    // than drawing and paying for another.
    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    await expect
      .poll(async () =>
        (await gaEvents(page))
          .filter((e) => e.name === "wrapped_picture")
          .map((e) => e.params.outcome),
      )
      .toEqual(["kept"]);
    expect(calls).toHaveLength(1);
  });

  test("after a reload, draws it from the chat saved on this device", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    const image = await illustration(page);
    // The first try is cut off, as a reload mid-drawing would
    const calls = [];
    await page.route("**/createShareImage", async (route) => {
      const request = route.request();
      if (request.method() === "OPTIONS") {
        await route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-headers": "*",
            "access-control-allow-methods": "POST, OPTIONS",
          },
        });
        return;
      }
      calls.push(request);
      if (calls.length === 1) {
        await route.abort("connectionreset");
        return;
      }
      const result = {
        image,
        mediaType: "image/jpeg",
        caption: null,
        style: "explainer",
        remaining: 1,
        limit: 2,
      };
      await route.fulfill({
        contentType: "text/event-stream",
        headers: { "access-control-allow-origin": "*" },
        body: `data: ${JSON.stringify({ result })}\n\n`,
      });
    });
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "Yes, draw it" })
      .click();
    await expect.poll(() => calls.length).toBe(1);

    // The tab reloads: the story comes back from the tab's storage, the
    // messages the upload held in memory don't. The chat is saved on this
    // device, so the picture is still drawn from it, anonymized, and not
    // from the roles alone.
    await page.reload();
    await expect(page.locator(".cover-names")).toHaveText("John & Jane");
    await expect.poll(() => calls.length).toBe(2);
    const sent = calls[1].postDataJSON().data;
    expect(sent.card).toBeUndefined();
    expect(sent.chat.people).toEqual(["Person A", "Person B"]);
    expect(sent.chat.year).toBe(2021);
    expect(sent.chat.transcript).toMatch(/Person A: /);
    expect(JSON.stringify(sent)).not.toMatch(/John|Jane/);
  });

  test("once drawn, a reload shows the same picture again instead of drawing another", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    const image = await illustration(page);
    const calls = await stubStreamingCallable(page, "createShareImage", {
      image,
      mediaType: "image/jpeg",
      caption: "Two people, one shared calendar, zero agreement.",
      style: "explainer",
      remaining: 1,
      limit: 2,
    });
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "Yes, draw it" })
      .click();
    await expect.poll(() => calls.length).toBe(1);
    await stepTo(page, page.getByTestId("share-image"));
    await expect(page.getByTestId("picture-drawing")).toHaveCount(0);
    const drawn = await page.getByTestId("share-card").getAttribute("src");
    // Kept with the saved chat (IndexedDB) right after it is ready
    await page.waitForTimeout(500);

    await page.reload();
    await expect(page.locator(".cover-names")).toHaveText("John & Jane");
    await stepTo(page, page.getByTestId("share-image"));
    await expect(page.getByTestId("picture-drawing")).toHaveCount(0);
    await expect(page.getByTestId("picture-failed")).toHaveCount(0);
    // Not drawn, and not paid for, a second time
    expect(calls).toHaveLength(1);
    expect(drawn).toBeTruthy();
    const events = await gaEvents(page);
    expect(
      events
        .filter((e) => e.name === "wrapped_picture")
        .map((e) => e.params.outcome),
    ).toContain("kept");
  });

  test("leaves the story's link out when unticked, and uploads nothing", async ({
    page,
  }) => {
    const docs = await fakeShareSheet(page);
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "No thanks" })
      .click();

    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    const withLink = page.getByTestId("share-with-link");
    await expect(withLink).toBeChecked();
    await expect(
      page.getByText("Anyone who sees the post can open the story"),
    ).toBeVisible();
    await withLink.uncheck();
    await expect(
      page.getByText("Anyone who sees the post can open the story"),
    ).toHaveCount(0);

    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    // The card's own line and the site, as before: no story link
    expect(shared.text).not.toMatch(STORY_LINK);
    expect(shared.text).toContain(
      "/wrapped/?utm_source=wrapped_share&utm_medium=card&utm_content=plain",
    );
    expect(docs.size).toBe(0);
    const events = await gaEvents(page);
    expect(
      events.find((e) => e.name === "wrapped_card_shared").params.link,
    ).toBe(false);
  });

  test("on an iPhone, shares the picture alone and copies the story's link in the same tap @ios", async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== "webkit", "about iOS Safari");
    const docs = await fakeShareSheet(page);
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "No thanks" })
      .click();

    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    // Said before the tap
    await expect(
      page.getByText("On an iPhone the link is copied when you share"),
    ).toBeVisible();
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    // WhatsApp on an iPhone keeps only one of picture and text: the picture
    expect(shared.files).toHaveLength(1);
    expect(shared.text).toBeNull();
    const copied = await page.evaluate(() => window.__copied);
    expect(copied).toHaveLength(1);
    expect(copied[0]).toMatch(STORY_LINK);
    await expect(
      page.getByText("Link copied: paste it under the picture."),
    ).toBeVisible();
    await expect.poll(() => docs.size).toBeGreaterThan(0);
  });

  test("on no, nothing is drawn or sent, and the plain card's link says so", async ({
    page,
  }) => {
    await fakeShareSheet(page);
    const calls = await stubStreamingCallable(page, "createShareImage", {});

    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "No thanks" })
      .click();

    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    expect(shared.text).toContain("utm_medium=card&utm_content=plain");
    expect(calls).toHaveLength(0);

    const events = await gaEvents(page);
    expect(events.find((e) => e.name === "ai_consent").params.granted).toBe(
      false,
    );
    expect(
      events.find((e) => e.name === "wrapped_card_shared").params.picture,
    ).toBe(false);

    // Not asked again
    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(calls).toHaveLength(0);
  });

  test("shows the picture forming at the end, and lets the reader share without it", async ({
    page,
  }) => {
    await fakeShareSheet(page);
    await withoutWrappedAi(page);
    await page.goto("/wrapped/");
    const image = await illustration(page);
    // Held until the test lets it go: the reader is at the finale first
    let release;
    const held = new Promise((resolve) => (release = resolve));
    await page.route("**/createShareImage", async (route) => {
      if (route.request().method() === "OPTIONS") {
        await route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-headers": "*",
            "access-control-allow-methods": "POST, OPTIONS",
          },
        });
        return;
      }
      await held;
      const result = {
        image,
        mediaType: "image/jpeg",
        caption: null,
        style: "explainer",
        remaining: 1,
        limit: 2,
      };
      await route.fulfill({
        contentType: "text/event-stream",
        headers: { "access-control-allow-origin": "*" },
        body: `data: ${JSON.stringify({ result })}\n\n`,
      });
    });

    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "Yes, draw it" })
      .click();
    const share = page.getByTestId("share-image");
    await stepTo(page, share);

    // Still drawing: where the card will be, a progress bar, and a wait
    const drawing = page.getByTestId("picture-drawing");
    await expect(drawing).toBeVisible();
    await expect(drawing).toHaveAttribute("role", "progressbar");
    await expect(share).toBeDisabled();
    await expect(share).toHaveText("Waiting for your picture…");
    await expect(page.getByTestId("share-without-picture")).toBeVisible();

    release();
    await expect(drawing).toHaveCount(0);
    await expect(page.getByTestId("share-card")).toBeVisible();
    await expect(share).toBeEnabled();
    await expect(page.getByTestId("share-without-picture")).toHaveCount(0);
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    expect(shared.text).toContain("utm_content=picture");
  });

  test("says so when the picture couldn't be drawn, and shares the classic card", async ({
    page,
  }) => {
    await fakeShareSheet(page);
    await stubCallableFailure(page, "createShareImage", "image_failed");
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "Yes, draw it" })
      .click();
    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    await expect(page.getByTestId("picture-failed")).toContainText(
      "couldn't be drawn this time",
    );
    await expect(share).toBeEnabled();
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    expect(shared.text).toContain("utm_content=plain");
    const failed = (await gaEvents(page)).find(
      (e) => e.name === "wrapped_picture",
    );
    expect(failed.params).toMatchObject({ outcome: "failed", from: "chat" });
  });

  test("never asks on the sample chat", async ({ page }) => {
    const calls = await stubStreamingCallable(page, "createShareImage", {});
    await page.goto("/wrapped/");
    await page.getByTestId("upload-sample").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toHaveText("Emma & Leo");
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(calls).toHaveLength(0);
  });
});
