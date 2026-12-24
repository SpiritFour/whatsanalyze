/**
 * Someone who opens a shared Wrapped: the friend's story ends on one action,
 * "Make your own Wrapped", which opens the upload over the story at the
 * export steps for their phone's system (a computer is told to use the
 * phone). Their own Wrapped counts for the share that brought them
 * (wrapped-picture-test.spec.js). The sender's side: on an iPhone the card
 * goes alone, so its link is offered in one tap more. And story links get a
 * preview of their own in the link's language.
 *
 * The example chat is John Doe and Jane Doe, made up.
 */
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  stubShareStore,
  test,
  withoutWrappedAi,
} = require("./fixtures");

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 30) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

/** The reader's own story, the picture question answered no. */
const openOwnStory = async (page, { oneScreen = false } = {}) => {
  // The earlier last slide has the WhatsApp button these tests send with
  if (!oneScreen) await withoutWrappedAi(page);
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
  await page
    .getByTestId("picture-consent")
    .getByRole("button", { name: "No thanks" })
    .click();
};

/**
 * The sender's story, sent on WhatsApp and uploaded to the stand-in for
 * Firestore. Returns the story link's path, query and fragment.
 */
const shareStory = async (sender, docs) => {
  await sender
    .context()
    .route("https://wa.me/**", (route) =>
      route.fulfill({ contentType: "text/html", body: "WhatsApp" }),
    );
  await openOwnStory(sender);
  const whatsapp = sender.getByTestId("whatsapp-link");
  await stepTo(sender, whatsapp);
  const message = new URL(await whatsapp.getAttribute("href")).searchParams.get(
    "text",
  );
  const storyUrl = message.match(/https?:\/\/\S+/)[0];
  const popup = sender.waitForEvent("popup");
  await whatsapp.click();
  await (await popup).close();
  await expect.poll(() => docs.size).toBe(1);
  return storyUrl.replace(/^https?:\/\/[^/]+/, "");
};

/** The shared story, opened by the person it was sent to, at its finale. */
const openSharedFinale = async (recipient, path) => {
  await recipient.goto(path);
  await expect(recipient.locator(".cover-names")).toHaveText("John & Jane");
  const makeYours = recipient.getByTestId("make-yours");
  await stepTo(recipient, makeYours);
  return makeYours;
};

/** Sender on `page`, recipient on `otherPerson`, sharing one Firestore. */
const sharedBetween = async (sender, recipient) => {
  const docs = await stubShareStore(sender.context());
  await stubShareStore(recipient.context(), docs);
  return shareStory(sender, docs);
};

/** The parameters of each `name` event this page has sent. */
const eventParams = async (page, name) =>
  (await gaEvents(page)).filter((e) => e.name === name).map((e) => e.params);

