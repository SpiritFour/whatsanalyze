/**
 * Wrapped's picture test (utils/wrapped/pictureTest.js): half of the readers
 * of their own story get the picture question, half don't and share the
 * plain card. Every shared link carries the sharer's group and what went out
 * (`ref=wp_<group>_<what>`), and a visitor who comes in on one keeps it, so
 * "Make yours" and a new upload count for that share. The sample and a saved
 * chat opened again are no new Wrapped.
 */
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  stubShareStore,
  stubStreamingCallable,
  test,
} = require("./fixtures");

const stepTo = async (page, target, max = 30) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

const openOwnStory = async (page, from = "/wrapped/") => {
  await page.goto(from);
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
};

/** The parameters of each `name` event this page has sent. */
const eventParams = async (page, name) =>
  (await gaEvents(page)).filter((e) => e.name === name).map((e) => e.params);

/** The view of the reader's own story (not a shared one). */
const ownView = async (page) =>
  (await eventParams(page, "wrapped_results_viewed")).find(
    (params) => params.origin === "own_upload",
  );

/** Puts this device in a group of the picture test, for every page. */
const inGroup = (page, arm) =>
  page.addInitScript((arm) => {
    localStorage.setItem(
      "whatsanalyze_wrapped_test",
      JSON.stringify({ test: "wrapped_picture_1", arm }),
    );
  }, arm);

const fakeShareSheet = (page) =>
  page.addInitScript(() => {
    window.__shared = [];
    navigator.canShare = () => true;
    navigator.share = async (data) => {
      window.__shared.push({ text: data.text ?? null });
    };
  });

const userProperties = (page) =>
  page.evaluate(() =>
    (window.dataLayer || [])
      .map((call) => Array.from(call))
      .filter(
        ([command, kind]) => command === "set" && kind === "user_properties",
      )
      .map(([, , props]) => props),
  );

