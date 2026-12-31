/**
 * The chat viewer (pages/tools/chat-viewer.vue): an export opened, read,
 * searched, filtered and jumped through, on the device alone.
 */
const fs = require("node:fs");
const path = require("node:path");
const JSZip = require("jszip");
const { EXAMPLE_CHAT, expect, gaEvents, test } = require("./fixtures");

const FIXTURES = path.join(__dirname, "../fixtures");
const TONE = fs.readFileSync(path.join(FIXTURES, "tone.opus"));
/** A 24 × 24 photo. */
const PHOTO = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAJUlEQVR42mNkYPjPQA3AxEAlMGrQqEGjBo0aNGrQqEGjBo0aNGoQAE0KAi8a1W5vAAAAAElFTkSuQmCC",
  "base64",
);

const messages = (page) => page.getByTestId("viewer-messages");
const open = async (page, file, url = "/tools/chat-viewer/") => {
  await page.goto(url);
  await page.locator("#dropzone-slot input[type=file]").setInputFiles(file);
  // The page scrolls to the chat by itself; a click on the way would stop it.
  await expect(messages(page)).toBeInViewport({ ratio: 0.9 });
};
const search = (page, text) => page.getByTestId("viewer-search").fill(text);
const current = (page) => messages(page).locator("article[aria-current=true]");

const textFile = (lines, name = "WhatsApp Chat with Ben.txt") => ({
  name,
  mimeType: "text/plain",
  buffer: Buffer.from(lines.join("\n")),
});

/** Years of made-up messages, far more than the page may hold at once. */
const longChat = (count) =>
  textFile(
    Array.from({ length: count }, (_, i) => {
      const day = new Date(Date.UTC(2021, 0, 1 + Math.floor(i / 12), 12));
      const date = `${day.getUTCDate()}/${day.getUTCMonth() + 1}/${day.getUTCFullYear()}`;
      const words = i % 1000 === 500 ? "the address is Mill Lane 4" : "well ";
      return `${date}, 12:${String(i % 60).padStart(2, "0")} - ${i % 3 ? "Anna" : "Ben"}: ${words.repeat(1 + (i % 7))} no. ${i}`;
    }),
  );

const mediaChat = async () => {
  const zip = new JSZip();
  zip.file(
    "_chat.txt",
    [
      "[28.11.26, 15:18:02] Tom Weber: Hast du kurz Zeit?",
      "[28.11.26, 15:19:10] Mara Brandl: \u200e<Anhang: 00000007-PHOTO-2026-11-28-15-19-10.png>",
      "[28.11.26, 15:20:54] Mara Brandl: \u200e<Anhang: 00000008-AUDIO-2026-11-28-15-20-54.opus>",
      "[29.11.26, 09:21:30] Tom Weber: \u200e<Anhang: 00000009-Mietvertrag.pdf>",
    ].join("\n"),
  );
  zip.file("00000007-PHOTO-2026-11-28-15-19-10.png", PHOTO);
  zip.file("00000008-AUDIO-2026-11-28-15-20-54.opus", TONE);
  zip.file("00000009-Mietvertrag.pdf", "%PDF-1.4");
  return {
    name: "chat.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
};

test("opens an upload, finds a message and jumps to it @mobile @ios", async ({
  page,
  isMobile,
}) => {
  await open(page, EXAMPLE_CHAT);
  await expect(messages(page)).toContainText("Send Adrian my number as well");
  await expect(messages(page).getByRole("heading").first()).toContainText(
    "2019",
  );

  await search(page, "PICTURES");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 2");
  await expect(current(page)).toBeInViewport();
  await expect(current(page).locator("mark")).toHaveText("pictures");
  await page.getByTestId("viewer-next").click();
  await expect(page.getByTestId("viewer-hits")).toHaveText("2 of 2");
  await expect(current(page)).toContainText("Or Thursday?");
  await expect(current(page)).toBeInViewport();

  // The list: beside the chat, or over it on a phone.
  if (isMobile) await page.getByTestId("viewer-list-toggle").click();
  const rows = page.getByTestId("viewer-results").getByRole("button");
  await expect(rows).toHaveCount(2);
  await rows.first().click();
  await expect(current(page)).toContainText("cool pictures");
  await expect(current(page)).toBeInViewport();
});

test("holds only part of a long chat, and still finds and jumps @mobile @ios", async ({
  page,
}) => {
  await open(page, longChat(12_000));
  const rows = messages(page).getByRole("listitem");
  await expect(rows.first()).toBeVisible();
  expect(await rows.count()).toBeLessThan(80);

  await search(page, "mill lane");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 12");
  await page.getByTestId("viewer-previous").click();
  await expect(page.getByTestId("viewer-hits")).toHaveText("12 of 12");
  await expect(current(page)).toContainText("no. 11500");
  await expect(current(page)).toBeInViewport();
  expect(await rows.count()).toBeLessThan(80);

  await page.getByTestId("viewer-jump").click();
  await page.getByTestId("viewer-date").fill("2022-02-03");
  const day = messages(page).getByText("Thu, February 3, 2022");
  await expect(day).toBeInViewport();
  await page.getByRole("button", { name: "2023", exact: true }).click();
  await expect(messages(page).getByText("January 1, 2023")).toBeInViewport();

  // Scrolling up over rows never drawn before doesn't jump about: what is
  // in view moves by as much as was scrolled.
  const moved = await messages(page).evaluate(async (list) => {
    const frame = () =>
      new Promise((resolve) => requestAnimationFrame(resolve));
    // The reader takes over from the jump, which holds its row for a moment.
    list.dispatchEvent(new WheelEvent("wheel"));
    const middle = list.getBoundingClientRect().top + 200;
    const jumps = [];
    for (let i = 0; i < 30; i++) {
      const row = [...list.querySelectorAll("[data-message]")].find(
        (el) => el.getBoundingClientRect().bottom > middle,
      );
      const before = row.getBoundingClientRect().top;
      list.scrollTop -= 90;
      await frame();
      await frame();
      if (row.isConnected)
        jumps.push(Math.abs(row.getBoundingClientRect().top - before - 90));
    }
    return Math.max(...jumps);
  });
  expect(moved).toBeLessThan(3);
});

test("filters by person, date and kind, and keeps the place when cleared @mobile", async ({
  page,
}) => {
  await open(page, EXAMPLE_CHAT);
  await page.getByTestId("viewer-filter").click();
  await page.getByTestId("viewer-person").selectOption("Jane Doe");
  await page.getByTestId("viewer-kind-links").check();
  await page.getByRole("button", { name: "Show messages" }).click();
  const authors = messages(page).locator("article h3");
  await expect(messages(page).locator("article a").first()).toBeVisible();
  expect(new Set(await authors.allTextContents())).toEqual(
    new Set(["Jane Doe"]),
  );
  await expect(page.getByTestId("viewer-count")).toContainText(
    / of \d+ messages/,
  );
  await page.getByTestId("viewer-clear-filters").click();
  await expect(messages(page)).toContainText("John Doe");

  // A period without any message
  await page.getByTestId("viewer-filter").click();
  await page.getByTestId("viewer-from").fill("2019-08-27");
  await page.getByTestId("viewer-to").fill("2019-08-28");
  await expect(page.getByTestId("viewer-nothing")).toContainText(
    "No messages match these filters",
  );
});

test("shows photos and voice messages, and says what a search can't hear @ios", async ({
  page,
}) => {
  await open(page, await mediaChat());
  const photo = messages(page).locator("img");
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((image) => image.naturalWidth))
    .toBe(24);
  await expect(messages(page).locator("audio")).toBeVisible();

  // Still there after a reload.
  await page.reload();
  await expect(photo).toBeVisible();

  await search(page, "Bahnhofstr");
  const nothing = page.getByTestId("viewer-nothing");
  await expect(nothing).toContainText("No message with “Bahnhofstr”");
  await expect(nothing).toContainText("1 voice message wasn't searched");
  // A document is found by its name.
  await search(page, "mietvertrag");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 1");
  await search(page, "");

  await page.getByTestId("viewer-filter").click();
  await page.getByTestId("viewer-kind-voice").check();
  await expect(page.getByTestId("viewer-count")).toContainText(
    "1 of 4 messages",
  );
  await expect(photo).toHaveCount(0);

  // The PDF tool opens with the same chat, nothing uploaded again.
  await page.getByTestId("viewer-pdf").click();
  await page.waitForURL(/whatsapp-to-pdf/);
  await expect(page.locator("#chat-pdf-tool")).toBeVisible();
  // And back here it is still open, photos included.
  await page.goBack();
  await expect(photo).toBeVisible();
});