test.describe("someone who opens a shared Wrapped", () => {
  test("ends the story on one action: Make your own Wrapped", async ({
    page,
    otherPerson,
  }) => {
    const path = await sharedBetween(page, otherPerson);
    await openSharedFinale(otherPerson, path);

    await expect(otherPerson.getByTestId("your-turn")).toBeVisible();
    await expect(otherPerson.getByTestId("share-card")).toBeVisible();
    // The one button on the slide
    await expect(otherPerson.locator(".story-btn:visible")).toHaveCount(1);
    // Nothing to forward, save or ask the AI about: it isn't their chat
    for (const id of [
      "share-image",
      "save-image",
      "whatsapp-link",
      "copy-link",
      "share-with-link",
      "ai-year",
    ]) {
      await expect(otherPerson.getByTestId(id)).toHaveCount(0);
    }
    await expect(otherPerson.getByText("Hide names on the image")).toHaveCount(
      0,
    );
    await expect(otherPerson.getByText("Ask AI about this chat")).toHaveCount(
      0,
    );
    // A computer can't export a WhatsApp chat: the phone that has it can
    await expect(otherPerson.getByTestId("phone-only")).toHaveText(
      "WhatsApp exports chats only on the phone. Open this link on the phone that has the chat.",
    );
  });

  test("opens the export steps over the story, counted for the share, and closes back to it", async ({
    page,
    otherPerson,
  }) => {
    const path = await sharedBetween(page, otherPerson);
    const makeYours = await openSharedFinale(otherPerson, path);
    await makeYours.click();

    const flow = otherPerson.getByTestId("upload-flow");
    await expect(flow).toBeVisible();
    // Straight at WhatsApp's export steps, with no sample to detour to
    await expect(flow.getByTestId("export-help")).toBeVisible();
    await expect(flow).toContainText("WhatsApp");
    await expect(
      otherPerson.getByTestId("upload-flow-steps-sample"),
    ).toHaveCount(0);
    // Still on the story's own link
    await expect(otherPerson).toHaveURL(/\/wrapped\/results\/?\?.*#s=/);

    expect(await eventParams(otherPerson, "wrapped_make_yours")).toEqual([
      expect.objectContaining({ from: "shared", share_ref: "wp2_ai_link" }),
    ]);
    expect(
      (await eventParams(otherPerson, "upload_flow")).find(
        (p) => p.action === "open",
      ),
    ).toMatchObject({
      messenger: "whatsapp",
      surface: "wrapped",
      step: 2,
      trigger: "make_yours",
    });
    expect(
      (await eventParams(otherPerson, "export_help")).find(
        (p) => p.action === "open",
      ),
    ).toMatchObject({ trigger: "make_yours", origin: "wrapped" });

    // Closed, the story's end is where it was
    await otherPerson.getByTestId("upload-flow-close").click();
    await expect(flow).toHaveCount(0);
    await expect(makeYours).toBeVisible();
  });

  test("says in the flow when a file doesn't open, and the story is back once it closes", async ({
    page,
    otherPerson,
  }) => {
    const path = await sharedBetween(page, otherPerson);
    const makeYours = await openSharedFinale(otherPerson, path);
    await makeYours.click();
    await expect(otherPerson.getByTestId("upload-flow")).toBeVisible();

    await otherPerson.locator("#dropzone-file").setInputFiles({
      name: "WhatsApp Chat with Jane.zip",
      mimeType: "application/zip",
      buffer: Buffer.from("not a zip"),
    });
    await expect(otherPerson.getByTestId("upload-flow-error")).toBeVisible();
    // Back at the export steps, to try again
    await expect(otherPerson.getByTestId("export-help")).toBeVisible();

    await otherPerson.getByTestId("upload-flow-close").click();
    await expect(otherPerson.locator(".cover-names")).toHaveText("John & Jane");
    await expect(otherPerson).toHaveURL(/#s=/);
  });

  test("on a phone, opens at the export steps for the phone's own system @mobile @ios @phone-only", async ({
    page,
    otherPerson,
  }) => {
    const path = await sharedBetween(otherPerson, page);
    const makeYours = await openSharedFinale(page, path);
    await expect(page.getByTestId("phone-only")).toHaveCount(0);
    await makeYours.click();

    const ios = /iPhone/.test(await page.evaluate(() => navigator.userAgent));
    await expect(page.locator(".export-explainer__tab.is-active")).toHaveText(
      ios ? "iOS (Apple)" : "Android",
    );
  });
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

/** The story's link as it goes with the plain card (the suite's group: ai). */
const CARD_LINK =
  /\/wrapped\/results\/?\?utm_source=wrapped_share&utm_medium=card&utm_content=plain&ref=wp2_ai_plain#\S+/;

test.describe("the sender's card and its link", () => {
  for (const [slide, oneScreen] of [
    ["the last slide", true],
    ["the earlier last slide", false],
  ]) {
    test(`on an iPhone, ${slide} offers the story's link in one tap after the card, which went alone @ios`, async ({
      page,
      browserName,
    }) => {
      test.skip(browserName !== "webkit", "about iOS Safari");
      const docs = await fakeShareSheet(page);
      await openOwnStory(page, { oneScreen });
      const share = page.getByTestId("share-image");
      await stepTo(page, share);
      await share.click();

      const next = page.getByTestId("send-link-after-card");
      await expect(next).toHaveText("Now send the link");
      await next.click();
      await expect
        .poll(() => page.evaluate(() => window.__shared.length))
        .toBe(2);
      const [card, link] = await page.evaluate(() => window.__shared);
      expect(card.files).toHaveLength(1);
      expect(card.text).toBeNull();
      // The link alone, with its line: the same link the card's tap copied
      expect(link.files).toEqual([]);
      expect(link.text).toContain("I wrapped our chat 👀");
      const [copied] = await page.evaluate(() => window.__copied);
      expect(copied).toMatch(CARD_LINK);
      expect(link.text).toContain(copied);
      await expect(next).toHaveCount(0);
      await expect.poll(() => docs.size).toBeGreaterThan(0);

      // Counted as the card's link, so its visits count for that share
      const cardShared = (await eventParams(page, "wrapped_card_shared"))[0];
      expect(await eventParams(page, "story_shared")).toEqual([
        expect.objectContaining({
          method: "after_card",
          picture_arm: "ai",
          share_id: cardShared.share_id,
        }),
      ]);
      expect(cardShared.share_id).toBeTruthy();
    });
  }

  test("elsewhere the card's caption carries its link: nothing more to send", async ({
    page,
  }) => {
    await fakeShareSheet(page);
    await openOwnStory(page);
    const share = page.getByTestId("share-image");
    await stepTo(page, share);
    await share.click();
    await expect
      .poll(() => page.evaluate(() => window.__shared.length))
      .toBe(1);
    const [card] = await page.evaluate(() => window.__shared);
    expect(card.text).toMatch(CARD_LINK);
    await expect(page.getByTestId("send-link-after-card")).toHaveCount(0);
  });

  test("Analyze another chat after the reader's own story counts as their own", async ({
    page,
  }) => {
    await openOwnStory(page);
    const again = page.getByRole("button", { name: "Analyze another chat" });
    await stepTo(page, again);
    await again.click();
    await expect(page).toHaveURL(/\/wrapped\/$/);
    expect(await eventParams(page, "wrapped_make_yours")).toEqual([
      expect.objectContaining({ from: "own" }),
    ]);
  });
});

test.describe("a story link's preview", () => {
  const decode = (text) =>
    text
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&");

  test("is Wrapped's own, in the link's language", async ({ request }) => {
    for (const [locale, prefix] of [
      ["en", ""],
      ["es", "/es"],
      ["pt", "/pt"],
      ["de", "/de"],
    ]) {
      const html = await (
        await request.get(`${prefix}/wrapped/results/`)
      ).text();
      const seo = require(
        `../../i18n/locales/wrapped/${locale}.json`,
      ).wrappedSeo;
      const meta = (property) => {
        const found = html.match(
          new RegExp(`<meta property="${property}" content="([^"]*)"`),
        );
        return found ? decode(found[1]) : null;
      };
      expect(meta("og:title")).toBe(seo.shareTitle);
      expect(meta("og:description")).toBe(seo.shareDescription);
      expect(meta("og:image")).toMatch(/\/wrapped-share-preview\.jpg\?v=1$/);
      expect(meta("og:image:alt")).toBe(seo.shareImageAlt);
    }
    const image = await request.get("/wrapped-share-preview.jpg");
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/jpeg");
  });
});
