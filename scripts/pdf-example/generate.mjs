/**
 * Makes the site's example pictures of the chat PDF from PDFs the site itself
 * prints, so they show what a buyer gets. Run it after changing the PDF's
 * look (utils/pdf, components/pdf):
 *
 *   pnpm build:e2e && pnpm serve:e2e     # in one terminal
 *   node scripts/pdf-example/generate.mjs
 *
 * The chat is the site's made-up sample (static/sample). Needs `pdftoppm`
 * (poppler). Writes the pictures listed in OUTPUTS below.
 */
import { execFile } from "node:child_process";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { chromium } from "@playwright/test";
import JSZip from "jszip";

const { activeSubscription, preparePage, stubCallable } = createRequire(
  import.meta.url,
)("../../tests/e2e/fixtures.js");

const run = promisify(execFile);
const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const BASE_URL = process.env.BASE_URL || "http://localhost:4173";
const PHOTO = "IMG-20250913-WA0001.jpg";

const OUTPUTS = {
  // The PDF tool, the PDF dialog, the landing pages and the export guide
  example: "assets/img/whatsapp-to-pdf-example.webp",
  // The PDF tool's link preview
  preview: "static/whatsapp-to-pdf-preview.jpg",
  // The PDF card on the first screen
  thumb: "assets/img/home-feature-pdf.webp",
};

/** The part of the sample's picture with the two of them, as a photo. */
async function cropPhoto(browser) {
  const page = await browser.newPage();
  const source = await readFile(
    path.join(ROOT, "static/sample/ai/picture.jpg"),
  );
  const url = await page.evaluate(
    async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 768;
      canvas.getContext("2d").drawImage(image, 0, -285);
      return canvas.toDataURL("image/jpeg", 0.92);
    },
    `data:image/jpeg;base64,${source.toString("base64")}`,
  );
  await page.close();
  return Buffer.from(url.split(",")[1], "base64");
}

