const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const { test, expect } = require("./fixtures");

const note = "chats/chat_01/voice_messages/note.ogg";
const audio = "chats/chat_01/files/music.ogg";
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAH0lEQVR4nGO4o2FDFcQwatCoQaMGjRo0atCoQQNvEAC/R9AfJCCrhAAAAABJRU5ErkJggg==",
  "base64",
);

const message = (from, time, extra) => ({
  type: "message",
  from,
  date_unixtime: String(time),
  text: "",
  ...extra,
});

async function telegramZip() {
  const archive = new JSZip();
  const zip = archive.folder("Telegram export");
  const photo = "chats/chat_01/photos/trail.png";
  const otherPhoto = "chats/chat_02/photos/trail.png";
  zip.file(
    "result.json",
    JSON.stringify({
      chats: {
        list: [
          {
            id: 1,
            name: "Trail group",
            type: "private_supergroup",
            messages: [
              message("Mia", 1764590400, { text: "Meet at noon" }),
              message("Noah", 1764590460, { photo, text: "The route map" }),
              message("Mia", 1764590520, {
                file: note,
                media_type: "voice_message",
              }),
              message("Noah", 1764590580, {
                file: audio,
                media_type: "audio_file",
              }),
            ],
          },
          {
            id: 2,
            name: "Other conversation",
            type: "personal_chat",
            messages: [
              message("Eve", 1764590400, {
                text: "Private other chat",
                photo: otherPhoto,
              }),
            ],
          },
        ],
      },
    }),
  );
  zip.file(photo, png);
  zip.file(otherPhoto, "other chat attachment");
  const tone = fs.readFileSync(path.join(__dirname, "../fixtures/tone.opus"));
  zip.file(note, tone);
  zip.file(audio, tone);
  return {
    name: "telegram.zip",
    mimeType: "application/zip",
    buffer: await archive.generateAsync({ type: "nodebuffer" }),
  };
}

test("the Telegram landing page analyzes JSON exports directly", async ({
  page,
}) => {
  await page.goto("/telegram-chat-analyzer/");
  await expect(
    page.getByRole("heading", { name: "Telegram Chat Analyzer", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Telegram", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#uploadmytextfile")).toBeAttached();
  await page.locator("#uploadmytextfile").setInputFiles({
    name: "messages.html",
    mimeType: "text/html",
    buffer: Buffer.from("<!doctype html><title>Exported Data</title>"),
  });
  await expect(page.getByText(/Choose Machine-readable JSON/)).toBeVisible();
  await page.locator("#uploadmytextfile").setInputFiles({
    name: "result.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        type: "personal_chat",
        name: "Weekend plans",
        messages: [
          message("Mia", 1796126400, { text: "Sunday works for me" }),
          message("Noah", 1796126460, { text: "See you then!" }),
        ],
      }),
    ),
  });
  await expect(page.locator("#chat")).toContainText("Sunday works for me");
  await expect(page).toHaveURL(/\/telegram-chat-analyzer\/$/);

  await page
    .locator(".landing-hero")
    .getByRole("link", { name: "Detailed Telegram export guide" })
    .click();
  await expect(page).toHaveURL("/how-to-export-your-telegram-chat/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "How to export a Telegram chat",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "How to export a Telegram chat as JSON",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Chat statistics/ }),
  ).toHaveAttribute("href", "/telegram-chat-analyzer/#results");
});

test("imports only the selected Telegram chat and restores its PDF preview media", async ({
  page,
}) => {
  await page.goto("/tools/whatsapp-to-pdf/");
  await page
    .locator("#dropzone-slot input[type=file]")
    .setInputFiles(await telegramZip());
  await page
    .getByRole("dialog", { name: "Which chat?" })
    .getByRole("button", { name: /Trail group/ })
    .click();
  const preview = page.locator(".chat-preview");
  await expect(preview).toContainText("Meet at noon");
  await expect(preview).not.toContainText("Private other chat");
  await expect(preview.locator(".cv-media img")).toHaveCount(1);
  await expect(preview).toContainText("The route map");
  await expect(preview).not.toContainText("photos/trail.png");
  await expect(preview.locator(".cv-voice")).toHaveCount(1);
  await expect(preview.locator(".cv-voice-meta")).toContainText("0:01");

  const paths = await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const request = indexedDB.open("whatsanalyze_upload");
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const read = db
            .transaction("files")
            .objectStore("files")
            .get("export");
          read.onerror = () => reject(read.error);
          read.onsuccess = () => {
            const result = read.result?.selection?.attachments.map(
              (file) => file.name,
            );
            db.close();
            resolve(result);
          };
        };
      }),
  );
  expect(paths).toEqual(["chats/chat_01/photos/trail.png", note, audio]);

  await page.reload();
  await expect(preview.locator(".cv-media img")).toHaveCount(1);
  await expect(preview.locator(".cv-voice")).toHaveCount(1);
  await expect(page.getByRole("dialog", { name: "Which chat?" })).toHaveCount(
    0,
  );
});

test("opens a Telegram Desktop JSON chat in Wrapped", async ({ page }) => {
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles({
    name: "result.json",
    mimeType: "application/json",
    buffer: Buffer.from(
      JSON.stringify({
        type: "personal_chat",
        name: "Trail plans",
        messages: [
          message("Mia", 1796126400, { text: "Meet at noon" }),
          message("Noah", 1796126460, { text: "See you soon!" }),
        ],
      }),
    ),
  });
  await page.waitForURL(/wrapped\/results/);
});
