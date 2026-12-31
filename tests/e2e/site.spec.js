/**
 * The pages around the payment flows. Not deep tests — they are here so a
 * change somewhere else cannot quietly take a page down without anyone
 * noticing, and every one of them also fails on an uncaught runtime error.
 */
const {
  activeSubscription,
  analyzeChat,
  EXAMPLE_CHAT,
  expect,
  expectAnalysis,
  expectAsked,
  expectSending,
  gaEvents,
  newYearSeason,
  stubCallable,
  stubCallableFailure,
  stubStripeCheckout,
  test,
  tickConsent,
  withoutWrappedAi,
  zipExport,
} = require("./fixtures");
const { WRAPPED_PAYWALL_ENABLED } = require("../../config/wrapped.js");

test.describe("the analyzer", () => {
  test("renders the landing page", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/WhatsAnalyze/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Analyze your WhatsApp Chat",
      }),
    ).toBeVisible();
    await expect(page.locator("#uploadmytextfile")).toBeAttached();
  });

  test("analyzes the sample chat from the landing page and opens its AI demo", async ({
    page,
  }) => {
    await page.route("**/sample/chat.txt", (route) => route.abort(), {
      times: 1,
    });
    await page.goto("/");
    const card = page.locator("#dropzone-slot .file-handler");
    const sample = card.getByRole("button", {
      name: "See a sample chat",
    });
    await expect(
      card.getByRole("button", { name: "Analyze your chat now" }),
    ).toBeVisible();
    const fileChoosers = [];
    page.on("filechooser", (chooser) => fileChoosers.push(chooser));
    await sample.click();
    await expect(page.getByRole("alert")).toContainText(
      "Couldn't load the sample chat",
    );

    await sample.click();
    await expectAnalysis(page);
    await expect(
      page.locator("#results").getByText("Sample chat analysis"),
    ).toBeVisible();
    expect(fileChoosers).toHaveLength(0);
    await expect(
      page.getByRole("button", { name: "Saved on this device" }),
    ).toHaveCount(0);

    await page.getByRole("button", { name: "Try with your chat" }).click();
    await expect(sample).toBeVisible();
    await sample.click();
    await expectAnalysis(page);

    await page.reload();
    await expect(
      page.locator("#results").getByText("Sample chat analysis"),
    ).toBeVisible();
    await page.locator("#ask-ai").getByRole("link").first().click();
    await expect(page).toHaveURL(/\/\?ai=into/);
    await expect(
      page.getByTestId("ai-flow").locator("#ai-choose"),
    ).toBeVisible();
  });

  // #583: the upload button has to be on the first screen, laptops included,
  // and the hero fills that screen, so the next section's heading is not the
  // first thing read.
  for (const [width, height] of [
    [375, 667],
    [360, 740],
    [390, 844],
    [768, 1024],
    [1280, 720],
    [1440, 900],
  ]) {
    test(`shows the upload button and only the hero at ${width}×${height}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const cta = page
        .locator("#dropzone-slot")
        .getByRole("button", { name: "Analyze your chat now" });
      await expect(cta).toBeInViewport({ ratio: 1 });
      const next = page.getByRole("heading", {
        name: "Is this a crush? Ask your chat.",
      });
      await expect(next).toBeAttached();
      await expect(next).not.toBeInViewport();
    });
  }

  // Each feature opens the same upload as "Analyze your chat now"; the chat
  // then goes to that feature: the PDF tool, the AI analyzer, these charts.
  test("takes the PDF card's chat through the upload to the PDF tool", async ({
    page,
  }) => {
    const flow = page.getByTestId("upload-flow");
    await page.goto("/");
    await page.getByTestId("home-feature-pdf").click();
    await expect(flow).toBeVisible();
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf\/?$/);
    // No second upload: the chat came along.
    await expect(
      page.locator(".chat-preview .cv-bubble").first(),
    ).toBeVisible();
  });

  test("keeps the charts card's chat on this page", async ({ page }) => {
    const flow = page.getByTestId("upload-flow");
    await page.goto("/");
    await page.getByTestId("home-feature-charts").click();
    await expect(flow).toBeVisible();
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await expectAnalysis(page);
    await expect(page).toHaveURL(new URL("/", page.url()).href);
  });

  test("forgets the feature when its upload is closed", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("home-feature-pdf").click();
    await page.getByTestId("upload-flow-close").click();
    await expect(page.getByTestId("upload-flow")).toBeHidden();
    await analyzeChat(page);
    await expect(page).toHaveURL(new URL("/", page.url()).href);
  });

  test("keeps the sample reset fixed while scrolling and returns to the upload card @mobile @ios", async ({
    page,
  }) => {
    await page.goto("/");
    const card = page.locator("#dropzone-slot");
    const trySample = card.getByRole("button", {
      name: "See a sample chat",
    });
    await trySample.click();
    await expectAnalysis(page);

    // The AI demo opens over the sample's results, and back closes it.
    await page.locator("#ask-ai").getByRole("link").first().click();
    await expect(page.getByTestId("ai-flow")).toBeVisible();
    await page.goBack();
    await expect(page.getByTestId("ai-flow")).toHaveCount(0);
    await expect(page).toHaveURL(new URL("/", page.url()).href);
    await expectAnalysis(page);

    const sampleBar = page.locator(".home-sample-bar");
    const tryOwnChat = sampleBar.getByRole("button", {
      name: "Try with your chat",
    });
    await expect(tryOwnChat).toBeVisible();
    await expect(sampleBar).toHaveCSS("position", "fixed");
    await expect(sampleBar).toHaveCSS(
      "background-color",
      page.viewportSize().width <= 767
        ? "rgba(0, 0, 0, 0)"
        : "rgb(255, 255, 255)",
    );

    const initialTop = (await tryOwnChat.boundingBox()).y;
    const initialScroll = await page.evaluate(() => window.scrollY);
    await page.evaluate(() => {
      window.dispatchEvent(new Event("wheel"));
      window.scrollBy(0, 650);
    });
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(initialScroll + 200);
    await expect
      .poll(async () => (await tryOwnChat.boundingBox()).y)
      .toBeCloseTo(initialTop, 0);

    await tryOwnChat.click();
    await expect(card).toBeFocused();
    await expect(
      card.getByRole("button", { name: "Analyze your chat now" }),
    ).toBeVisible();
    await expect(trySample).toBeVisible();
    await expect(page.locator("#results")).toHaveCount(0);

    await page.reload();
    await expect(trySample).toBeVisible();
    await expect(page.locator("#results")).toHaveCount(0);
    await analyzeChat(page);
    await expect(tryOwnChat).toHaveCount(0);
  });

  test("orders the messengers by how much they are used there", async ({
    browser,
  }) => {
    const order = async (path, locale) => {
      const context = await browser.newContext({ locale });
      const page = await context.newPage();
      await page.goto(path);
      const names = page.locator(".messenger-logos__name");
      await expect(names.first()).toHaveText("WhatsApp");
      return { context, second: names.nth(1) };
    };

    const japan = await order("/ja/", "ja-JP");
    await expect(japan.second).toHaveText("LINE");
    await japan.context.close();

    // Hong Kong reads Traditional Chinese, like Taiwan, but isn't on LINE.
    const hongKong = await order("/zh-hant/", "zh-HK");
    await expect(hongKong.second).toHaveText("Instagram");
    await hongKong.context.close();
  });

  test("shows every app as its logo alone", async ({ page }) => {
    await page.goto("/");
    const apps = page.getByRole("group", { name: "Works with" });
    await expect(apps.locator(".messenger-logos__name")).toHaveText([
      "WhatsApp",
      "Instagram",
      "Telegram",
      "Messenger",
      "LINE",
      "Signal",
      "KakaoTalk",
    ]);
    // The names are there for screen readers only: clipped to a pixel.
    for (const name of await apps.locator(".messenger-logos__name").all()) {
      expect((await name.boundingBox()).width).toBeLessThanOrEqual(1);
    }
    const signal = apps.getByRole("button", { name: "Signal", exact: true });
    await expect(signal.locator("svg")).toBeVisible();
    await expect(signal).toHaveAttribute("title", "Signal");
    await expect(apps.getByRole("button", { name: /more apps/ })).toHaveCount(
      0,
    );
    // The page's text is the hero title and the upload, no line under it.
    await expect(page.locator(".landing-hero__subtitle")).toHaveCount(0);

    await page.goto("/signal-chat-analyzer/");
    await expect(signal).toHaveAttribute("aria-pressed", "true");
  });

  test("shows upload directly only while the box is hovered", async ({
    page,
  }) => {
    await page.goto("/");
    const card = page.locator("#dropzone-slot");
    const direct = card.getByTestId("upload-direct");
    await expect(direct).toHaveCSS("opacity", "0");
    await card.getByTestId("upload-try-now").hover();
    await expect(direct).not.toHaveCSS("opacity", "0");
  });

  test("switches the whole landing page only when a messenger is selected @mobile @ios", async ({
    hasTouch,
    page,
  }) => {
    await page.clock.install();
    await page.goto("/");
    const title = page.getByRole("heading", { level: 1 });
    const apps = page.getByRole("group", { name: "Works with" });
    const whatsapp = apps.getByRole("button", {
      name: "WhatsApp",
      exact: true,
    });
    const instagram = apps.getByRole("button", {
      name: "Instagram",
      exact: true,
    });
    await expect(instagram.locator("svg")).toBeVisible();
    await expect(whatsapp).toHaveAttribute("aria-pressed", "true");
    await expect(title).toHaveText("Analyze your WhatsApp Chat");

    // The previous homepage switched the highlighted brand every 3.2 seconds.
    await page.clock.runFor(3500);
    await expect(whatsapp).toHaveAttribute("aria-pressed", "true");
    await expect(title).toHaveText("Analyze your WhatsApp Chat");

    for (const [app, id, instructions, color] of [
      ["Signal", "signal", /main\.jsonl for text/, "rgb(91, 141, 246)"],
      ["Telegram", "telegram", /Machine-readable JSON/, "rgb(83, 182, 230)"],
      [
        "Messenger",
        "facebook-messenger",
        /separate secure-storage download/,
        "rgb(77, 154, 255)",
      ],
      [
        "Instagram",
        "instagram",
        /Select your Instagram profile/,
        "rgb(247, 119, 165)",
      ],
      ["LINE", "line", /Export chat history/, "rgb(6, 199, 85)"],
      ["KakaoTalk", "kakaotalk", /Export Messages/, "rgb(254, 229, 0)"],
    ]) {
      const button = apps.getByRole("button", { name: app, exact: true });
      if (hasTouch) await button.tap();
      else await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect(apps.locator('[aria-pressed="true"]')).toHaveCount(1);
      await expect(title).toHaveText(`Analyze your ${app} Chat`);
      await expect(title.locator(".messenger-word__current")).toHaveCSS(
        "color",
        color,
      );
      await expect(page.locator("#dropzone-slot")).toContainText(
        `See your ${app} chat stats`,
      );
      await expect(page.locator("#export-guide")).toContainText(instructions);
      await expect(
        page.getByRole("heading", { name: `Save your ${app} chat as a PDF` }),
      ).toBeAttached();
      await expect(
        page.getByRole("heading", { name: `FAQs about ${app} chats` }),
      ).toBeAttached();
      await expect(page.getByTestId("home-wrapped")).toContainText(
        `${app} Wrapped`,
      );
      await expect(page).toHaveURL(new RegExp(`/\\?messenger=${id}$`));
      await expect(
        page.getByRole("link", { name: /^Open the .+ analyzer$/ }),
      ).toHaveCount(0);
    }

    if (hasTouch) await whatsapp.tap();
    else await whatsapp.click();
    await expect(page).toHaveURL(new URL("/", page.url()).href);
    await expect(
      page
        .locator("#export-guide")
        .getByRole("tab", { name: "Android", exact: true }),
    ).toBeAttached();
    await expect(page.getByTestId("home-wrapped")).toContainText(
      "WhatsApp Wrapped",
    );
  });

  test("links the selected messenger to its export guide and Wrapped", async ({
    page,
  }) => {
    await page.goto("/");
    const guide = page.locator("#export-guide");
    await expect(
      guide.getByRole("link", { name: /Detailed WhatsApp export guide/ }),
    ).toHaveAttribute("href", /\/how-to-export-your-whatsapp-chat\/?$/);
    const apps = page.getByRole("group", { name: "Works with" });
    await apps.getByRole("button", { name: "Signal", exact: true }).click();
    await expect(
      guide.getByRole("link", { name: /Detailed Signal export guide/ }),
    ).toHaveAttribute("href", /\/how-to-export-your-signal-chat\/?$/);

    await page.getByTestId("home-wrapped").click();
    await expect(page).toHaveURL(/\/wrapped\/?\?messenger=signal$/);
    await expect(page).toHaveTitle(/^Signal Wrapped 20\d\d/);
    await expect(
      page.getByRole("heading", { level: 1, name: /^Signal Wrapped 20\d\d$/ }),
    ).toBeVisible();
    await expect(page.locator("#guide")).toContainText("main.jsonl");
    await expect(page.locator(".chat-upload__title").first()).toHaveText(
      "Get your Signal Wrapped",
    );
    await page.reload();
    await expect(
      page.getByRole("heading", { level: 1, name: /^Signal Wrapped 20\d\d$/ }),
    ).toBeVisible();
    await page.goto("/");
    await expect(
      page
        .getByRole("group", { name: "Works with" })
        .getByRole("button", { name: "WhatsApp", exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
  });

  test("updates the messenger URL without replacing the upload form", async ({
    page,
  }) => {
    await page.goto("/signal-chat-analyzer/?ref=example");
    const badge = (name) =>
      page.getByRole("group", { name: "Works with" }).getByRole("button", {
        name,
        exact: true,
      });
    await expect(badge("Signal")).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#detailed-guide")).toContainText("main.jsonl");
    const input = page.locator("#uploadmytextfile");
    await input.evaluate((element) =>
      element.setAttribute("data-same-input", ""),
    );

    await badge("Telegram").click();
    await expect(page).toHaveURL(
      /\/signal-chat-analyzer\/\?ref=example&messenger=telegram$/,
    );
    await expect(badge("Telegram")).toHaveAttribute("aria-pressed", "true");
    await expect(input).toHaveAttribute("data-same-input", "");
    await expect(page.locator("#dropzone-slot")).toContainText(
      "See your Telegram chat stats",
    );

    await page.reload();
    await expect(badge("Telegram")).toHaveAttribute("aria-pressed", "true");
    await badge("Signal").click();
    await expect(page).toHaveURL(/\/signal-chat-analyzer\/\?ref=example$/);
    await page.locator(".site-header__brand").click();
    await expect(page).toHaveURL(new URL("/", page.url()).href);
    await expect(badge("WhatsApp")).toHaveAttribute("aria-pressed", "true");
  });

  test("analyzes a chat without sending its contents anywhere", async ({
    page,
  }) => {
    const requests = [];
    page.on("request", (request) => requests.push(request));

    await page.goto("/");
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      page.locator("#dropzone-slot").getByTestId("upload-direct").click(),
    ]);
    await chooser.setFiles(EXAMPLE_CHAT);
    await expect(
      page.getByText("Messages per Day", { exact: true }),
    ).toBeVisible();

    // The whole promise of the product: the chat is analyzed in the browser.
    const leaked = requests.filter((request) => {
      const body = request.postData() || "";
      return body.includes("Jane Doe") || body.includes("John Doe");
    });
    expect(leaked).toEqual([]);
  });

  test("keeps the full upload box available after loading a chat", async ({
    page,
  }) => {
    await page.goto("/");
    const card = page.locator("#dropzone-slot");
    const selectFile = card.getByTestId("upload-direct");
    await card.getByRole("button", { name: "See a sample chat" }).click();
    await expectAnalysis(page);
    await expect(selectFile).toBeVisible();

    await analyzeChat(page);
    await expect(
      page.locator("#results").getByText("Your Analysis", { exact: true }),
    ).toBeVisible();
    await expect(card).toContainText("See your WhatsApp chat stats");
    await expect(selectFile).toBeVisible();

    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      selectFile.click(),
    ]);
    await chooser.setFiles({
      name: "replacement-chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        "[1/2/21, 09:00:00] Riley: This is the replacement chat.\n[1/2/21, 09:01:00] Morgan: I can see it too.",
      ),
    });
    await expect(page.locator("#chat")).toContainText(
      "This is the replacement chat.",
    );
    await expect(selectFile).toBeVisible();
  });

  // A .zip is what WhatsApp produces whenever the export includes media, so
  // it is at least as common as the .txt every other test here uses — and it
  // goes down a different branch of the parser, which nothing covered.
  for (const shape of ["ios", "android"]) {
    test(`analyzes a ${shape}-shaped zip export`, async ({ page }) => {
      await page.goto("/");
      await page
        .locator("#uploadmytextfile")
        .setInputFiles(await zipExport(shape));
      await expectAnalysis(page);
      await expect(
        page.getByText("Messages per Day", { exact: true }),
      ).toBeVisible();
    });
  }

  // Stored (uncompressed) zip entries used to throw on inflate, and the PDF
  // has to read every attachment it shows.
  test("builds the free preview PDF for a zip export with a stored attachment", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(await zipExport());
    await expectAnalysis(page);

    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: /Download free preview PDF/i })
      .click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  });

  for (const page of ["court-evidence", "proof-of-relationship"]) {
    test(`builds the court evidence PDF on /tools/${page}`, async ({
      page: tab,
    }) => {
      await tab.goto(`/tools/${page}`);
      await tab
        .locator("#dropzone-slot input[type=file]")
        .setInputFiles(await zipExport());

      const downloadPromise = tab.waitForEvent("download");
      await tab
        .getByRole("button", { name: /Download free preview PDF/i })
        .click();
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(
        /^WhatsAnalyze Court Transcript.*\.pdf$/,
      );
    });
  }

  test("has the court video with captions in every language", async ({
    page,
  }) => {
    // prettier-ignore
    const locales = ["en", "de", "es", "fr", "he", "hi", "it", "ja", "ko", "pt", "zh-hant"];
    for (const locale of locales) {
      const path = locale === "en" ? "" : `/${locale}`;
      const html = await page.request.get(`${path}/tools/court-evidence/`);
      const file = `/video/court-evidence-${locale}`;
      const text = await html.text();
      expect(text).toContain(`src="${file}.mp4"`);
      // The poster is the first screen's largest picture on a desktop.
      expect(text).toMatch(
        new RegExp(`<link rel="preload"[^>]*href="${file}.webp"`),
      );
      for (const [end, type] of [
        ["mp4", "video/mp4"],
        ["webp", "image/webp"],
      ]) {
        const { "content-type": got } = (
          await page.request.head(`${file}.${end}`)
        ).headers();
        expect(got, `${file}.${end}`).toBe(type);
      }
    }
  });

  test("counts the court video once on screen, started and finished", async ({
    page,
  }) => {
    const steps = async () =>
      (await gaEvents(page))
        .filter(({ name }) => name === "tool_video")
        .map(({ params }) => params.step);
    // A phone, where the video starts below the first screen.
    await page.setViewportSize({ width: 390, height: 660 });
    await page.goto("/de/tools/court-evidence");
    await expect(page.locator("#dropzone-slot")).toBeVisible();
    const video = page.locator(".court-video video");
    await expect(video).toHaveAttribute("preload", "none");
    await expect(page.locator(".court-video figcaption")).toContainText(
      "KI-generiertes Video",
    );
    expect(await steps()).toEqual([]);

    await video.scrollIntoViewIfNeeded();
    await expect.poll(steps).toEqual(["view"]);
    await page.evaluate(() => window.scrollTo(0, 0));
    await video.scrollIntoViewIfNeeded();
    // Playing again after a pause is still one view.
    for (const event of ["play", "play", "ended"])
      await video.dispatchEvent(event);
    await expect.poll(steps).toEqual(["view", "play", "end"]);
  });

  // The PDF can only show what the export contains: say so before anyone pays.
  test("tells a court buyer which media the export is missing", async ({
    page,
  }) => {
    const JSZip = require("jszip");
    const zip = new JSZip();
    zip.file(
      "_chat.txt",
      "[01.02.24, 10:00:00] Alice: Hi\n" +
        "[01.02.24, 10:01:00] Bob: <attached: 00000001-PHOTO.jpg>\n" +
        "[01.02.24, 10:02:00] Bob: <attached: 00000002-PHOTO.jpg>\n",
    );
    zip.file("00000001-PHOTO.jpg", Buffer.from([0xff, 0xd8, 0xff, 0xe0]));
    await page.goto("/tools/court-evidence");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles({
      name: "WhatsApp Chat - Bob.zip",
      mimeType: "application/zip",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });

    await expect(page.getByText("1 of 2 media files included")).toBeVisible();
    await expect(
      page.getByText(/Missing from your export: 1 of/),
    ).toBeVisible();
  });

  // A reload, like every return from Stripe, used to bring the chat back
  // without its media, and the paid PDF then listed every photo as missing.
  test("keeps the media of a court upload across a reload", async ({
    page,
  }) => {
    await page.goto("/tools/court-evidence");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await zipExport());
    await expect(page.locator("#payButton")).toBeVisible();

    await page.reload();
    await expect(page.getByText(/messages • analyzed in/)).toBeVisible();
    await expect(page.locator("#payButton")).toBeVisible();
    await expect(page.getByText("Your media files are not loaded")).toHaveCount(
      0,
    );
  });

  // The three below cover the results-page QA round (#411). Nothing failed
  // these when they were filed, because nothing was watching those numbers.
  test("takes the visitor to the analysis it just built", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    // The results start some 700px below the hero. Leaving the visitor up
    // there made a successful upload look like it had only printed "Done!".
    await expect
      .poll(() => page.evaluate(() => Math.round(window.scrollY)))
      .toBeGreaterThan(300);
  });

  // #556: a long chat took seconds to lay out after "Done!", with nothing but
  // a white section on screen. A placeholder holds the space until then.
  test("holds the results' place until they are on screen", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    await expect(page.locator("#download-graphs")).toBeVisible();
    await expect(page.getByTestId("results-loading")).toHaveCount(0);
  });

  // #556: the summary image froze iOS Safari, then never arrived.
  test("creates the results image and downloads it", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    const download = page.waitForEvent("download");
    await page
      .locator('#download-graphs button[aria-haspopup="dialog"]')
      .first()
      .click();
    await expect(page.getByTestId("image-loading")).toBeVisible();

    expect((await download).suggestedFilename()).toMatch(
      /^whatsanalyze\.com-results-.*\.png$/,
    );
    await expect(page.getByTestId("image-preview")).toBeVisible();
    await expect(page.getByTestId("image-loading")).toHaveCount(0);
  });

  test.describe("on an iPhone", () => {
    test.use({
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });

    // iOS only delivers a download started from a tap, and the render
    // outlasts the tap that started it: the image waits for a second one.
    test("saves the results image from a tap of its own", async ({ page }) => {
      await page.goto("/");
      await analyzeChat(page);

      let early = false;
      page.on("download", () => (early = true));
      await page
        .locator('#download-graphs button[aria-haspopup="dialog"]')
        .first()
        .click();
      await expect(page.getByTestId("image-preview")).toBeVisible();
      expect(early).toBe(false);

      const download = page.waitForEvent("download");
      await page.getByTestId("image-save").click();
      expect((await download).suggestedFilename()).toMatch(/\.png$/);
    });
  });

  test("counts the same messages everywhere it shows a count", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    // 536 messages from two people, plus the encryption notice nobody sent.
    // The stat card used to count the notice and call the total "You have
    // sent", while the doughnut beside it left it out — 537 against 535.
    await expect(page.getByText("Messages in total")).toBeVisible();
    await expect(
      page.locator("#download-graphs").getByText("536", { exact: true }),
    ).toBeVisible();
    await expect(
      page.locator("#download-graphs").getByText("540", { exact: true }),
    ).toBeVisible();

    // The same file, counted again by a tool that reached it another way.
    await page.goto("/tools/message-counter");
    await page.locator('input[type="file"]').setInputFiles(EXAMPLE_CHAT);
    await expect(page.getByText(/536 messages/)).toBeVisible();
    await expect(page.getByText(/540 total days/)).toBeVisible();
  });

  test("hands the analyzed chat to the AI without a new upload", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    // The AI card sits right under the results title
    await expect(page.locator("#ask-ai")).toBeVisible();

    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();

    // Over the results, not on another page.
    await expect(page).toHaveURL(/\/\?ai=effort$/);
    await expect(page.getByTestId("ai-flow")).toBeVisible();
    // The chat is already there, the question on its way, unless cancelled.
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
    await expect(page.locator("#ai-choose")).toBeVisible();
    await expectAsked(page, "Who puts more effort into this chat?");
  });

  test("opens a lens on the results and asks the AI from it", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    const lens = page.getByRole("button", { name: "Always texting first?" });
    await lens.click();
    await expect(lens).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#lens-texting_first")).toContainText(
      "conversations",
    );

    await page
      .getByRole("link", { name: "Ask who puts in more effort" })
      .click();
    await expect(page).toHaveURL(/\/\?ai=effort$/);
    await expect(page.getByTestId("ai-flow")).toBeVisible();
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
    await expectAsked(page, "Who puts more effort into this chat?");
  });

  test("completes the full flow: upload chat, click follow-up question, and run AI analysis", async ({
    page,
  }) => {
    // Subscriber credentials so cloud analysis is unlocked
    await page.addInitScript(() => {
      localStorage.setItem(
        "subscription",
        JSON.stringify({
          subscription: {
            email: "subscriber@example.com",
            subscriptionId: "sub_test_subscriber",
            expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
          },
          isVerified: true,
        }),
      );
    });

    await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
    // A subscriber's share card is drawn as soon as the reading is there.
    await stubCallableFailure(page, "createShareImage", "image_failed", {
      status: 503,
      code: "UNAVAILABLE",
    });
    const aiCalls = await stubCallable(page, "analyzeChatAi", {
      insights: {
        answer:
          "Both participants communicate actively, with Alex initiating conversations slightly more often.",
        summary:
          "A close, friendly exchange discussing daily plans and shared interests.",
        vibe: "Warm and cheerful",
        topics: [
          {
            title: "Weekend plans",
            description: "Coordinating dinners and weekend activities.",
          },
        ],
        people: [
          {
            name: "Person A",
            role: "Initiator",
            style: "Outgoing and prompt to respond",
          },
          {
            name: "Person B",
            role: "Responder",
            style: "Thoughtful and enthusiastic",
          },
        ],
        dynamics: [
          {
            title: "Balanced interaction",
            description: "Quick turnaround times and reciprocal questions.",
          },
        ],
        highlights: [
          "Planning the weekend trip",
          "Sharing funny stories from work",
        ],
      },
      remaining: 4,
      limit: 10,
    });

    // 1. Upload chat on main analyzer
    await page.goto("/");
    await analyzeChat(page);

    // 2. Click follow-up question chip on the Ask AI card
    const questionLink = page.getByRole("link", {
      name: "Who puts more effort into this chat?",
    });
    await expect(questionLink).toBeVisible();
    await questionLink.click();

    // 3. Confirm hand-off to the AI flow with preset selected
    await expect(page.getByTestId("ai-flow")).toBeVisible();
    // 4. Sent on its own once the countdown runs out
    await expectSending(page, "Who puts more effort into this chat?");

    // 5. Verify the report renders the answers, summary, vibe, and topics
    await expect(page.locator("#ai-report")).toBeVisible({ timeout: 15000 });
    await expect(
      page.getByText(
        "Both participants communicate actively, with Alex initiating conversations slightly more often.",
      ),
    ).toBeVisible();
    await expect(
      page.locator(".vibe-pill", { hasText: "Warm and cheerful" }),
    ).toBeVisible();
    await expect(
      page.getByText(
        "A close, friendly exchange discussing daily plans and shared interests.",
      ),
    ).toBeVisible();
    // Exact: the coach also suggests asking about it ("What did we say
    // about “Weekend plans”?").
    await expect(
      page.getByText("Weekend plans", { exact: true }),
    ).toBeVisible();

    // One share block, one button: no separate link button below it. In
    // the flow: the results behind it have share buttons of their own.
    const flow = page.getByTestId("ai-flow");
    const share = flow.getByRole("region", { name: "Pass this reading on" });
    await expect(
      share.getByRole("button", { name: "Copy link" }),
    ).toBeVisible();
    await expect(
      flow.getByRole("button", { name: /Create link and/ }),
    ).toHaveCount(0);

    // Verify backend callable was sent the digest and the question
    expect(aiCalls.length).toBe(1);
    const sentData = JSON.parse(aiCalls[0].postData()).data;
    expect(sentData.ask.question).toBe("Who puts more effort into this chat?");
    expect(sentData.digest.totalMessages).toBe(536);
  });

  test("keeps the free preview after a reload instead of spending another", async ({
    page,
  }) => {
    const item = (title) => ({ title, description: `${title} in detail` });
    const aiCalls = await stubCallable(page, "analyzeChatAi", {
      insights: {
        answer: "",
        summary: "Two friends planning trips.",
        vibe: "Travel buddies",
        people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
        dynamics: [item("Quick replies")],
        topics: [item("Weekend plans")],
        highlights: ["The lost passport"],
      },
      locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
    });

    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();

    const report = page.locator("#ai-report");
    await expect(
      report.getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    // The locked rest shows as blurred cards: 1 + 2 + 3, and one for moments.
    await expect(report.locator(".report-card--locked")).toHaveCount(7);
    expect(JSON.parse(aiCalls[0].postData()).data.email).toBeUndefined();
    // Without Pro: the same share card, with the plain link and no picture.
    const share = page.getByRole("region", { name: "Pass this reading on" });
    await expect(
      share.getByText(/Or share the link with anyone\.$/),
    ).toBeVisible();
    await expect(
      share.getByRole("button", { name: "Copy link" }),
    ).toBeVisible();
    await expect(share.getByRole("img")).toHaveCount(0);

    await page.reload();
    await expect(
      report.getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    expect(aiCalls.length).toBe(1);
  });

  test("runs the full report on coming back from subscribing", async ({
    page,
  }) => {
    const item = (title) => ({ title, description: `${title} in detail` });
    const insights = {
      answer: "",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [item("Quick replies")],
      topics: [item("Weekend plans")],
      highlights: ["The lost passport"],
    };
    await stubCallable(page, "analyzeChatAi", {
      insights,
      locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
    });

    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    const report = page.locator("#ai-report");
    await expect(report.locator(".report-card--locked")).toHaveCount(7);

    // Checkout done: Stripe returns to /subscribe, which sends them back.
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_test123",
      customer_details: { email: "test@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());
    await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
    const fullCalls = await stubCallable(page, "analyzeChatAi", {
      insights: { ...insights, topics: [item("Weekend plans"), item("Food")] },
      remaining: 4,
      limit: 10,
    });
    await page.goto(
      `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
    );

    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    await expect(report.getByText("Food", { exact: true })).toBeVisible();
    await expect(report.locator(".report-card--locked")).toHaveCount(0);
    expect(fullCalls.length).toBe(1);
    expect(JSON.parse(fullCalls[0].postData()).data.subscriptionId).toBe(
      "sub_test123",
    );
  });

  test("names the thing each chart counts", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    // These four used to read "Messages per" and stop, the noun having ended
    // up in the card title instead.
    for (const subtitle of [
      "Messages per Person",
      "Messages per Hour",
      "Messages per Month",
      "Messages per Weekday",
    ]) {
      await expect(page.getByText(subtitle, { exact: true })).toBeVisible();
    }
  });

  test("opens the download section when linked straight to it", async ({
    page,
  }) => {
    // "Open Chat Analyzer" on the subscribe page sends subscribers here for
    // their download, not for the hero.
    await page.goto("/");
    await analyzeChat(page);

    await page.goto("/#payButton");
    await expect(page.locator("#payButton")).toBeInViewport();
  });

  test("switches to a localized route", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel("Select language").selectOption("de");

    await expect(page).toHaveURL(/\/de\/?$/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /^Analysiere deinen (WhatsApp|Signal)-Chat$/,
      }),
    ).toBeVisible();
  });

  test("hands an export dropped on the guide to the analyzer", async ({
    page,
  }) => {
    await page.goto("/how-to-export-your-whatsapp-chat");
    await page
      .locator('#dropzone-slot input[type="file"]')
      .setInputFiles(EXAMPLE_CHAT);

    // With the chat loaded, every next step carries on with it rather than
    // asking for the file again.
    const stats = page
      .locator(".landing-cards")
      .getByRole("link", { name: /Chat statistics/ });
    await expect(stats).toContainText("Continue with this chat");
    await stats.click();

    await expect(page).toHaveURL(/#results$/);
    await expectAnalysis(page);
  });

  test("lists the PDF tool with the others and turns a dropped chat into a PDF there", async ({
    page,
  }) => {
    await page.goto("/tools");
    await page
      .getByRole("link", { name: /WhatsApp Chat to PDF/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf\/?$/);

    await expect(
      page.getByRole("heading", {
        name: "Export a WhatsApp chat to PDF",
        level: 1,
      }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    const sitemap = await (await page.request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/tools/whatsapp-to-pdf/</loc>");
    // The old address is a redirect now, so it is not listed on its own.
    expect(sitemap).not.toMatch(/\.com\/whatsapp-to-pdf\//);

    await page
      .locator('#dropzone-slot input[type="file"]')
      .setInputFiles(EXAMPLE_CHAT);

    // The page is the tool: the chat is previewed and downloaded right here.
    await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf\/?$/);
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Download free preview PDF/i }),
    ).toBeVisible();
  });

  test("sends the old PDF page address on to the tool", async ({ page }) => {
    await page.goto("/whatsapp-to-pdf/");
    await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf\/?$/);
    await page.goto("/de/whatsapp-to-pdf/");
    await expect(page).toHaveURL(/\/de\/tools\/whatsapp-to-pdf\/?$/);
  });
});

