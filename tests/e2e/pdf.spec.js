/**
 * The PDF export. These assertions are about the two properties the export
 * exists for and that are easy to lose silently in a refactor: the text is real
 * text rather than a picture of text, and emoji are colour artwork.
 */
const fs = require("node:fs/promises");
const path = require("node:path");
const zlib = require("node:zlib");
const JSZip = require("jszip");
const {
  EXAMPLE_CHAT,
  activeSubscription,
  analyzeChat,
  expect,
  gaEvents,
  otherChatFile,
  stubCallable,
  test,
} = require("./fixtures");

/**
 * The page content streams, inflated. Object dictionaries stay readable in the
 * raw file, but the drawing operators are Flate-compressed, so asserting on
 * them means decompressing first.
 */
const contentStreams = (pdf) => {
  let decoded = "";
  const marker = Buffer.from("stream");
  let at = pdf.indexOf(marker);

  while (at !== -1) {
    let start = at + marker.length;
    if (pdf[start] === 0x0d) start++;
    if (pdf[start] === 0x0a) start++;

    const end = pdf.indexOf(Buffer.from("endstream"), start);
    if (end === -1) break;

    try {
      decoded += zlib.inflateSync(pdf.subarray(start, end)).toString("latin1");
    } catch {
      // Not a Flate stream (or not a stream at all) — nothing to read here.
    }
    // Past the whole "endstream" keyword: it ends in "stream" itself, and
    // landing back inside it would skip the streams that follow.
    at = pdf.indexOf(marker, end + "endstream".length);
  }

  return decoded;
};

/**
 * The PDF's text as a reader copying it would get it: each font's glyph ids
 * mapped back to characters through its ToUnicode table. jsPDF writes
 * Unicode text as glyph ids (Identity-H), so the content streams alone say
 * nothing about which letters are there. Shaped text (Thai, Hindi) is drawn
 * as glyphs in a span that names its letters (ActualText), which a reader
 * copies instead; `{ actualText: false }` reads the glyphs themselves.
 */
const pdfText = (pdf, { actualText = true } = {}) => {
  const raw = pdf.toString("latin1");
  const objects = new Map();
  for (const match of raw.matchAll(/(\d+) 0 obj([\s\S]*?)endobj/g)) {
    objects.set(match[1], match[2]);
  }
  const streamOf = (body) => {
    const start = body.indexOf("stream");
    const end = body.lastIndexOf("endstream");
    if (start < 0 || end < 0) return "";
    let from = start + "stream".length;
    if (body[from] === "\r") from++;
    if (body[from] === "\n") from++;
    const bytes = Buffer.from(body.slice(from, end), "latin1");
    try {
      return zlib.inflateSync(bytes).toString("latin1");
    } catch {
      return bytes.toString("latin1");
    }
  };
  // Font resource name -> its glyph id -> character map.
  const maps = new Map();
  for (const match of raw.matchAll(/\/(F\d+) (\d+) 0 R/g)) {
    const font = objects.get(match[2]) || "";
    const toUnicode = font.match(/\/ToUnicode (\d+) 0 R/);
    if (!toUnicode) continue;
    const map = new Map();
    const cmap = streamOf(objects.get(toUnicode[1]) || "");
    for (const [, glyph, code] of cmap.matchAll(
      /<([0-9a-f]+)><([0-9a-f]+)>/gi,
    )) {
      map.set(glyph.toLowerCase(), String.fromCodePoint(parseInt(code, 16)));
    }
    maps.set(match[1], map);
  }
  let text = "";
  for (const body of objects.values()) {
    if (body.includes("/ToUnicode") || !body.includes("stream")) continue;
    let map = null;
    // Inside an ActualText span: its letters stand for the glyphs drawn.
    let span = false;
    for (const [, font, hex, actual, end] of streamOf(body).matchAll(
      /\/(F\d+) [\d.]+ Tf|<([0-9a-f]+)> Tj|\/ActualText <FEFF([0-9a-f]*)>>> BDC|(EMC)/gi,
    )) {
      if (font) map = maps.get(font) || null;
      else if (actual !== undefined && actualText) {
        span = true;
        for (let i = 0; i < actual.length; i += 4) {
          text += String.fromCharCode(parseInt(actual.slice(i, i + 4), 16));
        }
        text += " ";
      } else if (end) span = false;
      else if (hex && map && !span) {
        for (let i = 0; i < hex.length; i += 4) {
          text += map.get(hex.slice(i, i + 4).toLowerCase()) ?? "";
        }
        text += " ";
      }
    }
  }
  return text;
};

/** A 24x24 PNG, small enough to inline and real enough to decode. */
const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAIAAABvFaqvAAAAH0lEQVR4nGO4o2FDFcQwatCoQaMGjRo0atCoQQNvEAC/R9AfJCCrhAAAAABJRU5ErkJggg==";

/**
 * A zip export, the shape an attachment actually arrives in: the image is a
 * deflated entry the app has to inflate itself before it can be drawn.
 */
const zipChatWithImage = async () => {
  const zip = new JSZip();
  zip.file(
    "_chat.txt",
    [
      "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
      "1/2/21, 09:01 - John Doe: Here is the picture",
      "1/2/21, 09:02 - John Doe: IMG-0001.png (file attached)",
      "1/2/21, 09:03 - Jane Doe: Got it",
    ].join("\n"),
  );
  zip.file("IMG-0001.png", Buffer.from(PNG_BASE64, "base64"));

  return {
    name: "chat.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
    }),
  };
};

/** One message per emoji shape the acceptance criteria call out. */
const EMOJI_LINES = [
  "Single emoji: 😂 and 👍 and ❤️",
  "Skin tones: 👋🏻 👋🏼 👋🏽 👋🏾 👋🏿",
  "ZWJ families: 👨‍👩‍👧‍👦 👩‍❤️‍💋‍👨 🧑‍🤝‍🧑",
  "Professions: 👩🏽‍💻 👨🏿‍🚀 🧑‍🍳 👮🏻‍♀️",
  "Flags: 🇩🇪 🇬🇧 🇺🇸 🏳️‍🌈",
  "Mixed into text like this 🎉 right in 🥳 the middle 🍕 of a sentence",
  "Unicode text: Grüße, naïve café, Straße — em dash and ellipsis…",
];

const emojiChat = () => {
  const lines = [
    "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
  ];
  EMOJI_LINES.forEach((text, index) => {
    const author = index % 2 ? "Jane Doe" : "John Doe";
    lines.push(
      `1/${2 + index}/21, ${9 + (index % 10)}:15 - ${author}: ${text}`,
    );
  });
  // Enough messages to run onto a second page, so pagination is exercised too.
  for (let i = 0; i < 60; i++) {
    lines.push(
      `2/${1 + (i % 27)}/21, ${9 + (i % 10)}:15 - Jane Doe: filler ${i} 🎉`,
    );
  }
  return {
    name: "emoji_chat.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(lines.join("\n"), "utf-8"),
  };
};

/** Runs the full export and hands back the finished file's bytes. */
const exportPdf = async (page, file) => {
  await analyzeChat(page, file);
  return await downloadPreview(page);
};

/** Clicks the free preview button and reads the PDF it produces. */
const downloadPreview = async (page) => {
  const downloadPromise = page.waitForEvent("download");
  await page
    .getByRole("button", { name: /Download free preview PDF/i })
    .click();
  const download = await downloadPromise;

  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  return await fs.readFile(await download.path());
};

