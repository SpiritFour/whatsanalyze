/**
 * Signal's export (utils/messengers/signal.js): every chat on the phone in
 * one folder, so each upload surface asks which chat to open.
 * The fixture is made up from start to finish.
 */
const fs = require("fs");
const path = require("path");
const JSZip = require("jszip");
const { expect, expectAnalysis, test } = require("./fixtures");

// The export the importer suite checks (tests/fixtures/importers/signal).
const EXPORT = path.join(
  __dirname,
  "../fixtures/importers/signal/android-all-chats/export",
);
const filesOf = (dir, prefix = "") =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? filesOf(path.join(dir, entry.name), `${prefix}${entry.name}/`)
        : [`${prefix}${entry.name}`],
    );
const MAIN_JSONL = fs.readFileSync(path.join(EXPORT, "main.jsonl"));

/** The export folder, zipped the way a phone's Files app does it. */
async function signalZip() {
  const zip = new JSZip();
  const folder = zip.folder("signal-export-2026-03-10");
  for (const name of filesOf(EXPORT)) {
    folder.file(name, fs.readFileSync(path.join(EXPORT, name)));
  }
  return {
    name: "signal-export-2026-03-10.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
}

const chooser = (page) => page.getByRole("dialog", { name: "Which chat?" });

test.describe("a Signal export", () => {
  test("asks which chat to open on the home page @mobile @ios", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(await signalZip());

    const dialog = chooser(page);
    await expect(dialog).toBeVisible();
    // Signal's own announcements are nobody's chat.
    await expect(dialog.getByRole("button", { name: /Signal/ })).toHaveCount(0);
    await expect(
      dialog.getByRole("button", { name: /Emma Kessler.*16 messages/ }),
    ).toBeVisible();
    await dialog.getByRole("button", { name: /Hiking crew/ }).click();

    await expect(dialog).toBeHidden();
    await expectAnalysis(page);
    await expect(page.getByText("Noah").first()).toBeVisible();
  });

  test("includes both files from one Signal message in court evidence", async ({
    page,
  }) => {
    await page.goto("/tools/court-evidence");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await signalZip());
    await chooser(page)
      .getByRole("button", { name: /Emma Kessler/ })
      .click();

    // The photo and video share one message. The other included files are
    // the voice note, sticker and PDF. The GIF was never downloaded.
    await expect(page.getByText("5 of 6 media files included")).toBeVisible();

    // The tab only keeps media for the selection. Verify the cached bytes,
    // then reload and ensure the exhibits return without another picker.
    const cached = await page.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const db = indexedDB.open("whatsanalyze_upload");
          db.onerror = () => reject(db.error);
          db.onsuccess = () => {
            const request = db.result
              .transaction("files")
              .objectStore("files")
              .get("export");
            request.onerror = () => reject(request.error);
            request.onsuccess = () => {
              const { file, selection } = request.result ?? {};
              db.result.close();
              resolve({
                hasArchive: !!file,
                count: selection?.attachments.length,
                fingerprint: selection?.source.sha256,
              });
            };
          };
        }),
    );
    expect(cached).toEqual({
      hasArchive: false,
      count: 5,
      fingerprint: expect.stringMatching(/^[a-f0-9]{64}$/),
    });
    await page.reload();
    await expect(page.getByText("5 of 6 media files included")).toBeVisible();
    await expect(chooser(page)).toHaveCount(0);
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
