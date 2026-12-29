/**
 * Something else than a chat export was picked: the upload box says what it
 * was and what to do, opens the right export steps, and takes another file.
 */
const JSZip = require("jszip");
const { expect, gaEvents, test } = require("./fixtures");

const CHAT =
  "[1/2/21, 09:00:00] Riley: Found the file.\n[1/2/21, 09:01:00] Morgan: Great.";
const zeros = Buffer.alloc(64);
const bytes = (...parts) =>
  Buffer.concat(
    [...parts, zeros].map((part) =>
      typeof part === "string" ? Buffer.from(part, "latin1") : part,
    ),
  );
const FILES = {
  photo: {
    name: "IMG_1234.jpg",
    mimeType: "image/jpeg",
    buffer: bytes("\xff\xd8\xff\xe0\x00\x10JFIF"),
  },
  video: {
    name: "VID-1.mp4",
    mimeType: "video/mp4",
    buffer: bytes("\x00\x00\x00\x18ftypisom"),
  },
  audio: {
    name: "PTT-1.opus",
    mimeType: "audio/ogg",
    buffer: bytes("OggS\x00\x02"),
  },
  // Without a zero byte, as many PDFs start: read as text before.
  pdf: {
    name: "Chat.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4\n1 0 obj\n"),
  },
};
const TITLES = {
  photo: "That's a photo or screenshot, not a chat file.",
  video: "That's a video, not a chat file.",
  audio: "That's an audio file, not a chat file.",
  pdf: "That's a PDF, not a chat file.",
};

const zipped = async (name, text) => {
  const zip = new JSZip();
  zip.file(name, text);
  return zip.generateAsync({ type: "nodebuffer" });
};
const metaExport = async (folder) => ({
  name: "export.zip",
  mimeType: "application/zip",
  buffer: await zipped(
    `${folder}/messages/inbox/riley_1/message_1.html`,
    "<!doctype html><title>Riley</title>",
  ),
});
const cutOffZip = async () => ({
  name: "WhatsApp Chat with Morgan.zip",
  mimeType: "application/zip",
  buffer: (await zipped("WhatsApp Chat with Morgan.txt", CHAT)).subarray(0, 90),
});

const input = (page) => page.locator(".chat-upload input[type=file]");
const problem = (page) => page.getByTestId("upload-problem");
const flow = (page) => page.getByTestId("upload-flow");
const eventOf = async (page, name) =>
  (await gaEvents(page)).find((event) => event.name === name)?.params;

