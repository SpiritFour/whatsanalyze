/**
 * The first screens reworked in Dec 2026: what each one shows, and that its
 * upload leads to where the page says it does.
 */
const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  newYearSeason,
  test,
} = require("./fixtures");

const TONE = fs.readFileSync(path.join(__dirname, "../fixtures/tone.opus"));
const PDF_TOOL = /\/tools\/whatsapp-to-pdf\/?$/;

/** Every page here has its upload button on a phone's first screen. */
for (const route of [
  "/instagram-chat-analyzer/",
  "/switch-from-whatsapp-to-signal/",
  "/tools/voice-message-transcription/",
  // Its video follows the box.
  "/tools/court-evidence/",
  "/de/tools/court-evidence/",
]) {
  test(`${route} starts with the upload @mobile`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 660 });
    await page.goto(route);
    await expect(
      page.locator("#dropzone-slot").getByTestId("upload-try-now"),
    ).toBeInViewport({ ratio: 1 });
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(client);
  });
}

test("the messenger pages show the PDF, the AI and the charts, and take the chat there", async ({
  page,
}) => {
  await page.goto("/telegram-chat-analyzer/");
  // In late December the AI card asks the New Year's question instead.
  await expect(
    page.getByTestId(
      newYearSeason() ? "home-feature-newyear" : "home-feature-ai",
    ),
  ).toBeVisible();
  await expect(page.getByTestId("home-feature-charts")).toBeVisible();
  await page.getByTestId("home-feature-pdf").click();
  await expect(page.getByTestId("upload-flow")).toBeVisible();
  await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
  await expect(page).toHaveURL(PDF_TOOL);
  await expect(page.locator(".chat-preview .cv-bubble").first()).toBeVisible();
});

test("the Signal page keeps the WhatsApp chat as a PDF", async ({ page }) => {
  await page.goto("/switch-from-whatsapp-to-signal/");
  await expect(page.getByTestId("signal-switch")).toBeVisible();
  await expect(page.locator("#dropzone-slot")).toContainText(
    "Save your WhatsApp chat as a PDF before you switch",
  );
  await expect(page.getByTestId("upload-try-now")).toHaveText(
    /Save my chat as PDF/,
  );
  const input = page.locator("#dropzone-slot input[type=file]");
  await input.setInputFiles(EXAMPLE_CHAT);
  await expect(page).toHaveURL(PDF_TOOL);
  await expect(page.locator(".chat-preview .cv-bubble").first()).toBeVisible();

  // Back here with the chat still open: offered, not bounced on again.
  await page.goto("/switch-from-whatsapp-to-signal/");
  await expect(
    page.getByRole("link", { name: "Open the chat PDF tool" }),
  ).toBeVisible();
  await expect(page).toHaveURL(/switch-from-whatsapp-to-signal/);
});

for (const [locale, title] of [
  ["ja", "WhatsApp から Signal へ乗り換える"],
  ["de", "Von WhatsApp zu Signal wechseln"],
  ["es", "Cómo pasar de WhatsApp a Signal"],
  ["fr", "Passer de WhatsApp à Signal"],
  ["it", "Passare da WhatsApp a Signal"],
  ["pt", "Como mudar do WhatsApp para o Signal"],
]) {
  test(`the Signal page speaks the reader's language: ${locale}`, async ({
    page,
  }) => {
    await page.goto(`/${locale}/switch-from-whatsapp-to-signal/`);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(title);
  });
}