test.describe("wrapped", () => {
  test("renders the landing page", async ({ page }) => {
    await page.goto("/wrapped");

    await expect(page).toHaveTitle(/WhatsApp Wrapped/);
    await expect(page.getByTestId("upload-try-now").first()).toBeVisible();
    await expect(
      page.getByText("Your Chat, Told Like a Story", { exact: false }),
    ).toBeVisible();
    // The search term is the heading, and the FAQ answers what people ask.
    await expect(page.locator("h1")).toHaveText(/^WhatsApp Wrapped 20\d\d$/);
    await expect(
      page.getByRole("heading", { name: "Is WhatsApp Wrapped free?" }),
    ).toBeVisible();
  });

  test("starts with the upload on the first screen @mobile", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    const height = page.viewportSize().height;
    for (const id of ["upload-try-now", "upload-sample"]) {
      const box = await page.getByTestId(id).first().boundingBox();
      expect(box.y + box.height).toBeLessThan(height);
    }
  });

  test("shows the video below the upload, on the WhatsApp page only @mobile", async ({
    page,
  }) => {
    const films = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".mp4")) films.push(request.url());
    });
    await page.goto("/wrapped/");
    const section = page.getByTestId("wrapped-video");
    const video = section.locator("video");
    await expect(section.locator("figcaption")).toContainText(
      "AI-generated video",
    );
    await video.scrollIntoViewIfNeeded();
    const box = await video.boundingBox();
    expect(box.height / box.width).toBeCloseTo(16 / 9, 1);
    const hero = await page.locator(".wrapped-hero").boundingBox();
    expect(box.y).toBeGreaterThanOrEqual(hero.y + hero.height);
    const steps = async () =>
      (await gaEvents(page))
        .filter(({ name }) => name === "tool_video")
        .map(({ params }) => [params.tool_name, params.step]);
    await expect.poll(steps).toEqual([["wrapped", "view"]]);
    // The film itself loads on play only.
    expect(films).toEqual([]);
    await video.dispatchEvent("play");
    await expect.poll(steps).toContainEqual(["wrapped", "play"]);

    await page.goto("/wrapped/?messenger=signal");
    await expect(section).toHaveCount(0);
  });

  test("has the Wrapped video with captions in every language", async ({
    page,
  }) => {
    // prettier-ignore
    const locales = ["en", "de", "es", "fr", "he", "hi", "it", "ja", "ko", "pt", "zh-hant"];
    for (const locale of locales) {
      const path = locale === "en" ? "" : `/${locale}`;
      const html = await page.request.get(`${path}/wrapped/`);
      const file = `/video/group-chat-awards-${locale}`;
      expect(await html.text()).toContain(`src="${file}.mp4"`);
      for (const [end, type] of [
        ["mp4", "video/mp4"],
        ["webp", "image/webp"],
      ]) {
        const { "content-type": got } = (
          await page.request.head(`${file}.${end}`)
        ).headers();
        expect(got, `${file}.${end}`).toBe(type);
      }
    }
  });

  test("shows the sample's own story in the hero", async ({ page }) => {
    await page.goto("/wrapped/");
    const preview = page.getByTestId("wrapped-preview");
    // In the order the story tells them.
    const ids = [
      "total",
      "podium",
      "age",
      "soft",
      "left",
      "chemistry",
      "roles",
    ];
    const cards = [];
    for (const id of ids) {
      const texts = await preview
        .locator(`[data-card=${id}] .story-slide :is(p, span)`)
        .evaluateAll((nodes) =>
          nodes
            .filter((node) => !node.children.length)
            .map((node) => node.textContent.trim())
            .filter(Boolean),
        );
      expect(texts.length).toBeGreaterThan(3);
      cards.push(texts);
    }
    // Next to them, what the AI adds with Pro.
    const ai = preview.locator("[data-card^=ai-]");
    await expect(ai).toHaveCount(ids.length);
    for (const card of await ai.all()) await expect(card).toContainText("Pro");
    await expect(preview.locator("[data-card]")).toHaveCount(ids.length * 2);
    // One free, one of Pro's.
    const order = await preview
      .locator("[data-card]")
      .evaluateAll((nodes) => nodes.map((node) => node.dataset.card));
    expect(order.map((card) => card.startsWith("ai-"))).toEqual(
      order.map((_, index) => index % 2 === 1),
    );
    // The message of the year is a real one, there as well.
    const quote = await preview
      .locator("[data-card=ai-message] .story-preview__quote")
      .textContent();
    const sample = await (await page.request.get("/sample/chat.txt")).text();
    expect(sample).toContain(`Leo: ${quote.trim()}`);

    await expect(page.getByTestId("upload-sample")).toHaveText(
      "See an example Wrapped",
    );
    // A tap on the cards opens the whole story.
    await page
      .getByTestId("wrapped-preview")
      .getByRole("button", { name: "See an example Wrapped" })
      .click();
    await page.waitForURL(/wrapped\/results/);
    expect(
      (await gaEvents(page))
        .filter((event) => event.name === "wrapped_sample_opened")
        .map((event) => event.params.from),
    ).toEqual(["cards"]);

    // And every text on a card is one the story's slide has.
    for (const [eyebrow, ...texts] of cards) {
      const slide = page.locator(".story-slide", { hasText: eyebrow });
      for (let step = 0; step < 25 && !(await slide.count()); step++) {
        await page.keyboard.press("ArrowRight");
        await page.waitForTimeout(50);
      }
      for (const text of texts) await expect(slide).toContainText(text);
    }
  });

  test("brings a new card to the front of the hero's deck", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    const front = page.locator(".story-preview__card--front");
    await expect(front).toHaveAttribute("data-card", "age");
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    await expect(front).toHaveAttribute("data-card", "chemistry");
  });

  test("switches the deck's cards with a click, and opens the example only from the play button", async ({
    page,
  }) => {
    // Nothing moves on its own
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/wrapped/");
    const front = page.locator(".story-preview__card--front");
    const box = await page.locator(".story-preview__fan").boundingBox();
    const middle = box.x + box.width / 2;
    const y = box.y + box.height * 0.4;
    await page.mouse.click(middle, y);
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    await page.waitForTimeout(700);
    // The one behind on the left goes back
    const left = await page.locator(".story-preview__card--left").boundingBox();
    await page.mouse.click(left.x + 45, y);
    await expect(front).toHaveAttribute("data-card", "age");
    // A swipe is one step, not a step and a click
    await page.mouse.move(middle + 50, y);
    await page.mouse.down();
    await page.mouse.move(middle - 50, y, { steps: 4 });
    await page.mouse.up();
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    await expect(page).toHaveURL(/\/wrapped\/$/);

    await page.getByTestId("wrapped-preview-open").click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.getByTestId("ai-emojis")).toBeVisible();
  });

  test("on a phone, a swipe switches the deck's cards and a scroll doesn't @mobile @ios @phone-only", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/wrapped/");
    const fan = page.locator(".story-preview__fan");
    const front = page.locator(".story-preview__card--front");
    await expect(fan).toHaveClass(/is-playing/);
    const swipe = async (dx, end) => {
      const touch = { pointerType: "touch", bubbles: true, clientY: 300 };
      await fan.dispatchEvent("pointerdown", { ...touch, clientX: 200 });
      await fan.dispatchEvent(end, { ...touch, clientX: 200 + dx });
    };
    await swipe(-80, "pointerup");
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    await swipe(-80, "pointerup");
    await expect(front).toHaveAttribute("data-card", "chemistry");
    await swipe(80, "pointerup");
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    // The browser takes an up-and-down move for scrolling
    await swipe(-80, "pointercancel");
    await expect(front).toHaveAttribute("data-card", "ai-emojis");
    await expect(fan).toHaveCSS("touch-action", "pan-y");
  });

  test("says what the AI cards are, above the press quotes", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    // The AI is only for who asks for it, and the first screen says so.
    await expect(page.locator(".chat-hero__privacy")).toHaveText(
      "Private on device · Optional cloud AI",
    );
    const section = page.getByTestId("wrapped-ai-cards");
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(
      "11 AI cards for your WhatsApp Wrapped",
    );
    await expect(section.getByRole("listitem")).toHaveCount(11);
    await expect(section).toContainText("OpenAI");
    await expect(section).toContainText("€4.99 first month · then €9.99");
    await expect(
      page.locator('[data-testid="wrapped-ai-cards"] + section'),
    ).toContainText("Press & community love");

    // Asked in the FAQ too, and there for search engines.
    const faq = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(faq.join()).toContain("What do the AI cards for my Wrapped cost?");

    // For free: the same upload window as the box opens.
    await section.getByRole("button", { name: /Create my free/ }).click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    expect(
      (await gaEvents(page))
        .filter((event) => event.name === "tool_cta_click")
        .map((event) => event.params.cta_type),
    ).toEqual(["upload"]);
  });

  test("sells Pro next to the AI cards, straight at Stripe", async ({
    page,
  }) => {
    const checkout = await stubStripeCheckout(page);
    await page.goto("/wrapped/");
    await tickConsent(page.getByTestId("wrapped-ai-cards"));
    await page.getByTestId("wrapped-ai-cards-buy").click();
    await page.waitForURL("https://checkout.stripe.test/**");
    const { mode, successUrl } = checkout.at(-1).postDataJSON().data;
    expect(mode).toBe("subscription");
    expect(successUrl).toContain("/wrapped/subscription/success");
  });

  test("offers a subscriber no second subscription there", async ({ page }) => {
    await page.addInitScript(
      (subscription) =>
        localStorage.setItem(
          "subscription",
          JSON.stringify({ subscription, isVerified: true }),
        ),
      activeSubscription(),
    );
    await page.goto("/wrapped/");
    const actions = page.getByTestId("wrapped-ai-cards-actions");
    await expect(actions).toContainText("Included in your subscription");
    await expect(page.getByTestId("wrapped-ai-cards-buy")).toHaveCount(0);
    await expect(actions).not.toContainText("€");
    await actions.getByRole("button", { name: "Create my Wrapped" }).click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
  });

  test("leaves the deck still for those who asked for less motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/wrapped/");
    await page.waitForTimeout(6000);
    await expect(page.locator(".story-preview__card--front")).toHaveAttribute(
      "data-card",
      "age",
    );
  });

  test("walks the export guide to the upload", async ({ page }) => {
    await page.goto("/wrapped/");
    const guide = page.locator("#guide");
    // Phones get their own copy of the controls under the open step.
    const nav = guide.locator(".md\\:block");
    const back = nav.getByRole("button", { name: "Back" });
    const next = nav.getByRole("button", { name: "Next" });
    const screenshot = guide.locator("img[alt^='Step']:visible");

    // Back on the first step used to send the guide to step 0 - 1, which
    // threw and blanked the whole section.
    await expect(back).toBeDisabled();
    await expect(nav).toContainText("Step 1 of 7");
    await next.click();
    await next.click();
    await back.click();
    await expect(nav).toContainText("Step 2 of 7");
    await expect(screenshot).toHaveAttribute("src", /iOS\/Frame2\.png$/);

    await guide.getByRole("button", { name: /upload box/ }).click();
    await expect(nav).toContainText("Step 7 of 7");
    await expect(
      nav.getByRole("link", { name: /Upload your chat/ }),
    ).toHaveAttribute("href", "#top");

    await guide.getByRole("tab", { name: "Android" }).click();
    await expect(guide.getByRole("listitem")).toHaveCount(5);
    await expect(nav).toContainText("Step 1 of 5");
    await expect(screenshot).toHaveAttribute("src", /Android\/2\.png$/);
  });

  test("renders the story carousel on /wrapped/results", async ({ page }) => {
    await page.goto("/wrapped/results");
    await expect(page.locator(".wrapped-scope")).toBeVisible();
  });

  test("sends 'Analyze another chat' back to the Wrapped upload", async ({
    page,
  }) => {
    await withoutWrappedAi(page);
    await page.goto("/wrapped/");
    await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    await page.waitForURL(/wrapped\/results/);

    const again = page.getByRole("button", { name: "Analyze another chat" });
    const story = page.locator(".story-progress + div");
    // Tap through to the last slide.
    while (!(await again.isVisible())) {
      const box = await story.boundingBox();
      await page.mouse.click(box.x + box.width - 10, box.y + box.height / 2);
    }

    // The way on to Pro: the AI page, asked about this chat's year.
    await expect(page.getByTestId("ai-year")).toHaveAttribute(
      "href",
      /\/tools\/ai-chat-analyzer\/?\?ask=year&source=wrapped$/,
    );

    // Near the left edge, where a "previous slide" overlay used to sit. A
    // locator click, which waits for the button to finish sliding in: the
    // closing slide's buttons enter one after another.
    const box = await again.boundingBox();
    await again.click({ position: { x: 12, y: box.height / 2 } });
    await expect(page).toHaveURL(/\/wrapped\/$/);
  });

  test("tells a second story the same day without a paywall", async ({
    page,
  }) => {
    test.skip(WRAPPED_PAYWALL_ENABLED, "config/wrapped.js gates Wrapped");
    const today = new Date().toLocaleDateString("sv"); // YYYY-MM-DD

    await page.goto("/wrapped");
    await page.evaluate(
      (d) =>
        localStorage.setItem(
          "uploadAccess",
          JSON.stringify({ lastFreeUploadDay: d }),
        ),
      today,
    );
    await page.goto("/wrapped");
    // No pricing card either: its Free vs Pro is the daily limit.
    await expect(
      page.getByRole("button", { name: "Subscribe Now" }),
    ).toHaveCount(0);

    await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator("[role=dialog]")).toHaveCount(0);
  });

  test("gives one free analysis per day, then asks to come back tomorrow", async ({
    page,
  }) => {
    test.skip(!WRAPPED_PAYWALL_ENABLED, "config/wrapped.js leaves it free");
    const setLastFreeDay = (day) =>
      page.evaluate(
        (d) =>
          localStorage.setItem(
            "uploadAccess",
            JSON.stringify({ lastFreeUploadDay: d }),
          ),
        day,
      );
    const upload = async () => {
      await page.goto("/wrapped");
      await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    };
    const today = new Date().toLocaleDateString("sv"); // YYYY-MM-DD

    await page.goto("/wrapped");
    await setLastFreeDay(today);
    await upload();
    await expect(
      page.getByText("Your free analysis for today is used up"),
    ).toBeVisible();
    await expect(page.getByPlaceholder("you@example.com")).toBeVisible();
    // The wrapped CSS reset used to outrank background utilities, leaving
    // buttons like this one (and the story's share button) without one.
    await expect(
      page.locator("[role=dialog] button.bg-green-600"),
    ).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");

    // A new day brings the free analysis back, and using it closes it again.
    await setLastFreeDay("2000-01-01");
    await upload();
    await page.waitForURL(/wrapped\/results/);
    expect(
      await page.evaluate(() => localStorage.getItem("uploadAccess")),
    ).toContain(today);
  });

  test.describe("with the service worker installed", () => {
    test.use({ serviceWorkers: "allow" });

    // The worker used to answer every page it had not precached under its
    // exact URL with the home page, and the router then followed it to "/".
    test("lands every page on itself, not the home page", async ({ page }) => {
      await page.goto("/");
      await page.waitForFunction(
        () => navigator.serviceWorker.controller !== null,
        null,
        { timeout: 30_000 },
      );
      for (const path of [
        "/wrapped/",
        "/wrapped/results/",
        "/wrapped/",
        "/de/wrapped/",
        "/tools/word-counter/",
        "/subscribe/",
      ]) {
        await page.goto(path);
        await expect(page).toHaveURL(new RegExp(`${path}$`));
      }
    });
  });
});