/** The sample chat, with a photo where its first one was left out. */
async function sampleExport(photo) {
  const chat = await readFile(
    path.join(ROOT, "static/sample/chat.txt"),
    "utf8",
  );
  const zip = new JSZip();
  zip.file(
    "WhatsApp Chat with Leo.txt",
    chat.replace("<Media omitted>", `${PHOTO} (file attached)`),
  );
  zip.file(PHOTO, photo);
  return {
    name: "WhatsApp Chat with Leo.zip",
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
}

/** One PDF from the tool, as a subscriber gets it. */
async function makePdf(browser, dir, file, { name, style, font, cover }) {
  const context = await browser.newContext({
    baseURL: BASE_URL,
    locale: "en-US",
    serviceWorkers: "block",
  });
  const page = await context.newPage();
  await preparePage(page);
  await stubCallable(page, "verifySubscription", activeSubscription());
  await page.goto("/subscribe?email=test@example.com&token=sub_test123");
  await page
    .getByRole("heading", { name: /your subscription is active/i })
    .waitFor();

  await page.goto("/tools/whatsapp-to-pdf");
  await page.locator("#dropzone-slot input[type=file]").setInputFiles(file);
  await page.locator('select[name="chat-me"]').selectOption("Emma");
  await page.locator(`label:has([data-style="${style}"])`).click();
  await page.locator('[data-controls="design"]').click();
  if (font) await page.locator(`label:has([data-font="${font}"])`).click();
  if (cover) {
    await page.locator("summary", { hasText: "Cover" }).click();
    await page.locator('input[name="chat-cover-title"]').fill(cover.title);
    await page
      .locator('textarea[name="chat-cover-dedication"]')
      .fill(cover.dedication);
    await page
      .locator('input[name="chat-cover-photo"]')
      .setInputFiles(cover.photo);
  }
  const download = page.waitForEvent("download", { timeout: 180_000 });
  await page.getByRole("button", { name: "Download now" }).click();
  const pdf = path.join(dir, `${name}.pdf`);
  await (await download).saveAs(pdf);
  await context.close();
  return pdf;
}

/** Page `number` of a PDF, as a data URL. */
async function pageImage(pdf, number) {
  const prefix = `${pdf}-${number}`;
  await run("pdftoppm", [
    ...["-png", "-r", "150", "-singlefile"],
    ...["-f", String(number), "-l", String(number)],
    pdf,
    prefix,
  ]);
  return `data:image/png;base64,${(await readFile(`${prefix}.png`)).toString("base64")}`;
}

/** The first page with `text` on it. */
async function findPage(pdf, text) {
  const { stdout } = await run("pdftotext", ["-l", "20", pdf, "-"]);
  const index = stdout.split("\f").findIndex((page) => page.includes(text));
  if (index < 0) throw new Error(`No page with "${text}" in ${pdf}`);
  return index + 1;
}

/** Three pages side by side, the cover in front. */
const sheets = ({ left, cover, right }, width, height) => `
  <style>
    * { margin: 0; box-sizing: border-box; }
    body { width: ${width}px; height: ${height}px; background: #e8eeec;
      position: relative; overflow: hidden; }
    img { position: absolute; width: 31.8%; border-radius: 0.5vw;
      box-shadow: 0 1.2vw 2.6vw rgba(20, 40, 35, 0.28); }
    .left { left: 3%; top: 10%; }
    .right { right: 3%; top: 10%; }
    .cover { left: 34.1%; top: 5%; }
  </style>
  <img class="left" src="${left}" />
  <img class="right" src="${right}" />
  <img class="cover" src="${cover}" />`;

/** Draws `html` and returns it encoded as `type`. */
async function draw(browser, html, width, height, scale, type, quality) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: scale,
  });
  await page.setContent(html);
  const png = (await page.screenshot()).toString("base64");
  // Playwright can't write WebP; the browser's canvas can.
  const url = await page.evaluate(
    async ([src, mime, q]) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d").drawImage(image, 0, 0);
      return canvas.toDataURL(mime, q);
    },
    [`data:image/png;base64,${png}`, type, quality],
  );
  await page.close();
  return Buffer.from(url.split(",")[1], "base64");
}

const dir = await mkdtemp(path.join(tmpdir(), "pdf-example-"));
const browser = await chromium.launch();
try {
  const photo = await cropPhoto(browser);
  const file = await sampleExport(photo);
  const [plain, romance] = await Promise.all([
    makePdf(browser, dir, file, { name: "plain", style: "iphone-light" }),
    makePdf(browser, dir, file, {
      name: "romance",
      style: "romance",
      font: "serif",
      cover: {
        title: "Emma & Leo",
        dedication: "Our first year",
        photo: { name: "cover.jpg", mimeType: "image/jpeg", buffer: photo },
      },
    }),
  ]);
  const pages = {
    left: await pageImage(plain, await findPage(plain, "pineapple pizza")),
    cover: await pageImage(romance, 1),
    right: await pageImage(plain, 2),
  };
  const results = {
    example: await draw(
      browser,
      sheets(pages, 1215, 566),
      ...[1215, 566, 2, "image/webp", 0.8],
    ),
    preview: await draw(
      browser,
      sheets(pages, 1200, 630),
      ...[1200, 630, 1, "image/jpeg", 0.85],
    ),
    thumb: await draw(
      browser,
      `<style>*{margin:0}img{display:block;width:240px}</style><img src="${pages.cover}">`,
      ...[240, 340, 1, "image/webp", 0.8],
    ),
  };
  for (const [key, data] of Object.entries(results)) {
    await writeFile(path.join(ROOT, OUTPUTS[key]), data);
    console.log(`${OUTPUTS[key]}  ${Math.round(data.length / 1024)} KB`);
  }
} finally {
  await browser.close();
  if (process.env.KEEP_PDFS) console.log(dir, await readdir(dir));
  else await rm(dir, { recursive: true });
}