test.describe("a file that is no chat export", () => {
  for (const [surface, path, event] of [
    ["the home page", "/", "file_parsed_error"],
    ["the AI page", "/tools/ai-chat-analyzer/", "tool_error"],
    ["a tool", "/tools/message-counter/", "tool_error"],
    ["Wrapped", "/wrapped/", "file_parsed_error"],
  ]) {
    test(`is named on ${surface}, with the next step @mobile`, async ({
      page,
    }) => {
      for (const [kind, file] of Object.entries(FILES)) {
        await page.goto(path);
        await input(page).setInputFiles(file);
        await expect(problem(page)).toContainText(TITLES[kind]);
        await expect(problem(page)).toContainText(
          "In WhatsApp, open the chat, choose Export chat",
        );
        // A PDF read as text keeps the shape of its first line there.
        if (kind !== "pdf") {
          await expect
            .poll(async () => (await eventOf(page, event))?.reason)
            .toBe(kind);
        }
      }
    });
  }

  test("leaves the page under the box where it was @mobile", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const height = async () =>
      (await page.locator("#dropzone-slot .chat-upload").boundingBox()).height;
    const before = await height();
    await input(page).setInputFiles(FILES.photo);
    await expect(problem(page)).toBeVisible();
    expect(Math.abs((await height()) - before)).toBeLessThan(2);
    // The longest message may need a line or two more.
    await input(page).setInputFiles(
      await metaExport("your_instagram_activity"),
    );
    await expect(problem(page)).toContainText("we need JSON");
    expect((await height()) - before).toBeLessThan(45);
  });

  test("offers another file, which opens @mobile @ios", async ({ page }) => {
    await page.goto("/");
    await input(page).setInputFiles(FILES.photo);
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      page.getByTestId("upload-retry").click(),
    ]);
    await chooser.setFiles({
      name: "chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(CHAT),
    });
    await expect(page.locator("#chat")).toContainText("Found the file.");
    await expect(problem(page)).toHaveCount(0);
  });

  test("opens the export steps, and closes to the box again", async ({
    page,
  }) => {
    await page.goto("/");
    await input(page).setInputFiles(FILES.pdf);
    await page.getByTestId("export-help-open").click();
    await expect(
      flow(page).getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
    await flow(page).getByTestId("upload-flow-close").click();
    await expect(page.getByTestId("upload-sample")).toBeHidden();
    await page.getByTestId("upload-problem-close").click();
    await expect(page.getByTestId("upload-sample")).toBeVisible();
  });

  test("names the page's own app in the next step", async ({ page }) => {
    await page.goto("/telegram-chat-analyzer/");
    await input(page).setInputFiles(FILES.photo);
    await expect(problem(page)).toContainText(
      "Export the chat from Telegram, save the file",
    );
  });

  test("speaks the page's language @mobile", async ({ page }) => {
    await page.goto("/ko/");
    await input(page).setInputFiles(FILES.photo);
    await expect(problem(page)).toContainText("사진이나 스크린샷이에요");
    await page.goto("/zh-hant/wrapped/");
    await input(page).setInputFiles(
      await metaExport("your_instagram_activity"),
    );
    await expect(problem(page)).toContainText("將格式設為 JSON");
    await page.getByTestId("export-help-open").click();
    await expect(page.getByTestId("export-help-json")).toContainText("JSON");
  });

  test("breaks Korean between words, Chinese and Japanese anywhere", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const [locale, wordBreak] of [
      ["ko", "keep-all"],
      ["ja", "normal"],
      ["zh-hant", "normal"],
    ]) {
      await page.goto(`/${locale}/`);
      await input(page).setInputFiles(
        await metaExport("your_instagram_activity"),
      );
      await expect(problem(page)).toHaveCSS("word-break", wordBreak);
      expect(
        await problem(page)
          .getByRole("alert")
          .evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBeLessThanOrEqual(0);
    }
  });
});

test.describe("an HTML export from Meta", () => {
  for (const [folder, app] of [
    ["your_instagram_activity", "Instagram"],
    ["your_facebook_activity", "Messenger"],
  ]) {
    test(`opens ${app}'s steps, wherever it was picked`, async ({ page }) => {
      for (const path of ["/", "/tools/message-counter/"]) {
        await page.goto(path);
        await input(page).setInputFiles(await metaExport(folder));
        await expect(problem(page)).toContainText("we need JSON");
        await expect(problem(page)).toContainText("Create export");
        await page.getByTestId("export-help-open").click();
        await expect(
          flow(page).getByRole("heading", {
            name: `Get your ${app} chat file`,
          }),
        ).toBeVisible();
        await expect(page.getByTestId("export-help-json")).toBeVisible();
      }
    });
  }

  test("asks for the app when the file doesn't say it", async ({ page }) => {
    await page.goto("/");
    await input(page).setInputFiles({
      name: "message_1.html",
      mimeType: "text/html",
      buffer: Buffer.from("<!doctype html>"),
    });
    await page.getByTestId("export-help-open").click();
    await expect(
      flow(page).getByRole("heading", { name: "Where is your chat from?" }),
    ).toBeVisible();
    await flow(page).locator('[data-messenger="instagram"]').click();
    // Said before the export is asked for, not only after.
    await expect(page.getByTestId("export-help-json")).toContainText(
      "Set the format to JSON, not HTML.",
    );
  });
});

test("a zip that was cut off is to be exported again", async ({ page }) => {
  for (const path of ["/", "/tools/message-counter/", "/wrapped/"]) {
    await page.goto(path);
    await input(page).setInputFiles(await cutOffZip());
    await expect(problem(page)).toContainText("It may be incomplete.");
    await expect(problem(page)).toContainText("Export the chat again");
  }
});

test("a zip without a chat says so", async ({ page }) => {
  await page.goto("/");
  await input(page).setInputFiles({
    name: "Photos.zip",
    mimeType: "application/zip",
    buffer: await zipped("IMG_1.jpg", FILES.photo.buffer),
  });
  await expect(problem(page)).toContainText("There's no chat in this ZIP");
});
