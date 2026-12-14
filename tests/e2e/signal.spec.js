/**
 * Signal's export (utils/messengers/signal.js): every chat on the phone in
 * one folder, so each upload surface asks which chat to open.
 * The fixture is made up from start to finish.
 */
const fs = require("fs");
const path = require("path");
const JSZip = require("jszip");
const { expect, expectAnalysis, expectAsked, test } = require("./fixtures");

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

  for (const entry of ["Ask AI", "results lens"]) {
    test(`keeps the Signal chat when continuing to AI from ${entry}`, async ({
      page,
    }) => {
      await page.goto("/signal-chat-analyzer/");
      await page.locator("#uploadmytextfile").setInputFiles(await signalZip());
      await chooser(page)
        .getByRole("button", { name: /Emma Kessler/ })
        .click();
      await expectAnalysis(page);

      if (entry === "results lens") {
        await page
          .getByRole("button", { name: "Always texting first?" })
          .click();
      }
      const question =
        entry === "Ask AI"
          ? "Who puts more effort into this chat?"
          : "Ask who puts in more effort";
      await page.getByRole("link", { name: question }).click();
      await expect(page).toHaveURL(/ai-chat-analyzer.*messenger=signal/);
      await expect(
        page.getByRole("heading", { name: "AI Signal Chat Analyzer" }),
      ).toBeVisible();
      await expect(page.locator(".file-name")).toContainText(
        /Emma Kessler|signal-export/,
      );
      await expectAsked(page, "Who puts more effort into this chat?");
      await page
        .getByRole("button", { name: "Change the question or add context" })
        .click();
      await expect(
        page
          .locator("#ai-choose")
          .getByRole("button", { name: "Emma Kessler" }),
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Detailed Signal export guide/ }),
      ).toHaveAttribute("href", "/how-to-export-your-signal-chat/");

      if (entry === "Ask AI") {
        await page.reload();
        await expect(
          page.getByRole("heading", { name: "AI Signal Chat Analyzer" }),
        ).toBeVisible();
        await page
          .getByRole("button", { name: "Change the question or add context" })
          .click();
        await expect(
          page
            .locator("#ai-choose")
            .getByRole("button", { name: "Emma Kessler" }),
        ).toBeVisible();
      }
    });
  }

  test("opens Signal statistics from the export guide @mobile", async ({
    page,
  }) => {
    await page.goto("/how-to-export-your-signal-chat/");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await signalZip());
    await chooser(page)
      .getByRole("button", { name: /Emma Kessler/ })
      .click();
    const card = page.getByRole("link", { name: /Chat statistics/ });
    await expect(card).toContainText("Continue with this chat");
    await card.click();
    await expect(page).toHaveURL(/signal-chat-analyzer\/#results$/);
    await expect(
      page.getByRole("heading", { name: "Signal Chat Analyzer" }),
    ).toBeVisible();
    await expectAnalysis(page);
  });

  test("opens Wrapped from main.jsonl alone and keeps the entry point", async ({
    page,
  }) => {
    await page.goto("/wrapped/?messenger=signal");
    await page.locator("#dropzone-file").setInputFiles({
      name: "main.jsonl",
      mimeType: "application/octet-stream",
      buffer: MAIN_JSONL,
    });
    await chooser(page)
      .getByRole("button", { name: /Emma Kessler/ })
      .click();
    await expect(page).toHaveURL(/wrapped\/results\/?\?messenger=signal/);

    const again = page.getByRole("button", { name: "Analyze another chat" });
    const story = page.locator(".story-progress + div");
    await expect(story).toBeVisible();
    for (let slide = 0; slide < 25 && !(await again.isVisible()); slide++) {
      const box = await story.boundingBox();
      await page.mouse.click(box.x + box.width - 10, box.y + box.height / 2);
    }
    await expect(again).toBeVisible();
    await expect(page.getByTestId("ai-year")).toHaveAttribute(
      "href",
      /messenger=signal/,
    );
    const box = await again.boundingBox();
    await again.click({ position: { x: 12, y: box.height / 2 } });
    await expect(page).toHaveURL(/wrapped\/?\?messenger=signal/);
    await expect(page.locator("h1")).toContainText("Signal");
  });
});
