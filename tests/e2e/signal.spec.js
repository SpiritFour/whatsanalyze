/**
 * Signal's export (utils/messengers/signal.js): every chat on the phone in
 * one folder, so each upload surface asks which chat to open.
 * The fixture is made up from start to finish.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const JSZip = require("jszip");
const { expect, expectAnalysis, test } = require("./fixtures");

const MAIN_JSONL = fs.readFileSync(
  path.join(__dirname, "../fixtures/signal/main.jsonl"),
);
// The photo Emma sent, under the name Signal gives it: its SHA-256.
const PHOTO_HASH = crypto.createHash("sha256").update("photo").digest("hex");

/** The export folder, zipped the way a phone's Files app does it. */
async function signalZip() {
  const zip = new JSZip();
  const folder = zip.folder("signal-export-2026-03-15");
  folder.file("metadata.json", '{"version":1}');
  folder.file("main.jsonl", MAIN_JSONL);
  folder.file(
    `files/${PHOTO_HASH.slice(0, 2)}/${PHOTO_HASH}.jpg`,
    Buffer.from([0xff, 0xd8, 0xff, 0xe0]),
  );
  return {
    name: "signal-export-2026-03-15.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
}

const chooser = (page) => page.getByRole("dialog", { name: "Which chat?" });

test.describe("a Signal export", () => {
  test("asks which chat to open on the home page", async ({ page }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(await signalZip());

    const dialog = chooser(page);
    await expect(dialog).toBeVisible();
    // Signal's own announcements are nobody's chat.
    await expect(dialog.getByRole("button", { name: /Signal/ })).toHaveCount(0);
    await expect(
      dialog.getByRole("button", { name: /Emma Kessler.*8 messages/ }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: /Hiking crew/ }).click();

    await expect(dialog).toBeHidden();
    await expectAnalysis(page);
    await expect(page.getByText("Noah").first()).toBeVisible();
  });

  test("finds the media that came along, by its hash", async ({ page }) => {
    await page.goto("/tools/court-evidence");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await signalZip());
    await chooser(page)
      .getByRole("button", { name: /Emma Kessler/ })
      .click();

    // The photo is in the zip; the voice note and the sticker are not.
    await expect(page.getByText("1 of 3 media files included")).toBeVisible();
  });

  test("closing the question opens nothing and says nothing", async ({
    page,
  }) => {
    await page.goto("/tools/chat-heatmap");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await signalZip());
    await chooser(page).getByRole("button", { name: "Close" }).click();

    await expect(chooser(page)).toBeHidden();
    await expect(page.getByRole("alert")).toHaveCount(0);
    await expect(
      page.locator("#dropzone-slot input[type=file]"),
    ).toBeAttached();
  });

  test("opens Wrapped from main.jsonl alone", async ({ page }) => {
    await page.goto("/wrapped");
    await page.locator("#dropzone-file").setInputFiles({
      name: "main.jsonl",
      mimeType: "application/octet-stream",
      buffer: MAIN_JSONL,
    });
    await chooser(page)
      .getByRole("button", { name: /Emma Kessler/ })
      .click();
    await page.waitForURL(/wrapped\/results/);
  });
});