test.describe("tools and navigation", () => {
  test("shows three separated groups and all 13 tools in the directory", async ({
    page,
  }) => {
    await page.goto("/tools");
    await page.waitForSelector(".tools-directory");

    const groups = page.locator(".tools-group");
    await expect(groups).toHaveCount(3);
    // The situation pages, the New Year's one first while it is in season
    await expect(groups.nth(0).locator(".tool-card")).toHaveCount(
      newYearSeason() ? 5 : 4,
    );
    // Chat Analytics, the AI analyzer and the chat viewer included
    await expect(groups.nth(1).locator(".tool-card")).toHaveCount(6);
    // The PDF tools: WhatsApp to PDF, then the two court documents
    const pdfCards = groups.nth(2).locator(".tool-card");
    await expect(pdfCards).toHaveCount(3);
    await expect(pdfCards.first()).toHaveAttribute(
      "href",
      /\/tools\/whatsapp-to-pdf\/?$/,
    );
    await expect(
      pdfCards.first().locator(".tool-card__court-badge"),
    ).toHaveText("PDF");
  });

  test("takes a tool's CTA straight to the full results", async ({ page }) => {
    await page.goto("/tools/inactivity");
    await page.getByTestId("upload-sample").first().waitFor();

    // Analyze the sample chat the tool offers.
    await page.getByTestId("upload-sample").first().click();
    await expect(page.locator(".hero-metric-card")).toBeVisible();

    const cta = page.locator(".hook-actions a");
    await expect(cta).toBeVisible();
    await cta.click();

    await page.waitForURL(/.*#results/);
    await expect(page.locator("#results")).toBeVisible();
    // By role: the PDF's off-screen copy of the card is hidden from it.
    await expect(
      page.getByRole("heading", { name: "Chat Timeline", exact: true }),
    ).toBeVisible();
    // The upload hero stays on the page, so another chat can be dropped in
    // without leaving the results.
    await expect(page.locator("#dropzone-slot")).toBeAttached();
  });

  test("navigates from the header links", async ({ page }) => {
    await page.goto("/");

    // The support links share the class, so the products are only the ones in
    // the bar that carries the label.
    const nav = page.locator(".site-header__nav[aria-label='Products']");
    // All three products, as plain links rather than a dropdown, the same
    // on every page (whatsanalyze-internal#170).
    await expect(nav.locator("a")).toHaveCount(3);
    await expect(page.locator(".site-header__dropdown")).toHaveCount(0);
    // A "start the analyzer" button on the analyzer itself is not a call to
    // action — the homepage header has none.
    await expect(page.locator(".site-header__cta")).toHaveCount(0);

    await nav.locator("a[href='/tools/']").click();
    await page.waitForURL(/.*\/tools\/$/);
    await expect(page.locator(".tools-directory")).toBeVisible();

    // The product you are in stays in the bar, marked as the current page.
    await expect(nav.locator("a")).toHaveCount(3);
    await expect(nav.locator("a[href='/tools/']")).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(nav.locator("a[href='/']")).toHaveCount(1);

    await nav.locator("a[href='/wrapped/']").click();
    await page.waitForURL(/.*\/wrapped\/$/);
    await expect(page.getByTestId("upload-try-now").first()).toBeVisible();
  });
});

test("every upload box names what the page gives, without file types", async ({
  page,
}) => {
  for (const [path, title] of [
    ["/", "See your WhatsApp chat stats"],
    ["/tools/whatsapp-to-pdf/", "Turn your WhatsApp chat into a PDF"],
    ["/wrapped/?messenger=signal", "Get your Signal Wrapped"],
  ]) {
    await page.goto(path);
    const drop = page.locator(".chat-upload__title").first();
    await expect(drop).toHaveText(title);
    await expect(drop).not.toContainText(".zip");
  }
});

test.describe("the error page", () => {
  test("carries the site chrome and a way out", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist");
    expect(response?.status()).toBe(404);

    await expect(page).toHaveTitle("This page doesn't exist");
    await expect(page.locator(".site-header")).toBeVisible();
    await expect(page.locator(".site-footer")).toBeAttached();

    // Clearing the error is what actually gets the user off this page — a
    // NuxtLink on its own leaves it rendered over whatever it navigated to.
    await page.locator(".error-page__primary").click();
    await page.waitForURL(/.*:\d+\/$/);
    await expect(page.locator("#uploadmytextfile")).toBeAttached();
  });

  test("keeps the locale it was reached in", async ({ page }) => {
    await page.goto("/de/this-route-does-not-exist");

    await expect(page).toHaveTitle("Diese Seite gibt es nicht");
    await expect(page.locator(".error-page__primary")).toHaveAttribute(
      "href",
      "/de/",
    );
  });
});