test.describe("the PDF export", () => {
  test("names the file after the chat on the cover and counts its messages like the site", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    // 536 messages, and the encryption notice nobody wrote.
    await page.goto("/");
    await analyzeChat(page);
    const downloadPromise = page.waitForEvent("download");
    await page
      .getByRole("button", { name: /Download free preview PDF/i })
      .click();
    const download = await downloadPromise;
    const text = pdfText(await fs.readFile(await download.path()));

    // The file and the chat's header name the same person.
    const [, name] = download
      .suggestedFilename()
      .match(/^WhatsAnalyze - (J\w+ Doe)\.pdf$/);
    expect(text).toMatch(new RegExp(`${name}\\s+536 messages`));
    expect(text).not.toContain("537");
    // The preview holds 100 messages besides the notice.
    expect(text).toContain("436");
  });

  // Also on a phone: the export lays out in a fixed-width offscreen frame, and
  // a mobile browser deciding to reflow or inflate it would move every word.
  test("exports a searchable PDF with emoji and charts without uploading the chat @mobile", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const requests = [];
    page.on("request", (request) => requests.push(request));

    // `free` asks for the whole chat rather than the 100-message sample.
    await page.goto("/?free=1");

    const pdf = await exportPdf(page, emojiChat());
    const raw = pdf.toString("latin1");

    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");

    // An embedded font program plus text-showing operators: the transcript is
    // real text, so it stays searchable, selectable and copyable. A
    // screenshot-based exporter would have neither.
    expect(raw).toContain("FontFile2");
    expect(contentStreams(pdf).match(/Tj/g)?.length ?? 0).toBeGreaterThan(100);

    // Emoji cannot be text -- PDF has no colour font tables -- so they are
    // drawn as images. No image XObjects means the artwork silently went
    // missing and the emoji came out monochrome or not at all.
    expect(raw.match(/\/Subtype \/Image/g)?.length ?? 0).toBeGreaterThan(10);

    // Cover with its link to the PDF tool, then analysis charts and transcript.
    expect(raw).toMatch(/\/URI \([^)]*whatsapp-to-pdf[^)]*utm_campaign=cover/);
    expect(raw.match(/\/Type \/Page\b/g)?.length ?? 0).toBeGreaterThanOrEqual(
      5,
    );
    // Only the charts are JPEGs in this fixture.
    expect(raw.match(/\/DCTDecode/g)?.length ?? 0).toBeGreaterThanOrEqual(5);

    // The emoji artwork is fetched as one bundle for exactly this reason: a
    // request per emoji would spell out the chat's contents in an access log.
    const emojiRequests = requests.filter((request) =>
      request.url().includes("twemoji"),
    );
    expect(emojiRequests).toHaveLength(1);
    expect(new URL(emojiRequests[0].url()).origin).toBe(
      new URL(page.url()).origin,
    );

    const leaked = requests.filter((request) => {
      const body = request.postData() || "";
      return body.includes("Grüße") || body.includes("filler 42");
    });
    expect(leaked).toEqual([]);
  });

  test("draws image attachments from a zip export", async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto("/?free=1");

    const pdf = await exportPdf(page, await zipChatWithImage());
    const raw = pdf.toString("latin1");

    // Look for the attachment's own dimensions rather than just "an image":
    // emoji are images too, so a dropped attachment would go unnoticed.
    // Finding a 24x24 XObject means the zip entry was located, inflated,
    // decoded and placed — each a step that has lost attachments before.
    expect(raw).toMatch(/\/Width 24[\s/]/);
    expect(raw).toMatch(/\/Height 24[\s/]/);
  });
});

test("renders uploaded photos and voice notes in the analyzer chat @ios", async ({
  page,
}) => {
  const imageExport = await zipChatWithImage();
  const zip = await JSZip.loadAsync(imageExport.buffer);
  const chat = zip.file("_chat.txt");
  zip.file(
    "_chat.txt",
    (await chat.async("string")) +
      "\n1/2/21, 09:04 - John Doe: PTT-20210102-WA0001.opus (file attached)" +
      "\n1/2/21, 09:05 - Jane Doe: IMG-missing.png (file attached)",
  );
  zip.file(
    "PTT-20210102-WA0001.opus",
    await fs.readFile(path.resolve(__dirname, "../fixtures/tone.opus")),
  );
  const file = {
    ...imageExport,
    buffer: await zip.generateAsync({
      type: "nodebuffer",
      compression: "DEFLATE",
    }),
  };
  await page.goto("/");
  await analyzeChat(page, file);
  const chatWindow = page.locator("#chat");
  const photo = chatWindow.locator('img[alt="IMG-0001.png"]');
  await expect(photo).toBeVisible();
  await expect
    .poll(() => photo.evaluate((image) => image.naturalWidth))
    .toBe(24);
  const voice = chatWindow.locator('audio[title="PTT-20210102-WA0001.opus"]');
  await expect(voice).toBeVisible();
  await expect(chatWindow.getByText("IMG-missing.png")).toBeVisible();

  // A chat uploaded just now joins "Your chats" on the next visit.
  await page.reload();
  await expect(photo).toBeVisible();
  const initialPhoto = await photo.getAttribute("src");
  await page.locator(".library-chats__open").click();
  await expect(photo).not.toHaveAttribute("src", initialPhoto);
  await expect(photo).toBeVisible();
  await expect(voice).toBeVisible();
  await expect(chatWindow.getByText("IMG-missing.png")).toBeVisible();
});

test.describe("the analyzer's PDF", () => {
  test("prints like the tool does", async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto("/?free=1");
    await analyzeChat(page, emojiChat());
    // The same buttons, in the same order, as in the tool.
    await expect(page.locator("[data-pdf-print]")).toBeVisible();
    await page.locator("[data-pdf-print]").click();
    await expect(page.locator("#pdf-print-frame")).toHaveCount(1, {
      timeout: 60_000,
    });
  });

  test("draws its charts ahead of time where no one sees or hears them", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    // Near the download section the PDF's charts are drawn ahead of time:
    // the analysis cards again, off screen
    // (components/pdf/AnalyticsCapture.vue). They stay drawn, also after the
    // next chat is uploaded.
    await page.locator("#payButton").scrollIntoViewIfNeeded();
    await expect(
      page
        .locator("[data-pdf-card=timeline]")
        .getByText("Chat Timeline", { exact: true }),
    ).toBeAttached();

    // Hidden from assistive tech, so the analysis is still on the page once.
    const timeline = page.getByRole("heading", {
      name: "Chat Timeline",
      exact: true,
    });
    await expect(timeline).toHaveCount(1);

    // A second chat with the cards still drawn for the first: where a buyer
    // is after a paid PDF, and where the analysis used to be found twice.
    await analyzeChat(page, otherChatFile());
    await expect(timeline).toHaveCount(1);
  });

  test("leads to the tool with the chat, for another look", async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.goto("/");
    await analyzeChat(page, emojiChat());
    await page.locator("[data-pdf-customize] a").click();
    await expect(page).toHaveURL(/\/tools\/whatsapp-to-pdf/);
    // No second upload: the chat came along.
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await expect(
      page.locator(".chat-preview .cv-bubble").first(),
    ).toBeVisible();
  });
});

/**
 * A chat in a script the PDF's font has no letters for. The preview uses the
 * device's fonts and looks right; the PDF would print the messages blank, so
 * it is not sold for such a chat (utils/pdf/scriptGap.js).
 */
