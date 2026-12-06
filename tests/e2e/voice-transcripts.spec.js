/**
 * Voice messages as text in the chat PDF (Pro). The speech model is a 77 MB
 * download that has no place in CI, so its worker is swapped for one that
 * answers the same messages; everything around it is real: the card, the
 * prompt, decoding the Opus file on the page, the progress, the preview and
 * the PDF. utils/transcribe/voiceTranscripts.ts has the model itself.
 */
const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const {
  STRIPE_CHECKOUT,
  activeSubscription,
  expect,
  expectAnalysis,
  paidSession,
  stubStripeCheckout,
  stubCallable,
  test,
} = require("./fixtures");

const TONE = fs.readFileSync(path.join(__dirname, "../fixtures/tone.opus"));
const SIGNAL_EXPORT = path.join(
  __dirname,
  "../fixtures/importers/signal/android-all-chats/export",
);

/** Says how many samples it was sent: 16 000 for a second at 16 kHz. */
const FAKE_WORKER = `
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
self.onmessage = async ({ data }) => {
  if (data.type === "load") {
    for (const loaded of [25, 50, 100]) {
      self.postMessage({ type: "download", loaded, total: 100 });
      await wait(150);
    }
    self.postMessage({ type: "ready" });
  } else if (data.type === "transcribe") {
    await wait(300);
    self.postMessage({
      type: "result",
      id: data.id,
      text: "Heard " + data.audio.length + " samples",
      language: data.language || "en",
    });
  }
};`;

const fakeModel = (page) =>
  page.route(/voice\.worker-[^/]*\.js$/, (route) =>
    route.fulfill({ contentType: "text/javascript", body: FAKE_WORKER }),
  );

