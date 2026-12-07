const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const {
  activeSubscription,
  expect,
  stubCallable,
  test,
} = require("./fixtures");

const messengers = [
  {
    key: "facebook-messenger",
    badge: "Messenger",
    activity: "your_facebook_activity",
    title: "Facebook Messenger Chat Analyzer",
    audioHeading: "Include and transcribe Messenger audio",
  },
  {
    key: "instagram",
    badge: "Instagram",
    activity: "your_instagram_activity",
    title: "Instagram DM Analyzer",
    audioHeading: "Include and transcribe Instagram voice messages",
  },
];
const message = (sender_name, timestamp_ms, extra) => ({
  sender_name,
  timestamp_ms,
  ...extra,
});
const thread = (title, messages) => ({
  title,
  participants: [{ name: "Renée" }, { name: "Jo" }],
  messages,
});

async function messengerZip(activity) {
  const folder = `${activity}/messages/inbox/plans_1`;
  const voice = `${folder}/audio/note.mp4`;
  const photo = `${folder}/photos/photo.png`;
  const zip = new JSZip();
  zip.file(
    `Messenger export/${folder}/message_1.json`,
    JSON.stringify(
      thread("Weekend plans", [
        message("Jo", 1796126520000, { audio_files: [{ uri: voice }] }),
        message("RenÃ©e", 1796126460000, {
          content: "See you soon",
          photos: [{ uri: photo }],
        }),
      ]),
    ),
  );
  zip.file(
    `Messenger export/${folder}/message_2.json`,
    JSON.stringify(
      thread("Weekend plans", [
        message("Jo", 1796126400000, { content: "First message" }),
      ]),
    ),
  );
  zip.file(
    `Messenger export/${activity}/messages/inbox/other_1/message_1.json`,
    JSON.stringify(
      thread("Other chat", [
        message("Jo", 1796126400000, { content: "Other private conversation" }),
      ]),
    ),
  );
  zip.file(
    `Messenger export/${voice}`,
    fs.readFileSync(path.join(__dirname, "../fixtures/messenger-voice.mp4")),
  );
  zip.file(
    `Messenger export/${photo}`,
    Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j27sAAAAASUVORK5CYII=",
      "base64",
    ),
  );
  return {
    name: "messenger.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
    }),
  };
}

for (const { key, badge, activity, title, audioHeading } of messengers) {
  test(`the ${key} analyzer points HTML users to the JSON export`, async ({
    page,
  }) => {
    await page.goto(`/${key}-chat-analyzer/`);
    await expect(
      page.getByRole("heading", {
        name: title,
        exact: true,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: audioHeading,
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: badge, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "message_1.html",
      mimeType: "text/html",
      buffer: Buffer.from("<!doctype html>"),
    });
    await expect(
      page.getByText(/select JSON when requesting your export/),
    ).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/${key}-chat-analyzer/$`));

    await page.goto("/wrapped/");
    await page.locator("#dropzone-file").setInputFiles({
      name: "message_1.html",
      mimeType: "text/html",
      buffer: Buffer.from("<!doctype html>"),
    });
    await expect(
      page
        .getByRole("alert")
        .filter({ hasText: /select JSON when requesting your export/ }),
    ).toBeVisible();
  });

  test(`plays and transcribes MP4 voice audio from the chosen ${key} chat`, async ({
    hasTouch,
    page,
  }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());
    await page.route(/voice\.worker-[^/]*\.js$/, (route) =>
      route.fulfill({
        contentType: "text/javascript",
        body: `self.onmessage = ({ data }) => {
      if (data.type === "load") self.postMessage({ type: "ready" });
      if (data.type === "transcribe") self.postMessage({ type: "result", id: data.id, text: "Heard " + data.audio.length + " samples" });
    };`,
      }),
    );
    await page.goto("/subscribe?email=test@example.com&token=sub_test123");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    await page.goto(`/${key}-chat-analyzer/`);
    await page
      .locator("#uploadmytextfile")
      .setInputFiles(await messengerZip(activity));
    await page
      .getByRole("dialog", { name: "Which chat?" })
      .getByRole("button", { name: /Weekend plans/ })
      .click();
    const analyzer = page.locator("#chat");
    await expect(analyzer).toContainText("First message");
    await expect(analyzer).toContainText("Renée");
    await expect(analyzer).not.toContainText("Other private conversation");
    await expect(analyzer).toContainText("See you soon");
    await expect(analyzer).not.toContainText("photos/photo.png");
    await expect
      .poll(() =>
        analyzer
          .locator('img[src^="blob:"]')
          .first()
          .evaluate((img) => img.naturalWidth),
      )
      .toBe(1);
    const audio = analyzer.locator("audio");
    await expect(audio).toBeVisible();
    await expect
      .poll(() => audio.evaluate((element) => element.duration))
      .toBeGreaterThan(0.9);

    await page.goto("/tools/whatsapp-to-pdf/");
    await expect(page.locator(".chat-preview .cv-voice")).toHaveCount(1);
    await expect(page.getByRole("dialog", { name: "Which chat?" })).toHaveCount(
      0,
    );
    const start = page.locator("[data-voice-start]");
    await start.scrollIntoViewIfNeeded();
    if (hasTouch) await start.tap();
    else await start.click();
    const transcript = page.locator(".chat-preview .cv-voice-transcript");
    await expect(transcript).toHaveText(/^Heard 1[567]\d{3} samples$/);
    await page.reload();
    await expect(transcript).toHaveCount(1);
  });
}

test("opens the selected Instagram conversation in Wrapped", async ({
  page,
}) => {
  await page.goto("/wrapped/");
  await page
    .locator("#dropzone-file")
    .setInputFiles(await messengerZip("your_instagram_activity"));
  await page
    .getByRole("dialog", { name: "Which chat?" })
    .getByRole("button", { name: /Weekend plans/ })
    .click();
  await page.waitForURL(/wrapped\/results/);
});