test.describe("a chat in a language the PDF can't print yet", () => {
  // The PDF has no Ethiopic font (see scripts/build-pdf-script-fonts.mjs).
  // A made-up chat in Amharic.
  const amharicChat = {
    name: "amharic_chat.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(
      [
        "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
        "1/2/21, 09:01 - Abel: ሰላም፣ ዛሬ ጊዜ አለህ?",
        "1/2/21, 09:02 - Lina: አዎ፣ ምሳ እንብላ",
        "1/2/21, 09:03 - Abel: እሺ፣ ቀትር ላይ እንገናኝ",
      ].join("\n"),
      "utf-8",
    ),
  };

  /** Every way the dialog sells a PDF, none of which may show. */
  const expectNothingForSale = async (page) => {
    await expect(
      page.getByRole("button", { name: /Download full chat PDF/i }),
    ).toHaveCount(0);
    await expect(page.getByRole("button", { name: /Buy Now/i })).toHaveCount(0);
    await expect(page.locator("[data-pdf-subscribe]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-sample]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-print]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-download]")).toHaveCount(0);
  };

  const scriptEvents = async (page) =>
    (await gaEvents(page))
      .filter((event) => event.name === "pdf_script_unsupported")
      .map((event) => event.params);

  test("says so in the analyzer and sells no PDF, keeping the image @mobile @ios", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page, amharicChat);

    const notice = page.locator("[data-pdf-script-guard]");
    await notice.scrollIntoViewIfNeeded();
    await expect(notice).toContainText(
      "The PDF can't print this chat's language yet",
    );
    await expect(notice).toContainText("Ethiopic");
    await expectNothingForSale(page);

    // The results as an image don't go through the PDF's font: still there
    // (each chart has a small button of the same name, too).
    await expect(
      page.getByRole("button", { name: "Download Results" }).first(),
    ).toBeVisible();

    // Counted once, with where and what.
    expect(await scriptEvents(page)).toEqual([
      expect.objectContaining({
        where: "analyzer",
        pdf_scripts: "Ethi",
        messenger: "whatsapp",
      }),
    ]);
  });

  test("says so in the PDF tool, whose preview still works", async ({
    page,
  }) => {
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(amharicChat);
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();

    await expect(page.locator("[data-pdf-script-note]")).toContainText(
      "The PDF can't print this chat's language yet",
    );
    await expect(
      page.locator(".chat-preview .cv-bubble").first(),
    ).toBeVisible();
    await expect(page.locator("[data-pdf-script-guard]")).toBeVisible();
    await expectNothingForSale(page);
    await expect(page.locator("[data-pro-download-note]")).toHaveCount(0);

    expect(await scriptEvents(page)).toEqual([
      expect.objectContaining({ where: "pdf_tool", pdf_scripts: "Ethi" }),
    ]);
  });

  test("leaves an English chat's PDF on sale as before", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    await expect(page.locator("[data-pdf-script-guard]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-sample]")).toBeVisible();
    await page
      .getByRole("button", { name: /Download full chat PDF/i })
      .first()
      .click();
    await expect(page.getByRole("button", { name: /Buy Now/i })).toBeVisible();
    await expect(page.locator("[data-pdf-subscribe]")).toBeVisible();
    expect(await scriptEvents(page)).toEqual([]);
  });

  test("leaves a German chat's PDF on sale in the tool", async ({ page }) => {
    await page.goto("/tools/whatsapp-to-pdf");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles({
      name: "german.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        [
          "1/2/21, 09:00 - Anna: Grüß dich! Wie geht's?",
          "1/2/21, 09:01 - Jörg: Gut, danke. Schöne Grüße aus München 😊",
          "1/2/21, 09:02 - Anna: Bis später, Straße frei?",
        ].join("\n"),
        "utf-8",
      ),
    });
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await expect(page.locator("[data-pdf-script-note]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-script-guard]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-sample]")).toBeVisible();
    await expect(page.locator("[data-pdf-print]")).toBeVisible();
  });
});

/**
 * Japanese, Korean, Chinese, Hebrew, Thai, Hindi and Arabic get fonts of
 * their own (utils/pdf/scriptFonts.ts): their letters are in the PDF as text,
 * under fonts the reader's copy maps back to the same characters. Thai, Hindi
 * and Arabic are shaped first, by HarfBuzz, which only their chats download.
 */