test("the voice page takes the voice notes along to the PDF tool", async ({
  page,
}) => {
  const zip = new JSZip();
  zip.file(
    "_chat.txt",
    [
      "[28.11.26, 15:18:02] Leo: Are you on your way?",
      "[28.11.26, 15:20:54] Emma: ‎<attached: 00000008-AUDIO-2026-11-28-15-20-54.opus>",
    ].join("\n"),
  );
  zip.file("00000008-AUDIO-2026-11-28-15-20-54.opus", TONE);

  await page.goto("/tools/voice-message-transcription/");
  await expect(page.getByTestId("voice-preview")).toBeVisible();
  // The sample chat has no voice notes to show.
  await expect(page.getByTestId("upload-sample")).toHaveCount(0);
  await page.locator("#dropzone-slot input[type=file]").setInputFiles({
    name: "voice.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  });
  await expect(page).toHaveURL(PDF_TOOL);
  await expect(
    page.getByText("This chat has 1 voice messages.").first(),
  ).toBeVisible();
});

for (const from of ["cards", "button"]) {
  test(`Wrapped's results without a chat open the example from the ${from}`, async ({
    page,
  }) => {
    await page.goto("/wrapped/results/");
    const empty = page.getByTestId("wrapped-empty");
    await expect(
      empty.getByRole("link", { name: "Create my Wrapped" }),
    ).toHaveAttribute("href", /\/wrapped\/?/);
    await (
      from === "cards"
        ? page.getByTestId("wrapped-preview-open")
        : empty.locator(".no-story__sample")
    ).click();
    await expect(page.locator(".story-progress")).toBeVisible();
    await expect(empty).toBeHidden();
    const opened = (await gaEvents(page)).filter(
      ({ name }) => name === "wrapped_sample_opened",
    );
    expect(opened).toHaveLength(1);
    expect(opened[0].params.from).toBe(from);
    // The empty page is nobody's Wrapped; the example opened on it is the
    // sample's, never an own one.
    const views = async () =>
      (await gaEvents(page))
        .filter(({ name }) => name === "wrapped_results_viewed")
        .map(({ params }) => params.origin);
    await expect.poll(views).toEqual(["empty", "sample"]);
  });
}

for (const locale of ["", "/de", "/he"]) {
  test(`${locale}/tools/court-evidence shows the video by the upload, the document below @mobile`, async ({
    page,
    isMobile,
  }) => {
    const downloads = [];
    page.on("request", (request) => {
      if (request.url().endsWith(".mp4")) downloads.push(request.url());
    });
    // Without its picture the video already has its size, so none of it can
    // move the page when the picture comes.
    await page.route("**/video/*.webp", (route) => route.abort());
    if (!isMobile) await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto(`${locale}/tools/court-evidence/`);

    const boxOf = (selector) => page.locator(selector).boundingBox();
    const hero = await boxOf(".chat-hero");
    const upload = await boxOf("#dropzone-slot");
    const video = await boxOf(".chat-hero .court-video video");
    expect(video.height / video.width).toBeCloseTo(16 / 9, 1);
    if (isMobile) {
      expect(video.y).toBeGreaterThan(upload.y + upload.height);
    } else {
      // Beside the box, on the side the reading direction ends, all of it on
      // a small laptop's first screen.
      if (locale === "/he")
        expect(video.x + video.width).toBeLessThan(upload.x);
      else expect(video.x).toBeGreaterThan(upload.x + upload.width);
      await expect(page.locator(".court-video video")).toBeInViewport({
        ratio: 1,
      });
    }

    await expect(page.locator(".court-features li")).toHaveCount(5);
    const features = await boxOf(".court-features");
    const sample = await boxOf(".court-sample");
    const cards = await boxOf(".court-sample ~ .landing-cards");
    expect(features.y).toBeGreaterThan(hero.y + hero.height);
    expect(sample.y).toBeGreaterThan(features.y);
    for (const { x, width } of [features, sample]) {
      expect(x).toBeCloseTo(cards.x, 0);
      expect(width).toBeCloseTo(cards.width, 0);
    }
    if (!isMobile) {
      // One line of checkmarks, and the two pages side by side in the panel.
      expect(features.height).toBeLessThan(40);
      const pages = await page
        .locator(".court-sample .doc-mock__sheet")
        .evaluateAll((sheets) =>
          sheets.map((sheet) => sheet.getBoundingClientRect().toJSON()),
        );
      expect(pages[1].left).toBeGreaterThan(pages[0].left + 300);
      expect(pages[1].right - pages[0].left).toBeGreaterThan(
        sample.width * 0.85,
      );
    }
    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(client);
    expect(downloads).toEqual([]);
  });
}

test("immigration lawyers get from the relationship page to the court PDF", async ({
  page,
}) => {
  await page.goto("/tools/proof-of-relationship/");
  await page.getByRole("link", { name: "See the court evidence PDF" }).click();
  await expect(page).toHaveURL(/\/tools\/court-evidence\/?$/);
});