test("shows what people wrote as text, whatever it looks like", async ({
  page,
}) => {
  await open(
    page,
    textFile([
      '1/2/26, 09:00 - Anna: <img src=x onerror="window.hacked=1"> hi',
      "1/2/26, 09:01 - <b>Ben</b>: javascript:alert(1) https://example.com/<script>window.hacked=1</script>",
    ]),
  );
  await search(page, "<img");
  await expect(messages(page).locator("mark")).toHaveText("<img");
  await expect(messages(page).locator("img, b, script")).toHaveCount(0);
  await expect(messages(page).locator("a")).toHaveAttribute(
    "href",
    "https://example.com/",
  );
  expect(await page.evaluate(() => window.hacked)).toBeUndefined();
});

test("works from the keyboard alone", async ({ page }) => {
  await open(page, EXAMPLE_CHAT);
  await page.getByTestId("viewer-search").focus();
  await page.keyboard.type("pictures");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 2");
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("viewer-hits")).toHaveText("2 of 2");
  await page.keyboard.press("Shift+Enter");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 2");
  await expect(current(page)).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(page.getByTestId("viewer-hits")).toHaveCount(0);
  await page.getByTestId("viewer-messages").focus();
  const top = () => messages(page).evaluate((list) => list.scrollTop);
  const before = await top();
  // Again if the list was still taking the room the results left.
  await expect(async () => {
    await page.keyboard.press("PageDown");
    await expect.poll(top, { timeout: 1000 }).toBeGreaterThan(before + 100);
  }).toPass();
});

test("tells analytics what is used, never what is in the chat", async ({
  page,
}) => {
  await open(page, EXAMPLE_CHAT);
  await search(page, "Tierpark");
  await expect(page.getByTestId("viewer-hits")).toHaveText("1 of 1");
  await page.getByTestId("viewer-next").click();
  await page.getByTestId("viewer-filter").click();
  await page.getByTestId("viewer-person").selectOption("Jane Doe");
  await page.getByTestId("viewer-from").fill("2019-09-15");
  const ours = async () =>
    (await gaEvents(page)).filter(({ name }) => /^chat_viewer_/.test(name));
  await expect
    .poll(async () => (await ours()).map(({ name }) => name))
    .toContain("chat_viewer_search");
  const events = await ours();
  expect(events).toContainEqual({
    name: "chat_viewer_search",
    params: expect.objectContaining({ outcome: "found" }),
  });
  expect(events).toContainEqual({
    name: "chat_viewer_jump",
    params: expect.objectContaining({ from: "next" }),
  });
  expect(events).toContainEqual({
    name: "chat_viewer_filter",
    params: expect.objectContaining({ mode: "person" }),
  });
  expect(JSON.stringify(await gaEvents(page))).not.toMatch(
    /tierpark|jane|2019-09-15/i,
  );
});