test.describe("a chat in another script", () => {
  const FIXTURES = path.resolve(__dirname, "../fixtures/importers");
  const japaneseLine = path.join(
    FIXTURES,
    "line/ios-ja-couple/export/[LINE] 春香とのトーク.txt",
  );
  const koreanKakao = path.join(
    FIXTURES,
    "kakaotalk/ios-ko-group/export/KakaoTalkChats.txt",
  );
  const thaiWhatsApp = path.join(
    FIXTURES,
    "whatsapp/android-th-couple-without-media/export/WhatsApp Chat with น้ำฝน.txt",
  );
  const hindiWhatsApp = path.join(
    FIXTURES,
    "whatsapp/ios-hi-group-without-media/export/_chat.txt",
  );
  const arabicWhatsApp = path.join(
    FIXTURES,
    "whatsapp/android-ar-couple-without-media/export/WhatsApp Chat with سارة.txt",
  );
  const mixedWhatsApp = path.join(
    FIXTURES,
    "whatsapp/ios-ar-en-group-without-media/export/_chat.txt",
  );
  const decorativeNames = path.join(
    FIXTURES,
    "whatsapp/android-en-group-decorative-names/export/WhatsApp Chat with Book club.txt",
  );
  /** HarfBuzz's wasm, which only the text shaper loads (utils/pdf/shaper.ts). */
  const isShaper = (url) => /\/_nuxt\/harfbuzz\.[\w-]+\.wasm$/.test(url);

  /** The tool's free preview of a chat: its file name and text. */
  const previewOf = async (page, file) => {
    await page.goto("/tools/whatsapp-to-pdf?free=1");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles(file);
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    // The PDF can print it: no notice, the usual offer.
    await expect(page.locator("[data-pdf-script-note]")).toHaveCount(0);
    await expect(page.locator("[data-pdf-script-guard]")).toHaveCount(0);
    const fonts = [];
    const shaper = [];
    page.on("request", (request) => {
      if (request.url().includes("/pdf-fonts/")) fonts.push(request.url());
      if (isShaper(request.url())) shaper.push(request.url());
    });
    const downloadPromise = page.waitForEvent("download");
    await page.locator("[data-pdf-sample]").click();
    const download = await downloadPromise;
    const pdf = await fs.readFile(await download.path());
    return {
      name: download.suggestedFilename(),
      text: pdfText(pdf),
      glyphs: pdfText(pdf, { actualText: false }),
      fonts,
      shaper,
    };
  };

  test("writes the Japanese text of a LINE chat into the PDF", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { name, text, fonts, shaper } = await previewOf(page, japaneseLine);

    expect(name).toMatch(/^LINE Chat - /);
    for (const words of ["おはよう", "今日は何時に出る", "駅で待ってるね"]) {
      expect(text).toContain(words);
    }
    // The names, on the cover and in the running title.
    expect(text).toContain("春香");
    // The cover names the app, and LINE's sticker reads as a sticker.
    expect(text).toContain("LINE CHAT");
    expect(text).toContain("Sticker omitted");
    expect(text).not.toContain("sticker omitted>");
    // Only the Japanese slices, not the Chinese or Korean fonts.
    expect(fonts.length).toBeGreaterThan(0);
    expect(
      fonts.every((url) => /\/(manifest\.json|ja-\d+-[47]00\.ttf)$/.test(url)),
    ).toBe(true);
    // Japanese needs no shaping.
    expect(shaper).toEqual([]);
  });

  test("shapes the Thai text of a WhatsApp chat into the PDF", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { name, text, glyphs, fonts, shaper } = await previewOf(
      page,
      thaiWhatsApp,
    );

    expect(name).toMatch(/^WhatsApp Chat - /);
    // Tone marks on vowel marks (ที่, นั่ง), no spaces between words.
    for (const words of [
      "สวัสดีค่ะ",
      "พรุ่งนี้ว่างไหม",
      "นั่งอยู่ริมหน้าต่าง",
      "ขอโทษที่ช้านะ",
    ]) {
      expect(text).toContain(words);
    }
    expect(text).toContain("น้ำฝน");
    // A copy of the glyphs alone never shows private use characters.
    expect(glyphs).not.toMatch(/[\ue000-\uf8ff]/);
    // The Thai font, whole, and HarfBuzz.
    expect(
      fonts.every((url) => /\/(manifest\.json|th-0-[47]00\.ttf)$/.test(url)),
    ).toBe(true);
    expect(shaper).toHaveLength(1);
  });

  test("shapes the Hindi text of a WhatsApp chat into the PDF @mobile", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { text, glyphs, fonts, shaper } = await previewOf(
      page,
      hindiWhatsApp,
    );

    for (const words of [
      "नमस्ते",
      "क्रिकेट",
      "स्टेडियम",
      "मिठाई",
      "ज\u093cरूर।",
      "हूँ",
    ]) {
      expect(text).toContain(words);
    }
    for (const name of ["प्रिया", "राहुल", "अनन्या"]) {
      expect(text).toContain(name);
    }
    // Drawn as shaped glyphs, not letter by letter: प्र is one glyph, and
    // the vowel sign of प्रि is a glyph of its own, drawn before it.
    expect(glyphs).not.toContain("प्रिया");
    expect(glyphs).not.toMatch(/[\ue000-\uf8ff]/);
    expect(
      fonts.every((url) => /\/(manifest\.json|deva-0-[47]00\.ttf)$/.test(url)),
    ).toBe(true);
    expect(shaper).toHaveLength(1);
  });

  /**
   * Arabic is drawn, and so read here, left to right: the letters of a word in
   * reverse, in pieces. A reader puts them back in order by itself.
   */
  const drawn = (words) => [...words.replace(/\s/g, "")].reverse().join("");
  const joined = (text) => text.replace(/\s/g, "");

  test("shapes the Arabic text of a WhatsApp chat into the PDF @mobile", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { name, text, glyphs, fonts, shaper } = await previewOf(
      page,
      arabicWhatsApp,
    );

    expect(name).toMatch(/^WhatsApp Chat - (سارة|يوسف)\.pdf$/);
    for (const words of [
      "السلام عليكم، هل أنت متفرغ اليوم؟",
      "وصلت، أنا أجلس قرب النافذة",
      "الأسئلة الآن: لماذا، ولأي سبب، وإلى أين؟",
      "سارة",
      "يوسف",
    ]) {
      expect(joined(text)).toContain(drawn(words));
    }
    // Numbers and links run left to right inside the line.
    for (const words of [
      "https://example.com/cafe?table=12&lang=ar",
      "3:30",
      "12/05/2026",
      "١٢٫٥٠",
    ]) {
      expect(text).toContain(words);
    }
    expect(glyphs).not.toMatch(/[\ue000-\uf8ff]/);
    expect(
      fonts.every((url) => /\/(manifest\.json|arab-0-[47]00\.ttf)$/.test(url)),
    ).toBe(true);
    expect(shaper).toHaveLength(1);
    // The font would turn the brackets around a second time on screen.
    await expect(page.locator(".chat-preview .cv-root")).toHaveCSS(
      "font-feature-settings",
      '"rtla" 0',
    );
  });

  test("prints lines that mix Arabic, Persian, Urdu and English", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { text } = await previewOf(page, mixedWhatsApp);
    // Each stretch in its place on the line, from the left.
    expect(joined(text)).toContain(
      joined(`Hi all! Who is coming to ${drawn("دبي")} next week?`),
    );
    expect(joined(text)).toContain(
      joined(`I'm in! ${drawn("حجزت الفندق")} already, room 204 (`),
    );
    for (const words of ["عمر", "ٹھیک ہوں", "ژاکت"]) {
      expect(joined(text)).toContain(drawn(words));
    }
    for (const words of ["Emirates", "EK-0045", "+971 50 000 0000"]) {
      expect(text).toContain(words);
    }
  });

  test("prints a chat despite names its fonts can't draw", async ({ page }) => {
    test.setTimeout(180_000);
    const { text, fonts } = await previewOf(page, decorativeNames);

    // Said before anyone pays, and shown the same way in the preview.
    const note = page.locator("[data-pdf-printed-names]");
    await expect(note).toContainText("Person 3");
    await expect(note).toContainText("Sarah 2");
    const shown = await page
      .locator(".chat-preview .cv-name")
      .allTextContents();
    expect([...new Set(shown)].sort()).toEqual(
      ["Ben", "Person 3", "Sarah 2", "ᴀɴɴᴀ"].sort(),
    );

    for (const name of ["Sarah 2", "Ben", "Person 3"]) {
      expect(text).toContain(name);
    }
    // In two fonts, and in bold too: above a bubble it stands between them.
    expect(joined(text)).toContain("ᴀɴɴᴀIvoteforthattoo");
    // The mention under that name too, and fancy letters in a message.
    expect(text).toContain("Great, @Person 3 brings");
    expect(text).toContain("Me too, that one!");
    expect(
      fonts.every((url) => /\/(manifest\.json|latn-0-[47]00\.ttf)$/.test(url)),
    ).toBe(true);
  });

  test("prints bold names in letters the bold font lacks", async ({ page }) => {
    test.setTimeout(180_000);
    const { text, fonts } = await previewOf(page, {
      name: "names.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        [
          "09/03/2026, 08:31 - Ben: Hello",
          "09/03/2026, 08:32 - Анна Петрова: Привет",
          "09/03/2026, 08:33 - Łukasz Żak: Cześć",
          "09/03/2026, 08:34 - Σοφία: Καλημέρα",
        ].join("\n"),
      ),
    });
    // The name above the bubble is bold, the message is not.
    for (const words of [
      "АннаПетроваПривет",
      "ŁukaszŻakCześć",
      "ΣοφίαΚαλημέρα",
    ]) {
      expect(joined(text)).toContain(words);
    }
    // From the font that is there anyway.
    expect(fonts).toEqual([]);
  });

  test("keeps times and percentages in order in a Hebrew line", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { text } = await previewOf(page, {
      name: "hebrew.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        [
          "09/03/2026, 08:31 - נועה: נפגשים ב-10:30?",
          "09/03/2026, 08:33 - איתי: כן, יש 25% הנחה",
        ].join("\n"),
      ),
    });
    // Each stretch as one piece, its digits and signs from the left.
    expect(text).toContain(" 10:30 ");
    expect(text).toContain(" 25% ");
  });

  test("writes the Korean text of a KakaoTalk chat into the PDF", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const { name, text } = await previewOf(page, koreanKakao);

    expect(name).toMatch(/^KakaoTalk Chat - /);
    for (const words of ["일요일에", "등산", "간식은", "챙길게"]) {
      expect(text).toContain(words);
    }
    expect(text).toContain("KAKAOTALK CHAT");
  });

  test("lays out no script font for a chat the default font draws", async ({
    page,
  }) => {
    const fonts = [];
    page.on("request", (request) => {
      if (request.url().includes("/pdf-fonts/")) fonts.push(request.url());
      if (isShaper(request.url())) fonts.push(request.url());
    });
    await page.goto("/tools/whatsapp-to-pdf?free=1");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(emojiChat());
    const downloadPromise = page.waitForEvent("download");
    await page.locator("[data-pdf-sample]").click();
    expect((await downloadPromise).suggestedFilename()).toMatch(
      /^WhatsApp Chat - /,
    );
    expect(fonts).toEqual([]);
  });
});