test.describe("Wrapped's picture test", () => {
  test("the control group isn't asked, nothing is drawn, and the plain card's link names the group", async ({
    page,
  }) => {
    await inGroup(page, "control");
    await fakeShareSheet(page);
    await stubShareStore(page.context());
    const calls = await stubStreamingCallable(page, "createShareImage", {});

    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);

    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    await expect(page.getByTestId("picture-drawing")).toHaveCount(0);
    await expect(page.getByTestId("picture-failed")).toHaveCount(0);
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [shared] = await page.evaluate(() => window.__shared);
    expect(shared.text).toMatch(
      /\/wrapped\/results\/?\?utm_source=wrapped_share&utm_medium=card&utm_content=plain&ref=wp_control_plain#s=/,
    );
    expect(calls).toHaveLength(0);

    const events = await gaEvents(page);
    expect(events.map((e) => e.name)).not.toContain("ai_consent");
    expect(events.map((e) => e.name)).not.toContain("wrapped_picture");
    expect(
      events.find((e) => e.name === "wrapped_results_viewed").params,
    ).toMatchObject({ origin: "own_upload", picture_arm: "control" });
    expect(
      events.find((e) => e.name === "wrapped_card_shared").params,
    ).toMatchObject({ picture: false, link: true, picture_arm: "control" });
    const tags = {
      experiment_id: "wrapped_picture_1",
      experiment_variant: "control",
    };
    expect(await eventParams(page, "experiment_exposure")).toEqual([
      expect.objectContaining(tags),
    ]);
    expect(await eventParams(page, "experiment_conversion")).toEqual([
      expect.objectContaining({ ...tags, experiment_goal: "share" }),
    ]);
    expect(await userProperties(page)).toContainEqual({
      wrapped_picture_test: "control",
    });
  });

  test("a new reader is drawn into a group once, and it is told to GA4 once", async ({
    page,
  }) => {
    // A device that has never been in the test, and a draw that lands in
    // the control group
    await page.addInitScript(() => {
      if (!sessionStorage.getItem("drawn")) {
        localStorage.removeItem("whatsanalyze_wrapped_test");
        sessionStorage.setItem("drawn", "1");
      }
      Math.random = () => 0.1;
    });
    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(
      (await gaEvents(page)).find((e) => e.name === "wrapped_test_assigned")
        .params,
    ).toMatchObject({ test: "wrapped_picture_1", arm: "control" });

    // The next story: the same group, not drawn again
    await openOwnStory(page);
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(
      (await gaEvents(page)).filter((e) => e.name === "wrapped_test_assigned"),
    ).toHaveLength(0);
    expect(
      (await gaEvents(page)).find((e) => e.name === "wrapped_results_viewed")
        .params.picture_arm,
    ).toBe("control");
  });

  test("whoever answered the question before the test keeps the picture", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      if (!sessionStorage.getItem("set")) {
        localStorage.removeItem("whatsanalyze_wrapped_test");
        localStorage.setItem(
          "whatsanalyze_wrapped_picture",
          JSON.stringify({ granted: false, version: "wrapped-picture-2" }),
        );
        sessionStorage.setItem("set", "1");
      }
      Math.random = () => 0.1;
    });
    await openOwnStory(page);
    expect(
      (await gaEvents(page)).find((e) => e.name === "wrapped_test_assigned")
        .params.arm,
    ).toBe("before");
    expect(await eventParams(page, "experiment_exposure")).toEqual([]);
  });

  test("a visitor on a shared link carries its tag to Make yours and to their own upload", async ({
    page,
    otherPerson,
  }) => {
    const docs = await stubShareStore(page.context());
    await stubShareStore(otherPerson.context(), docs);
    await page
      .context()
      .route("https://wa.me/**", (route) =>
        route.fulfill({ contentType: "text/html", body: "WhatsApp" }),
      );

    // The sharer, in the picture group, sends the story on WhatsApp
    await openOwnStory(page);
    await page
      .getByTestId("picture-consent")
      .getByRole("button", { name: "No thanks" })
      .click();
    const whatsapp = page.getByTestId("whatsapp-link");
    await stepTo(page, whatsapp);
    const message = new URL(
      await whatsapp.getAttribute("href"),
    ).searchParams.get("text");
    const storyUrl = message.match(/https?:\/\/\S+/)[0];
    expect(storyUrl).toContain("&ref=wp_ai_link#");
    const popup = page.waitForEvent("popup");
    await whatsapp.click();
    await popup;
    await expect.poll(() => docs.size).toBe(1);
    expect(
      (await gaEvents(page)).find((e) => e.name === "story_shared").params,
    ).toMatchObject({ method: "whatsapp", picture_arm: "ai" });

    expect(await eventParams(page, "experiment_conversion")).toEqual([
      expect.objectContaining({
        experiment_variant: "ai",
        experiment_goal: "share",
      }),
    ]);

    // Someone opens it on their own device: a visit for that share
    await inGroup(otherPerson, "control");
    await otherPerson.goto(storyUrl.replace(/^https?:\/\/[^/]+/, ""));
    await expect(otherPerson.locator(".cover-names")).toHaveText("John & Jane");
    expect(await eventParams(otherPerson, "experiment_exposure")).toEqual([]);
    // Somebody else's story: never asked about a picture
    await expect(otherPerson.getByTestId("picture-consent")).toHaveCount(0);
    expect(
      (await gaEvents(otherPerson)).find(
        (e) => e.name === "wrapped_results_viewed",
      ).params,
    ).toMatchObject({ origin: "shared_link", share_ref: "wp_ai_link" });

    // "Make yours", counted for that share
    const makeYours = otherPerson.getByTestId("make-yours");
    await stepTo(otherPerson, makeYours);
    await makeYours.click();
    await expect(otherPerson).toHaveURL(/\/wrapped\/$/);
    expect(
      (await gaEvents(otherPerson)).find((e) => e.name === "wrapped_make_yours")
        .params,
    ).toMatchObject({ from: "shared", share_ref: "wp_ai_link" });

    // Their own upload: a new Wrapped, counted for that share, and their
    // story in their own group
    await otherPerson.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    await otherPerson.waitForURL(/wrapped\/results/);
    await expect(otherPerson.locator(".cover-names")).toHaveText("John & Jane");
    expect(await eventParams(otherPerson, "wrapped_uploaded")).toEqual([
      expect.objectContaining({ share_ref: "wp_ai_link" }),
    ]);
    await expect.poll(() => ownView(otherPerson)).toBeTruthy();
    const view = await ownView(otherPerson);
    expect(view).toMatchObject({ picture_arm: "control" });
    expect(view).not.toHaveProperty("share_ref");
    expect(await eventParams(otherPerson, "experiment_exposure")).toEqual([
      expect.objectContaining({ experiment_variant: "control" }),
    ]);
  });

  test("from a tagged link, the sample and a saved chat opened again are no new Wrapped; an upload is", async ({
    page,
  }) => {
    // A shared card's own link lands on the upload page
    await page.goto(
      "/wrapped/?utm_source=wrapped_share&utm_medium=card&utm_content=picture&ref=wp_ai_picture",
    );

    // The sample: nobody's story
    await page.getByTestId("upload-sample").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toHaveText("Emma & Leo");
    await expect.poll(() => ownView(page)).toBeTruthy();
    expect(await ownView(page)).not.toHaveProperty("share_ref");
    expect(await eventParams(page, "wrapped_uploaded")).toEqual([]);

    expect(await eventParams(page, "experiment_exposure")).toEqual([]);

    // An upload later in the visit: counted, with the link's tag
    await page.goto("/wrapped/");
    await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toHaveText("John & Jane");
    expect(await eventParams(page, "wrapped_uploaded")).toEqual([
      expect.objectContaining({ share_ref: "wp_ai_picture" }),
    ]);
    await expect.poll(() => ownView(page)).toBeTruthy();
    expect(await ownView(page)).not.toHaveProperty("share_ref");
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    // The same chat opened again from this device: not counted again
    await page.goto("/wrapped/");
    await page
      .locator(".library-chats")
      .getByRole("button", { name: "Open" })
      .click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".cover-names")).toHaveText("John & Jane");
    await expect.poll(() => ownView(page)).toBeTruthy();
    expect(await ownView(page)).not.toHaveProperty("share_ref");
    expect(await eventParams(page, "wrapped_uploaded")).toEqual([]);
  });

  test("a team member can pick a group with the page's query", async ({
    page,
  }) => {
    await openOwnStory(page, "/wrapped/?picture_test=control");
    await expect(page.getByTestId("picture-consent")).toHaveCount(0);
    expect(
      (await gaEvents(page)).find((e) => e.name === "wrapped_results_viewed")
        .params.picture_arm,
    ).toBe("qa_control");
    expect(await eventParams(page, "experiment_exposure")).toEqual([]);
  });
});