test.describe("painting before hydration", () => {
  // The site is prerendered so a page is readable before its JavaScript has
  // run. With scripting off the browser is held in exactly that state for as
  // long as we like, which is the only way to assert on it that cannot pass
  // by accident once hydration catches up.
  const withoutJavaScript = async (browser, testInfo, path) => {
    const context = await browser.newContext({
      baseURL: testInfo.project.use.baseURL,
      javaScriptEnabled: false,
    });
    const page = await context.newPage();
    await page.goto(path);
    return { context, page };
  };

  for (const path of ["/", "/tools", "/tools/word-counter"]) {
    test(`${path} is readable with no JavaScript at all`, async ({
      browser,
    }, testInfo) => {
      const { context, page } = await withoutJavaScript(
        browser,
        testInfo,
        path,
      );

      const section = page.locator(".landing-section__inner").first();
      await expect(section).toBeVisible();
      // The reveal animation used to ship its hidden half in the markup, so
      // every section arrived at opacity 0 and stayed there until mounted()
      // ran -- three and a half seconds of a blank page on a phone.
      await expect(section).toHaveCSS("opacity", "1");
      expect((await section.innerText()).trim().length).toBeGreaterThan(0);

      await context.close();
    });
  }

  test("reserves the space the sample's results will fill", async ({
    browser,
  }, testInfo) => {
    const { context, page } = await withoutJavaScript(browser, testInfo, "/");

    // The sample's reading loads in the browser, so with scripting off it can
    // never arrive. The block it will occupy is still the full height, which
    // is what stops the page jumping when it does.
    const example = page.getByTestId("ai-example");
    await expect(example).toBeVisible();
    expect((await example.boundingBox()).height).toBeGreaterThan(600);
    // The other tab's words are in the page for search engines.
    await expect(page.locator("#sample-panel-statistics")).toContainText(
      "These Charts Tell Your Story",
    );

    await context.close();
  });
});