test.describe("the court evidence PDF", () => {
  /** Uploads on the court page and hands back the transcript's bytes. */
  const exportCourtPdf = async (page, file) => {
    // `free` asks for the whole chat rather than the 100-message sample.
    await page.goto("/tools/court-evidence?free=1");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles(file);
    return await downloadPreview(page);
  };

  test("is printed from HTML like the visual export, text and all", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    const pdf = await exportCourtPdf(page, emojiChat());
    const raw = pdf.toString("latin1");

    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(raw).toContain("FontFile2");
    expect(contentStreams(pdf).match(/Tj/g)?.length ?? 0).toBeGreaterThan(300);

    // Cover, transcript, monthly counts and the signature page each start a
    // sheet of their own.
    expect(raw.match(/\/Type \/Page\b/g)?.length ?? 0).toBeGreaterThanOrEqual(
      4,
    );

    // Times as precise as the export: this one has no seconds.
    const text = pdfText(pdf).replace(/\s+/g, "");
    expect(text).toContain("Precisionoftimes");
    expect(text).toContain("hoursandminutes,noseconds.");

    // Emoji in the transcript are artwork here too, instead of tofu.
    expect(raw.match(/\/Subtype \/Image/g)?.length ?? 0).toBeGreaterThan(10);
  });

  test("is printed on US Letter when chosen", async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto("/tools/court-evidence?free=1");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(emojiChat());
    await page
      .locator('label:has(input[name="court-paper"][value="letter"])')
      .click();
    const pdf = (await downloadPreview(page)).toString("latin1");
    expect(pdf).toMatch(/\/MediaBox \[0 0 612(\.\d*)? 792(\.\d*)?\]/);
  });

  test("prints a period of the chat in German, and says that it is an excerpt @mobile", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await page.goto("/de/tools/court-evidence?free=1");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);

    // The page's language is the document's, and the whole chat the default.
    await expect(page.locator('[name="court-language"]')).toHaveValue("de");
    await page.locator('input[name="court-part"][value="true"]').check();
    const from = page.locator('input[name="court-from"]');
    const to = page.locator('input[name="court-to"]');
    const count = page.locator("[data-court-count]");

    // Nothing to download without messages, or with the days swapped.
    await from.fill("2020-03-01");
    await to.fill("2020-05-31");
    await expect(count).toContainText("Keine Nachrichten in diesem Zeitraum");
    await expect(page.locator("#payButton")).toHaveAttribute("inert", "");
    await from.fill("2020-12-20");
    await to.fill("2020-09-15");
    await expect(count).toContainText("Der erste Tag liegt nach dem letzten");

    await from.fill("2020-09-27");
    await to.fill("2020-12-16");
    await expect(count).toContainText("212 Nachrichten");
    await expect(page.locator("#payButton")).not.toHaveAttribute("inert", "");

    const downloadPromise = page.waitForEvent("download");
    await page.locator("[data-pdf-sample]").click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(
      /^WhatsAnalyze Chat-Abschrift - Auszug 2020-09-27 bis 2020-12-16 - J\w+ Doe\.pdf$/,
    );
    const pdf = await fs.readFile(await download.path());
    const text = pdfText(pdf).replace(/\s+/g, "");

    expect(text).toContain("AUSZUGAUSEINEMWHATSAPP-CHAT");
    expect(text).toContain("27.September2020bis16.Dezember2020");
    expect(text).toContain("230bis441von537");
    // Period and messages also stand right under the title.
    expect(text).toMatch(
      /AUSZUGAUSEINEMWHATSAPP-CHAT27\.September2020bis16\.Dezember2020·Nachrichten230bis441von537/,
    );
    expect(text).toContain("229frühereNachrichtensindnichtTeildiesesAuszugs.");
    expect(text).toContain("96spätereNachrichtensindnichtTeildiesesAuszugs.");
    expect(text).toContain("UNVERÄNDERTEWIEDERGABE");
    // Numbered as in the whole chat, dated in German.
    expect(text).toMatch(/023027\.Sept\.2020,\d\d:\d\d/);
    expect(text).not.toContain("0229");
    // It never claims to be the whole chat, and has no English of its own.
    expect(text).toContain("isteinAuszugundnichtdervollständigeChat");
    expect(text).not.toContain("gibtdenChatvollständig");
    expect(text).not.toMatch(
      /TRANSCRIPT|Sourcefile|Pageof|Generatedclient|declare|Precisionof|excerpt/i,
    );
    expect(pdf.toString("latin1")).toMatch(/\/Lang \(de\)/);

    // How much and in which language, but not which days.
    const [made] = (await gaEvents(page)).filter(
      ({ name }) => name === "pdf_generated",
    );
    expect(made.params.mode).toBe("excerpt_de");
    expect(JSON.stringify(made.params)).not.toContain("2020-");
  });

  test("reproduces image exhibits from a zip export", async ({ page }) => {
    test.setTimeout(180_000);
    const pdf = await exportCourtPdf(page, await zipChatWithImage());
    const raw = pdf.toString("latin1");

    // The court transcript has no charts, so this image can only be the
    // exhibit reproduced in annex A.
    expect(raw).toMatch(/\/Width 24[\s/]/);
    expect(raw).toMatch(/\/Height 24[\s/]/);
  });
});