const voiceChat = async () => {
  const zip = new JSZip();
  zip.file(
    "_chat.txt",
    [
      "[28.11.26, 15:18:02] Tom Weber: Hast du kurz Zeit?",
      "[28.11.26, 15:20:54] Mara Brandl: ‎<Anhang: 00000008-AUDIO-2026-11-28-15-20-54.opus>",
      "[28.11.26, 15:21:30] Tom Weber: ‎<Anhang: 00000009-AUDIO-2026-11-28-15-21-30.opus>",
    ].join("\n"),
  );
  zip.file("00000008-AUDIO-2026-11-28-15-20-54.opus", TONE);
  zip.file("00000009-AUDIO-2026-11-28-15-21-30.opus", TONE);
  return {
    name: "voice.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
};

async function signalVoiceChat() {
  const zip = new JSZip();
  const tone = fs.readFileSync(path.join(__dirname, "../fixtures/tone.aac"));
  const hash = Buffer.alloc(32, 1);
  const fileName = hash.toString("hex");
  const lines = fs
    .readFileSync(path.join(SIGNAL_EXPORT, "main.jsonl"), "utf8")
    .trim()
    .split("\n")
    .map((line) => {
      const row = JSON.parse(line);
      const files = row.chatItem?.standardMessage?.attachments;
      const voiceIndex =
        files?.findIndex(({ flag }) => flag === "VOICE_MESSAGE") ?? -1;
      if (voiceIndex >= 0) {
        const [voice] = files.splice(voiceIndex, 1);
        voice.pointer.locatorInfo = {
          plaintextHash: hash.toString("base64"),
          size: tone.length,
        };
        files.push(
          {
            pointer: { fileName: "first.pdf", contentType: "application/pdf" },
          },
          voice,
        );
        return JSON.stringify(row);
      }
      return line;
    });
  zip.file("main.jsonl", lines.join("\n"));
  zip.file(`files/01/${fileName}`, tone);
  return {
    name: "signal-voice.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
}

const openTool = async (page) => {
  await page.goto("/tools/whatsapp-to-pdf");
  await page
    .locator("#dropzone-slot input[type=file]")
    .setInputFiles(await voiceChat());
  await expect(page.locator("#chat-pdf-tool")).toBeVisible();
  // Charts have nothing to do with this; they only slow the PDF down.
  await page.locator('[data-controls="content"]').click();
  await page.locator('input[name="chat-analysis"]').uncheck();
};

const subscribe = async (page) => {
  await stubCallable(page, "verifySubscription", activeSubscription());
  await page.goto("/subscribe?email=test@example.com&token=sub_test123");
  await expect(
    page.getByRole("heading", { name: /your subscription is active/i }),
  ).toBeVisible();
};

test.describe("voice messages as text", () => {
  test("are offered as Pro, and lead to the paywall", async ({ page }) => {
    await openTool(page);
    const card = page.locator("[data-voice-transcripts]");
    await expect(card).toContainText("2 voice messages");
    await expect(card).toContainText("77 MB");
    await expect(card).toContainText("Pro");
    await expect(card.locator("[data-voice-start]")).toHaveCount(0);

    await card.locator("[data-voice-unlock]").click();
    await expect(page.locator("[data-pdf-subscribe]")).toBeVisible();
  });

  test("are asked about, transcribed with progress, and printed", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await fakeModel(page);
    await subscribe(page);
    await openTool(page);

    await page.getByRole("button", { name: "Download now" }).click();
    const prompt = page.locator("[data-voice-prompt]");
    await expect(prompt).toContainText("2 voice messages");
    await expect(prompt).toContainText("77 MB");
    // the length of the audio, measured from the files
    await expect(prompt).toContainText("2 s of audio");

    const downloadPromise = page.waitForEvent("download");
    await prompt.locator("[data-voice-prompt-yes]").click();

    const progress = page.locator("[data-voice-progress]");
    await expect(progress).toContainText(
      /Downloading the speech model|Starting/,
    );
    await expect(progress).toContainText(/Transcribing voice message \d of 2/);
    await expect(progress.getByRole("progressbar")).toBeVisible();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
    await expect(page.locator("[data-voice-done]")).toContainText(
      "2 of 2 voice messages transcribed",
    );

    // Decoded on the page at 16 kHz: a second of audio is 16 000 samples,
    // give or take the codec's padding.
    const transcripts = page.locator(".chat-preview .cv-voice-transcript");
    await expect(transcripts).toHaveCount(2);
    await expect(transcripts.first()).toHaveText(/^Heard 1[56]\d{3} samples$/);

    // Done once: the next download does not ask again.
    const again = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download now" }).click();
    await again;
    await expect(prompt).toHaveCount(0);
  });

  test("restarts a crashed worker and retries an empty result", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const BrowserWorker = window.Worker;
      let crashed = false;
      window.Worker = class extends BrowserWorker {
        constructor(url, options) {
          if (!crashed && /voice\.worker-[^/]*\.js$/.test(String(url))) {
            crashed = true;
            const brokenWorker = URL.createObjectURL(
              new Blob(
                ['throw new Error("Simulated worker startup failure");'],
                {
                  type: "text/javascript",
                },
              ),
            );
            super(brokenWorker, options);
            return;
          }
          super(url, options);
        }
      };
    });
    const retryWorker =
      "let requests = 0;\n" +
      FAKE_WORKER.replace(
        'text: "Heard " + data.audio.length + " samples",',
        'text: requests++ === 0 ? "   " : "Heard " + data.audio.length + " samples",',
      );
    await page.route(/voice\.worker-[^/]*\.js$/, (route) =>
      route.fulfill({ contentType: "text/javascript", body: retryWorker }),
    );
    await subscribe(page);
    await openTool(page);
    const card = page.locator("[data-voice-transcripts]");
    const start = card.locator("[data-voice-start]");
    await start.click();
    await expect(card).toContainText("The transcription stopped unexpectedly");
    await expect(card).toContainText("77 MB");

    await start.click();
    await expect(card).toContainText("1 of 2 voice messages transcribed");
    await expect(card).toContainText("1 without a transcript");
    await expect(
      page.locator(".chat-preview .cv-voice-transcript"),
    ).toHaveCount(1);

    await start.click();
    await expect(card).toContainText("2 of 2 voice messages transcribed");
    await expect(
      page.locator(".chat-preview .cv-voice-transcript"),
    ).toHaveCount(2);
  });

  test("decodes a Signal AAC voice note after another attachment", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await fakeModel(page);
    await subscribe(page);
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(await signalVoiceChat());
    await page
      .getByRole("dialog", { name: "Which chat?" })
      .getByRole("button", { name: /Emma Kessler/ })
      .click();
    await expect(page.locator(".chat-preview .cv-voice")).toHaveCount(1);
    const card = page.locator("[data-voice-transcripts]");
    await card.locator("[data-voice-start]").click();
    await expect(page.locator("[data-voice-done]")).toContainText(
      "1 of 1 voice messages transcribed",
    );
    await expect(page.locator(".chat-preview .cv-voice-transcript")).toHaveText(
      /^Heard 1[567]\d{3} samples$/,
    );
  });

  test("restores Signal voice audio in the analyzer after a reload", async ({
    page,
  }) => {
    await page.goto("/");
    await page
      .locator("#uploadmytextfile")
      .setInputFiles(await signalVoiceChat());
    await page
      .getByRole("dialog", { name: "Which chat?" })
      .getByRole("button", { name: /Emma Kessler/ })
      .click();
    await expectAnalysis(page);
    const player = page.locator("#chat audio");
    await expect(player).toHaveCount(1);
    await page.reload();
    await expect(player).toHaveCount(1);
    await expect
      .poll(() => player.evaluate((audio) => audio.duration))
      .toBeGreaterThan(0);
    await expect(page.locator("[data-voice-needs-media]")).toHaveCount(0);
  });

  test("can be left out", async ({ page }) => {
    test.setTimeout(120_000);
    await fakeModel(page);
    await subscribe(page);
    await openTool(page);

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Download now" }).click();
    await page.locator("[data-voice-prompt-no]").click();
    await downloadPromise;

    await expect(page.locator("[data-voice-progress]")).toHaveCount(0);
    await expect(
      page.locator(".chat-preview .cv-voice-transcript"),
    ).toHaveCount(0);
    // Still there to do later, from the card.
    await expect(page.locator("[data-voice-start]")).toBeVisible();
  });

  test("come back with the chat after a page load", async ({ page }) => {
    // Dropped on the analyzer, then the tool opened by its address: the
    // export kept for the tab brings the audio and photos back.
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles(await voiceChat());
    await expectAnalysis(page);
    await expect(page.locator("[data-voice-transcripts]")).toBeVisible();

    await page.goto("/tools/whatsapp-to-pdf");
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    const card = page.locator("[data-voice-transcripts]");
    await expect(card.locator("[data-voice-unlock]")).toBeVisible();
    await expect(page.locator(".chat-pdf__note")).toHaveCount(0);
    await expect(
      page.locator(".chat-preview .cv-voice-meta").first(),
    ).toContainText("0:01");
  });

  test("say how to bring the audio back", async ({ page }) => {
    await openTool(page);
    // The kept export gone (another device's limits, a blocked store): the
    // chat comes back as text only.
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          const request = indexedDB.deleteDatabase("whatsanalyze_upload");
          request.onsuccess = request.onerror = request.onblocked = resolve;
        }),
    );
    await page.reload();
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    const card = page.locator("[data-voice-transcripts]");
    await expect(card).toContainText("2 voice messages");
    await expect(card.locator("[data-voice-needs-media]")).toBeVisible();
    await expect(card.locator("[data-voice-unlock]")).toHaveCount(0);
  });

  test.describe("asked for before checkout", () => {
    /** The kept export gone, as where the browser refuses to keep it. */
    const dropKeptExport = (page) =>
      page.evaluate(
        () =>
          new Promise((resolve) => {
            const request = indexedDB.deleteDatabase("whatsanalyze_upload");
            request.onsuccess = request.onerror = request.onblocked = resolve;
          }),
      );

    const expectTranscribedPdf = async (page, downloadPromise) => {
      const progress = page.locator("[data-voice-progress]");
      await expect(progress).toContainText(/Transcribing voice message/);
      const download = await downloadPromise;
      expect(download.suggestedFilename()).toMatch(/\.pdf$/);
      await expect(page.locator("[data-voice-done]")).toContainText(
        "2 of 2 voice messages transcribed",
      );
      await expect(page.locator("[data-purchase-status]")).toHaveAttribute(
        "data-stage",
        "ready",
      );
    };

    test("transcribes, then makes the PDF, for a new subscriber", async ({
      page,
    }) => {
      test.setTimeout(120_000);
      await fakeModel(page);
      await stubStripeCheckout(page);
      await stubCallable(page, "getCheckoutSession", {
        mode: "subscription",
        payment_status: "paid",
        subscription: "sub_from_voice",
        customer_details: { email: "buyer@example.com" },
      });
      await stubCallable(page, "verifySubscription", activeSubscription());

      await openTool(page);
      await page.locator("[data-voice-unlock]").click();
      // Straight to Stripe from the dialog.
      await page.locator("[data-pdf-subscribe]").click();
      await page.waitForURL(STRIPE_CHECKOUT);

      // A full page load back: the chat, photos and audio come back from
      // what the tab kept, and the transcripts go into the PDF.
      const downloadPromise = page.waitForEvent("download");
      await page.goto(
        "/subscribe?session_id=cs_test_sub&from=%2Ftools%2Fwhatsapp-to-pdf%2F",
      );
      await page.waitForURL(/\/tools\/whatsapp-to-pdf\/?$/);
      await expectTranscribedPdf(page, downloadPromise);
      await expect(
        page.locator(".chat-preview .cv-voice-transcript"),
      ).toHaveCount(2);
    });

    test("transcribes, then makes the PDF, for a single purchase", async ({
      page,
    }) => {
      test.setTimeout(120_000);
      await fakeModel(page);
      await stubStripeCheckout(page);
      await stubCallable(page, "getCheckoutSession", paidSession);

      // On the analyzer, which also has to get the audio back after Stripe.
      await page.goto("/");
      await page.locator("#uploadmytextfile").setInputFiles(await voiceChat());
      await expectAnalysis(page);
      await page.locator("[data-voice-unlock]").click();
      await page.getByRole("button", { name: "Buy Now" }).click();
      await page.waitForURL(STRIPE_CHECKOUT);

      const downloadPromise = page.waitForEvent("download");
      await page.goto("/?session_id=cs_test_paid&payment_success=true");
      await expectTranscribedPdf(page, downloadPromise);
      const transcripts = page.locator("#chat [data-chat-voice-transcript]");
      await expect(transcripts).toHaveCount(2);
      for (const transcript of await transcripts.all()) {
        await expect(transcript).toHaveCSS("color", "rgb(255, 255, 255)");
        await expect(transcript).toHaveCSS(
          "border-left-color",
          "rgb(255, 255, 255)",
        );
      }
      await expect(transcripts.first()).toHaveText(
        /^Heard 1[56]\d{3} samples$/,
      );
      await page.reload();
      await expect(transcripts).toHaveCount(2);
    });

    test("waits for the export when the audio did not come back", async ({
      page,
    }) => {
      test.setTimeout(120_000);
      await fakeModel(page);
      await stubStripeCheckout(page);
      await stubCallable(page, "getCheckoutSession", paidSession);
      const downloads = [];
      page.on("download", (download) => downloads.push(download));

      await openTool(page);
      await page.locator("[data-voice-unlock]").click();
      await page.getByRole("button", { name: "Buy Now" }).click();
      await page.waitForURL(STRIPE_CHECKOUT);
      await page.goto("/");
      await dropKeptExport(page);

      await page.goto(
        "/tools/whatsapp-to-pdf?session_id=cs_test_paid&payment_success=true",
      );
      const status = page.locator("[data-purchase-status]");
      await expect(status).toHaveAttribute("data-stage", "media");
      await expect(status).toContainText("Drop the export");
      await expect(page.locator("[data-voice-needs-media]")).toBeVisible();
      expect(downloads).toHaveLength(0);

      const downloadPromise = page.waitForEvent("download");
      await page
        .locator("#dropzone-slot input[type=file]")
        .setInputFiles(await voiceChat());
      await expectTranscribedPdf(page, downloadPromise);
    });
  });
});
