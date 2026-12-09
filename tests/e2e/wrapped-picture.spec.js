/**
 * Wrapped's illustrated share picture (utils/wrapped/picture.ts): asked once
 * on the reader's own story, drawn while they watch from the roles alone,
 * shared at the end with a link tagged as the picture's. The image model
 * never runs here: createShareImage is answered by the test.
 */
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  stubStreamingCallable,
  test,
} = require("./fixtures");

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 30) => {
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

/** The share sheet, answered by the test: what was shared. */
const fakeShareSheet = (page) =>
  page.addInitScript(() => {
    window.__shared = [];
    navigator.canShare = () => true;
    navigator.share = async (data) => {
      window.__shared.push({
        text: data.text ?? null,
        files: (data.files ?? []).map((f) => f.name),
      });
    };
  });

const openOwnStory = async (page) => {
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
};

test.describe("Wrapped's illustrated share picture", () => {
  test("asks once, draws it from the roles alone, and shares it with a tagged link", async ({
    page,
  }) => {
    await fakeShareSheet(page);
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
    await expect(ask).toContainText("never names or messages");
    // Nothing goes out before the answer
    expect(calls).toHaveLength(0);
    await ask.getByRole("button", { name: "Yes, draw it" }).click();

    // Drawn straight away, from roles and counts: no name, no message, and
    // free, so no login
    await expect.poll(() => calls.length).toBe(1);
    const sent = calls[0].postDataJSON().data;
    expect(sent.source).toBe("wrapped");
    expect(sent.email).toBeUndefined();
    expect(sent.subscriptionId).toBeUndefined();
    expect(JSON.stringify(sent)).not.toMatch(/John|Jane/);
    expect(sent.card.people.map((p) => p.alias)).toEqual([
      "Person A",
      "Person B",
    ]);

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
    expect(shared.text).toContain(
      "/wrapped/?utm_source=wrapped_share&utm_medium=card&utm_content=picture",
    );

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
      consent_version: "wrapped-picture-1",
    });

    // Asked once: the next story starts drawing without asking again
    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    await expect.poll(() => calls.length).toBe(2);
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

  test("never asks on the sample chat", async ({ page }) => {
    const calls = await stubStreamingCallable(page, "createShareImage", {});
    await page.goto("/wrapped/");
    await page.getByTestId("wrapped-sample").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toHaveText("Emma & Leo");
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(calls).toHaveLength(0);
  });
});