test.describe("the WhatsApp to PDF tool", () => {
  const openTool = async (page, file = emojiChat()) => {
    await page.goto("/tools/whatsapp-to-pdf?free=1");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles(file);
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
  };

  /** The controls come in three tabs: look, design and content. */
  const openControls = (page, tab) =>
    page.locator(`[data-controls="${tab}"]`).click();

  /** The preview's wallpaper, read inside its shadow root. */
  const previewBackground = (page) =>
    page
      .locator(".chat-preview .cv-root")
      .evaluate((root) => getComputedStyle(root).backgroundColor);

  test("previews the chat in the chosen style @mobile", async ({ page }) => {
    await openTool(page);

    // Playwright's CSS locators reach into the open shadow root.
    const bubbles = page.locator(".chat-preview .cv-msg");
    await expect(bubbles.first()).toBeVisible();
    expect(await bubbles.count()).toBeGreaterThan(20);
    await expect(
      page.locator(".chat-preview .cv-msg.is-out").first(),
    ).toBeVisible();

    // Polled: the preview redraws on the next tick after a change.
    await expect.poll(() => previewBackground(page)).toBe("rgb(239, 234, 226)");
    await page.locator('label:has([data-style="android-dark"])').click();
    await expect.poll(() => previewBackground(page)).toBe("rgb(11, 20, 26)");

    // Times off: the bubbles lose their time line.
    await expect(page.locator(".chat-preview .cv-time").first()).toBeVisible();
    await openControls(page, "content");
    await page.getByLabel("Show times").uncheck();
    await expect(page.locator(".chat-preview .cv-time")).toHaveCount(0);

    // The look is remembered, so a buyer back from checkout gets it.
    await page.reload();
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await expect.poll(() => previewBackground(page)).toBe("rgb(11, 20, 26)");
  });

  test("downloads the PDF in the chosen style", async ({ page }) => {
    test.setTimeout(180_000);
    await openTool(page);
    await page.locator('label:has([data-style="android-dark"])').click();

    const pdf = await downloadPreview(page);
    const raw = pdf.toString("latin1");
    const streams = contentStreams(pdf);

    expect(raw).toContain("FontFile2");
    expect(streams.match(/Tj/g)?.length ?? 0).toBeGreaterThan(100);
    // Every page is filled with the style's wallpaper, #0b141a (jsPDF
    // writes colours to two decimals).
    expect(streams).toContain("0.04 0.08 0.1 rg");
    // Emoji are artwork here too.
    expect(raw.match(/\/Subtype \/Image/g)?.length ?? 0).toBeGreaterThan(10);
  });

  test("puts a cover first and, on a preview, an outro with the rest", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    // Longer than the 100-message preview, so the preview leaves 50 out.
    const lines = ["1/2/21, 09:00 - John Doe: hi"];
    for (let i = 1; i < 150; i++) {
      lines.push(
        `1/${2 + (i % 27)}/21, 10:${String(i % 60).padStart(2, "0")} - ${
          i % 2 ? "Jane Doe" : "John Doe"
        }: message ${i}`,
      );
    }
    const chat = {
      name: "long_chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(lines.join("\n"), "utf-8"),
    };

    const links = (pdf) =>
      [...pdf.toString("latin1").matchAll(/\/URI \(([^)]*)\)/g)].map(
        (match) => match[1],
      );

    // The free preview: cover, 100 messages, then the outro.
    await page.goto("/tools/whatsapp-to-pdf");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles(chat);
    const preview = links(await downloadPreview(page));
    expect(preview).toContainEqual(
      expect.stringMatching(/\/tools\/whatsapp-to-pdf\/\?.*utm_campaign=cover/),
    );
    expect(preview).toContainEqual(
      expect.stringMatching(
        /\/tools\/whatsapp-to-pdf\/\?.*utm_campaign=preview_outro/,
      ),
    );
    expect(preview).toContainEqual(
      expect.stringMatching(/\/tools\/court-evidence\/\?utm_source=chat_pdf/),
    );

    // The whole chat: the cover, but nothing to sell.
    await page.goto("/tools/whatsapp-to-pdf?free=1");
    await page.locator("#dropzone-slot input[type=file]").setInputFiles(chat);
    const full = links(await downloadPreview(page));
    expect(full).toContainEqual(expect.stringMatching(/utm_campaign=cover/));
    expect(full.filter((url) => url.includes("preview_outro"))).toEqual([]);
  });

  test("prints the PDF itself from the Print button", async ({ page }) => {
    test.setTimeout(180_000);
    await openTool(page);

    const print = page.locator("[data-pdf-print]");
    await print.click();
    // While the PDF is made, the button says so, the status line says which
    // step it is on, and the other buttons wait.
    await expect(print).toHaveAttribute("aria-busy", "true");
    await expect(page.locator("[data-pdf-status]")).toBeVisible();
    await expect(page.locator("[data-pdf-sample]")).toBeDisabled();

    // The same file the download gives, handed to the browser's PDF printing
    // in a frame: it looks the same from every browser.
    const frame = page.locator("#pdf-print-frame");
    await expect(frame).toHaveCount(1, { timeout: 60_000 });
    expect(await frame.getAttribute("src")).toMatch(/^blob:/);
    await expect(
      page.getByRole("button", { name: "Print", exact: true }),
    ).toBeEnabled();
  });

  test.describe("on an iPhone", () => {
    test.use({
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
    });

    test("makes the PDF first, then opens it on a second tap @ios", async ({
      page,
      hasTouch,
    }) => {
      test.setTimeout(180_000);
      await openTool(page);
      const print = page.locator("[data-pdf-print]");
      const pressPrint = () => (hasTouch ? print.tap() : print.click());

      // After import the page follows the preview until the visitor scrolls.
      // Scroll first so that it does not pull the Print button out of view.
      await page.keyboard.press("PageDown");
      await openControls(page, "content");
      // This test checks the PDF handoff. The analysis pages are tested separately.
      const includeAnalysis = page.locator('input[name="chat-analysis"]');
      await includeAnalysis.uncheck();
      await print.evaluate((button) =>
        button.scrollIntoView({ block: "center", behavior: "instant" }),
      );
      await pressPrint();
      // No blank tab while the PDF is made: the tap only prepares it.
      await expect(print).toHaveText("Open PDF to print", { timeout: 60_000 });

      // The second tap is a fresh one, so the PDF is handed over straight
      // away: to the share sheet where the browser can share files (WebKit,
      // as on an iPhone), else in a tab (Chromium). Headless browsers show
      // neither, so the calls themselves are checked.
      await page.evaluate(() => {
        window.__handedOver = [];
        window.open = (url) => {
          window.__handedOver.push(`tab ${String(url).slice(0, 5)}`);
          return null;
        };
        if (navigator.share) {
          navigator.share = async (data) => {
            window.__handedOver.push(`share ${data.files[0].type}`);
          };
        }
      });
      await pressPrint();
      await expect
        .poll(() => page.evaluate(() => window.__handedOver))
        .toEqual([
          expect.stringMatching(/^(tab blob:|share application\/pdf)$/),
        ]);

      // A change to the design makes it stale: the next tap prepares anew.
      await includeAnalysis.check();
      await expect(print).toHaveText("Print");
    });

    test("makes the PDF first, then hands it to the share sheet to save @ios", async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await openTool(page);
      const downloads = [];
      page.on("download", (download) => downloads.push(download));

      // Safari on an iPhone shows a downloaded PDF in place of the page and
      // saves nothing, so the tap only makes it.
      const save = page.locator("[data-pdf-sample]");
      await save.click();
      await expect(save).toHaveText("Save PDF", { timeout: 60_000 });
      await expect(page.locator("[data-pdf-save-hint]")).toContainText(
        "Save to Files",
      );

      // The second tap is a fresh one, so the share sheet opens, with "Save
      // to Files". Stubbed: no browser here has one for files.
      await page.evaluate(() => {
        window.__shared = [];
        navigator.canShare = () => true;
        navigator.share = async ({ files }) => {
          window.__shared.push(...files.map((f) => `${f.type} ${f.name}`));
        };
      });
      await save.click();
      await expect
        .poll(() => page.evaluate(() => window.__shared))
        .toEqual([expect.stringMatching(/^application\/pdf .+\.pdf$/)]);
      expect(downloads).toEqual([]);

      // A change to the design makes it stale: the next tap makes it anew.
      await openControls(page, "content");
      await page.locator('input[name="chat-analysis"]').uncheck();
      await expect(save).toHaveText("Download free preview PDF");
      await expect(page.locator("[data-pdf-save-hint]")).toHaveCount(0);
    });
  });

  test("prints only the chat with the browser's own print", async ({
    page,
  }) => {
    await openTool(page);
    await page.emulateMedia({ media: "print" });

    // Ctrl+P, or Share > Print on a phone: the browser fires beforeprint.
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));

    // Only the chat is on paper: the site around it is not.
    await expect(page.locator("html")).toHaveClass(/cv-printing/);
    await expect(page.locator("#cv-print-root .cv-msg").first()).toBeVisible();
    await expect(page.locator("#chat-pdf-tool")).toBeHidden();
    await expect(page.locator("footer").first()).toBeHidden();
    // A second beforeprint for the same print must not add a second copy.
    await page.evaluate(() => window.dispatchEvent(new Event("beforeprint")));
    await expect(page.locator("#cv-print-root")).toHaveCount(1);

    // Engines with named pages print on the `chat` page; the padded fallback
    // for engines without them (Safari) must not apply here as well.
    const padding = await page
      .locator("#cv-print-root")
      .evaluate((root) => getComputedStyle(root).paddingTop);
    expect(padding).toBe("0px");

    await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
    await expect(page.locator("#cv-print-root")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveClass(/cv-printing/);
  });

  test("prints on the chosen paper, and only the chosen messages", async ({
    page,
  }) => {
    test.setTimeout(180_000);
    await openTool(page);

    const bubbles = page.locator(".chat-preview .cv-msg");
    const all = await bubbles.count();
    await expect(page.locator(".chat-preview .cv-system")).not.toHaveCount(0);

    // WhatsApp's own notices can go...
    await openControls(page, "content");
    await page.getByLabel("Hide WhatsApp notices").check();
    await expect(page.locator(".chat-preview .cv-system")).toHaveCount(0);

    // ...and so can every day outside a range: the emoji chat's second
    // month only.
    await page.locator('input[name="chat-from"]').fill("2021-02-01");
    await expect.poll(() => bubbles.count()).toBeLessThan(all);
    await expect(
      page.locator(".chat-preview .cv-day-label").first(),
    ).toContainText("February");

    // US Letter: 8.5 x 11 in, 612 x 792 pt.
    await openControls(page, "look");
    await page
      .locator('label:has(input[name="chat-paper"][value="letter"])')
      .click();
    const pdf = (await downloadPreview(page)).toString("latin1");
    // jsPDF writes the width as 612.0000000000001137.
    expect(pdf).toMatch(/\/MediaBox \[0 0 612(\.\d*)? 792(\.\d*)?\]/);
  });

  test("offers only the fonts that have every letter of the chat", async ({
    page,
  }) => {
    const chatIn = (name, lines) => ({
      name,
      mimeType: "text/plain",
      buffer: Buffer.from(
        lines
          .map(
            (text, i) =>
              `1/${2 + i}/21, 10:0${i} - ${i % 2 ? "Anna" : "Boris"}: ${text}`,
          )
          .join("\n"),
        "utf-8",
      ),
    });
    const fontChips = page.locator("[data-font]");

    // Russian: the typewriter has no Cyrillic, the other two do.
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(chatIn("russian.txt", ["Привет!", "Как дела? 😂"]));
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await openControls(page, "design");
    await expect(page.locator('[data-font="serif"]')).toHaveCount(1);
    await expect(page.locator('[data-font="typewriter"]')).toHaveCount(0);
    await expect(page.locator("[data-fonts-hidden]")).toBeVisible();

    // A book font chosen for that chat...
    await page.locator('label:has([data-font="serif"])').click();

    // ...does not carry over to an Arabic one, which none of them can draw.
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(chatIn("arabic.txt", ["مرحبا", "كيف حالك"]));
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    await openControls(page, "design");
    await expect(fontChips).toHaveCount(1);
    await expect(page.locator('[data-font="default"]')).toBeChecked();
  });

  test("says so when the chosen days have no messages", async ({ page }) => {
    await openTool(page);
    await openControls(page, "content");
    // The emoji chat has nothing in March.
    await page.locator('input[name="chat-from"]').fill("2021-03-01");
    await page.locator('input[name="chat-to"]').fill("2021-03-31");

    await expect(page.locator("[data-empty]")).toBeVisible();
    // Nothing to print or download: the buttons go with the download section.
    await expect(
      page.getByRole("button", { name: "Print", exact: true }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: /Download free preview PDF/i }),
    ).toHaveCount(0);

    await page.getByRole("button", { name: "All days" }).click();
    await expect(page.locator("[data-empty]")).toHaveCount(0);
    await expect(page.locator(".chat-preview .cv-msg").first()).toBeVisible();
  });

  test("downloads no font until the design tab is opened", async ({ page }) => {
    const fonts = [];
    page.on("request", (request) => {
      if (/\.ttf(\?|$)/.test(request.url())) fonts.push(request.url());
    });
    await openTool(page);
    await expect(page.locator(".chat-preview .cv-msg").first()).toBeVisible();
    expect(fonts).toEqual([]);

    await openControls(page, "design");
    await expect.poll(() => fonts.length).toBeGreaterThan(0);
  });

  /** A chat by these people, one message each, nothing else. */
  const chatBy = (name, people, text = (i) => `hello ${i}`) => ({
    name,
    mimeType: "text/plain",
    buffer: Buffer.from(
      people
        .map(
          (person, i) => `1/${2 + i}/21, 10:0${i % 10} - ${person}: ${text(i)}`,
        )
        .join("\n"),
      "utf-8",
    ),
  });

  test("shows a circle for every group member, then +N", async ({ page }) => {
    await page.goto("/tools/whatsapp-to-pdf");
    // Seven people: the one on the right and six others.
    const people = ["Ana", "Ben", "Cleo", "Dan", "Eve", "Finn", "Gus"];
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(chatBy("group.txt", [...people, "Ana", "Ana"]));
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();

    const circles = page.locator(".chat-preview .cv-header .cv-avatar");
    await expect(circles).toHaveCount(5);
    await expect(circles.last()).toHaveText("+2");
  });

  test("draws a voice message like WhatsApp, with its length", async ({
    page,
  }) => {
    // A minimal Ogg Opus file: its last page says 3.2 s (48 kHz, 312
    // samples pre-skip), which is all the length is read from.
    const page_ = (granule, payload, seq, flags = 0) => {
      const header = Buffer.alloc(27);
      header.write("OggS", 0, "latin1");
      header[5] = flags;
      header.writeBigInt64LE(BigInt(granule), 6);
      header.writeUInt32LE(seq, 18);
      header[26] = 1;
      return Buffer.concat([header, Buffer.from([payload.length]), payload]);
    };
    const head = Buffer.alloc(19);
    head.write("OpusHead", 0, "latin1");
    head[8] = 1;
    head[9] = 1;
    head.writeUInt16LE(312, 10);
    head.writeUInt32LE(48000, 12);
    const opus = Buffer.concat([
      page_(0, head, 0, 2),
      page_(Math.round(48000 * 3.2) + 312, Buffer.alloc(40), 1, 4),
    ]);
    const zip = new JSZip();
    zip.file(
      "_chat.txt",
      [
        "[28.11.26, 15:18:02] Tom Weber: Hast du kurz Zeit?",
        "[28.11.26, 15:20:54] Mara Brandl: \u200e<Anhang: 00000008-AUDIO-2026-11-28-15-20-54.opus>",
      ].join("\n"),
    );
    zip.file("00000008-AUDIO-2026-11-28-15-20-54.opus", opus);

    await openTool(page, {
      name: "voice.zip",
      mimeType: "application/zip",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });
    const voice = page.locator(".chat-preview .cv-voice");
    await expect(voice).toHaveCount(1);
    await expect(voice.locator(".cv-voice-meta")).toContainText("0:03");
    // The file name is not printed as text any more.
    await expect(page.locator(".chat-preview")).not.toContainText("Anhang");
  });

  test("shows photos and voice notes beyond the first preview page", async ({
    page,
  }) => {
    const zip = new JSZip();
    zip.file(
      "_chat.txt",
      [
        ...Array.from(
          { length: 100 },
          (_, i) =>
            `[28.11.26, 10:${String(Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}] ${i % 2 ? "Tom" : "Mara"}: Message ${i + 1}`,
        ),
        "[28.11.26, 11:00:00] Tom: ‎<Anhang: IMG-0001.png>",
        "[28.11.26, 11:01:00] Mara: ‎<Anhang: 00000008-AUDIO-2026-11-28-11-01-00.opus>",
      ].join("\n"),
    );
    zip.file("IMG-0001.png", Buffer.from(PNG_BASE64, "base64"));
    zip.file(
      "00000008-AUDIO-2026-11-28-11-01-00.opus",
      await fs.readFile(path.resolve(__dirname, "../fixtures/tone.opus")),
    );
    await openTool(page, {
      name: "media-later.zip",
      mimeType: "application/zip",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });

    const preview = page.locator(".chat-preview");
    const photo = preview.locator(".cv-media img");
    const voice = preview.locator(".cv-voice");
    await expect(preview.locator(".cv-msg")).toHaveCount(100);
    await expect(photo).toHaveCount(0);
    await expect(voice).toHaveCount(0);

    await page.locator("[data-preview-media]").click();
    await expect(page.getByText("Messages 101–102 of 102")).toBeVisible();
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((img) => img.naturalWidth)).toBe(24);
    await expect(voice).toBeVisible();
    await expect(voice.locator(".cv-voice-meta")).toContainText("0:01");

    await page.locator("[data-preview-prev]").click();
    await expect(preview.locator(".cv-msg")).toHaveCount(100);
    await page.locator("[data-preview-next]").click();
    await expect(voice).toBeVisible();
  });

  test("picks the last month without typing a date", async ({ page }) => {
    await openTool(page);
    await openControls(page, "content");
    // The emoji chat's last line is dated 6 Feb 2021: its last month starts
    // the day after 6 Jan.
    await page.getByRole("button", { name: "Last month" }).click();
    await expect(page.locator('input[name="chat-from"]')).toHaveValue(
      "2021-01-07",
    );
    await expect(
      page.getByRole("button", { name: "Last month" }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "All days" }).click();
    await expect(page.locator('input[name="chat-from"]')).toHaveValue("");
  });

  test("resets every setting with one click", async ({ page }) => {
    await openTool(page);
    const reset = page.locator("[data-reset-design]");
    // Nothing to reset yet.
    await expect(reset).toHaveCount(0);
    await page.locator('label:has([data-style="iphone-dark"])').click();
    await openControls(page, "content");
    await page.locator('input[name="chat-analysis"]').uncheck();
    await reset.click();
    await expect(page.locator('input[name="chat-analysis"]')).toBeChecked();
    await expect(page.locator('[data-style="iphone-light"]')).toBeChecked();
    await expect(reset).toHaveCount(0);
  });

  test("says what the closed design sections hold", async ({ page }) => {
    await openTool(page);
    await openControls(page, "design");
    await expect(page.locator(".design__peek")).toHaveCount(3);
    await expect(
      page.locator("summary", { hasText: "Cover" }).locator(".design__peek"),
    ).toContainText("Title, dedication");
  });

  test("asks for the point of view above the settings", async ({ page }) => {
    await openTool(page);
    // Visible whichever settings tab is open.
    for (const tab of ["look", "design", "content"]) {
      await openControls(page, tab);
      await expect(page.locator('select[name="chat-me"]')).toBeVisible();
    }
    await expect(page.getByText("Point of view")).toBeVisible();
  });

  test("prints the analysis pages unless turned off", async ({ page }) => {
    test.setTimeout(180_000);
    await openTool(page);
    const pageCount = (pdf) =>
      pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length ?? 0;
    const withAnalysis = pageCount(await downloadPreview(page));

    await openControls(page, "content");
    await page.locator('input[name="chat-analysis"]').uncheck();
    // The analysis page's cards take a few pages of their own.
    expect(pageCount(await downloadPreview(page))).toBeLessThan(
      withAnalysis - 1,
    );
  });

  test("puts everyone on the cover as a circle, unless turned off", async ({
    page,
  }) => {
    await page.goto("/tools/whatsapp-to-pdf");
    const people = ["Ana", "Ben Bell", "Cleo"];
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(chatBy("trio.txt", [...people, "Ana"]));
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();

    await page.locator('[data-tab="cover"]').click();
    const faces = page.locator(".cover-preview .cp-face");
    // Everyone, the person on the right included, by their initials.
    await expect(faces).toHaveText(["A", "BB", "C"]);

    await openControls(page, "design");
    await page.locator("summary", { hasText: "Cover" }).click();
    await page.locator('input[name="chat-cover-faces"]').uncheck();
    await expect(faces).toHaveCount(0);
  });

  test("draws emoji in names as artwork, like in messages", async ({
    page,
  }) => {
    await page.goto("/tools/whatsapp-to-pdf");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(chatBy("names.txt", ["Leo", "Mom ❤️", "Leo"]));
    await expect(page.locator("#chat-pdf-tool")).toBeVisible();
    // Leo writes most, so the chat is titled after Mom: heart as an image.
    await expect(
      page.locator(".chat-preview .cv-title img.wa-emoji"),
    ).toBeVisible();

    // On the cover preview too, at the size of the text around it (it was
    // once drawn at the artwork's full size there).
    await page.locator('[data-tab="cover"]').click();
    const heart = page.locator(".cover-preview .cp-members img.wa-emoji");
    await expect(heart).toBeVisible();
    expect((await heart.boundingBox()).height).toBeLessThan(30);
  });

  test("moves between the settings tabs with the arrow keys", async ({
    page,
  }) => {
    await openTool(page);
    const look = page.locator('[data-controls="look"]');
    await look.focus();
    await page.keyboard.press("ArrowRight");
    const design = page.locator('[data-controls="design"]');
    await expect(design).toHaveAttribute("aria-selected", "true");
    await expect(design).toBeFocused();
    await expect(page.locator("#cv-panel-design")).toBeVisible();
    await page.keyboard.press("End");
    await expect(page.locator('[data-controls="content"]')).toBeFocused();
  });

  test.describe("Pro designs", () => {
    /** Custom colours, a hearts wallpaper and a titled cover. */
    const designIt = async (page) => {
      await page.locator('label:has([data-style="custom"])').click();
      await openControls(page, "design");
      await page.locator('input[name="chat-color-page"]').fill("#123456");
      // Both sit in panels that open on demand, as a visitor would open them.
      await page.locator("summary", { hasText: "Background" }).click();
      await page.locator('label:has([data-background="hearts"])').click();
      await page.locator("summary", { hasText: "Cover" }).click();
      await page.locator('input[name="chat-cover-title"]').fill("Our story");
    };

    /** JPEG images in the PDF: here only a wallpaper can be one. */
    const jpegCount = (pdf) =>
      pdf.toString("latin1").match(/\/DCTDecode/g)?.length ?? 0;

    /** The analysis pages' charts are JPEGs too: out of these counts. */
    const withoutAnalysis = async (page) => {
      await openControls(page, "content");
      await page.locator('input[name="chat-analysis"]').uncheck();
    };

    test("can be tried by anyone, but stay out of the free PDF", async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await openTool(page);
      await designIt(page);

      // The preview shows the whole design...
      await expect.poll(() => previewBackground(page)).toBe("rgb(18, 52, 86)");
      await expect
        .poll(() =>
          page
            .locator(".chat-preview .cv-root")
            .evaluate((root) => root.style.backgroundImage),
        )
        .toContain("data:image/jpeg");
      await page.locator('[data-tab="cover"]').click();
      await expect(page.locator(".cover-preview .cp-title")).toHaveText(
        "Our story",
      );
      // ...and says what it takes to print it, in the design panel and
      // again where the PDF is downloaded.
      await expect(page.locator(".design__note")).toBeVisible();
      await expect(page.locator("[data-pro-download-note]")).toBeVisible();

      await withoutAnalysis(page);
      const pdf = await downloadPreview(page);
      const streams = contentStreams(pdf);
      expect(streams).not.toContain("0.07 0.2 0.34 rg");
      expect(jpegCount(pdf)).toBe(0);
    });

    /** A Pro preset and a Pro font. */
    const pickMidnightSerif = async (page) => {
      await page.locator('label:has([data-style="midnight"])').click();
      await openControls(page, "design");
      await page.locator('label:has([data-font="serif"])').click();
    };
    // #0f172a as jsPDF writes it, and the book font (Lora) as embedded:
    // jsPDF names it after its family.
    const MIDNIGHT = "0.06 0.09 0.16 rg";
    const hasLora = (pdf) =>
      pdf.toString("latin1").includes("/BaseFont /WaSerif");

    test("keep Pro presets and fonts out of the free PDF", async ({ page }) => {
      test.setTimeout(180_000);
      await openTool(page);
      await pickMidnightSerif(page);
      // Tried on screen: the preview is in midnight.
      await expect.poll(() => previewBackground(page)).toBe("rgb(15, 23, 42)");

      const pdf = await downloadPreview(page);
      expect(contentStreams(pdf)).not.toContain(MIDNIGHT);
      expect(hasLora(pdf)).toBe(false);
    });

    test("show profile pictures in the preview, not in the free PDF", async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await openTool(page);
      await openControls(page, "design");
      await page.locator("summary", { hasText: "Profile pictures" }).click();
      // Jane writes most and is on the right; the header shows John.
      await page.locator('input[name="chat-avatar-John Doe"]').setInputFiles({
        name: "john.png",
        mimeType: "image/png",
        buffer: Buffer.from(PNG_BASE64, "base64"),
      });
      await expect(
        page.locator(".chat-preview .cv-header img.cv-avatar.is-photo"),
      ).toHaveCount(1);

      await withoutAnalysis(page);
      const pdf = await downloadPreview(page);
      // The picture is a JPEG once cropped: none in the free PDF.
      expect(jpegCount(pdf)).toBe(0);
    });

    test("are printed for subscribers", async ({ page }) => {
      test.setTimeout(180_000);
      await stubCallable(page, "verifySubscription", activeSubscription());
      await page.goto("/subscribe?email=test@example.com&token=sub_test123");
      await expect(
        page.getByRole("heading", { name: /your subscription is active/i }),
      ).toBeVisible();

      await openTool(page);
      await designIt(page);
      await expect(page.locator(".design__note")).toHaveCount(0);
      await expect(page.locator("[data-pro-download-note]")).toHaveCount(0);

      // Subscribers get the whole chat, from their own button.
      await withoutAnalysis(page);
      const downloadPromise = page.waitForEvent("download");
      await page.getByRole("button", { name: "Download now" }).click();
      const pdf = await fs.readFile(await (await downloadPromise).path());
      // The page colour fills every chat page, and the wallpaper is in the
      // file once however many pages show it.
      expect(contentStreams(pdf)).toContain("0.07 0.2 0.34 rg");
      expect(jpegCount(pdf)).toBe(1);
    });

    test("print Pro presets and fonts for subscribers", async ({ page }) => {
      test.setTimeout(180_000);
      await stubCallable(page, "verifySubscription", activeSubscription());
      await page.goto("/subscribe?email=test@example.com&token=sub_test123");
      await expect(
        page.getByRole("heading", { name: /your subscription is active/i }),
      ).toBeVisible();

      await openTool(page);
      await pickMidnightSerif(page);
      const downloadPromise = page.waitForEvent("download");
      await page.getByRole("button", { name: "Download now" }).click();
      const pdf = await fs.readFile(await (await downloadPromise).path());

      expect(contentStreams(pdf)).toContain(MIDNIGHT);
      // The font the preview used is the one embedded: same file, same widths.
      expect(hasLora(pdf)).toBe(true);
    });
  });
});
