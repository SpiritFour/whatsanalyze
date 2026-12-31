import {
  PdfBuilder,
  anyEmoji,
  nextFrame,
  paintFrame,
  toDataUrl,
} from "~/utils/pdf/builder";
import { messageToHtml } from "~/utils/pdf/emoji";
import { pdfPrintedNames } from "~/utils/pdf/pdfScriptGap";
import { loadScriptFonts } from "~/utils/pdf/scriptFonts";
import { block, emojiText, words, wrapWords } from "~/utils/pdf/html";
import type { BlockOptions } from "~/utils/pdf/html";
import { A4 } from "~/utils/pdf/page";
import type { PageGeometry } from "~/utils/pdf/page";
import { getAttachment } from "~/utils/attachments";
import type { Attachment, AttachmentSource } from "~/utils/attachments";
import {
  buildCanonicalTranscript,
  buildMonthlyCounts,
  buildRoster,
  buildTranscript,
  formatExtractionTimestamp,
  formatFileSize,
  formatHash,
  sha256Hex,
} from "~/utils/courtEvidence";
import { courtLanguage } from "~/utils/courtDocument";
import { selectPeriod } from "~/utils/courtPeriod";
import { chatMessenger } from "~/utils/messengers/supported";

/**
 * The court evidence export: a sober, high-contrast transcript for courts and
 * authorities. Numbered lines, exact timestamps, SHA-256 fingerprints, an
 * exhibit index with the images themselves, and a signature page. Everything
 * but those images (and emoji artwork) is grayscale so it survives
 * photocopying, scanning and monochrome printing.
 *
 * Written as HTML/CSS and printed through the same pipeline as the visual
 * export (utils/pdf/builder.ts): the browser does the line breaking and column
 * layout, the emitter only transcribes it. The stylesheet is in millimetres
 * and points so it reads like the print spec it is.
 */

/** Name, size and SHA-256 of the uploaded export. */
export interface ChatSource {
  name?: string;
  size?: number;
  sha256?: string | null;
}

export interface RenderCourtPdfOptions {
  chat: any;
  attachments: AttachmentSource[];
  isSample?: boolean;
  source?: ChatSource | null;
  onProgress?: (_percent: number) => void;
  /** A4 (default) or US Letter, which US courts and lawyers file on. */
  paper?: "a4" | "letter";
  /** The language of the document's own words: "en" (default) or "de". */
  language?: string;
  /** Only these days (YYYY-MM-DD, both included); the whole chat without. */
  period?: { from: string; to: string } | null;
}

/** Wide left margin: room for two/four-hole punching, binding and stamps. */
export const COURT_GEOMETRY: PageGeometry = {
  ...A4,
  margin: { top: 26, right: 15, bottom: 22, left: 28 },
};

/** US Letter: same margins; the message column takes the extra width. */
const LETTER = { widthMm: 215.9, heightMm: 279.4 };

export function courtGeometry(paper: "a4" | "letter" = "a4"): PageGeometry {
  return paper === "letter" ? { ...COURT_GEOMETRY, ...LETTER } : COURT_GEOMETRY;
}

const SAMPLE_MESSAGE_COUNT = 100;
const ROWS_PER_BATCH = 150;
const CHAPTER = "court";

// Grays as the old jsPDF export used them (0–255 levels).
const GRAY = {
  muted: "#5a5a5a", // 90
  faint: "#787878", // 120
  rule: "#aaaaaa", // 170
  rowRule: "#d7d7d7", // 215
};

const COURT_CSS = `
.c-doc, .wa-block { color: #000; font-size: 9.5pt; line-height: 4.2mm; }

/* ---------- cover ---------- */
.c-title { font-size: 20pt; font-weight: 700; line-height: 8mm; }
.c-subtitle { font-size: 10.5pt; line-height: 5mm; padding-top: 0.5mm; }
.c-range { font-size: 12pt; font-weight: 700; line-height: 6mm; padding-top: 1mm; }
.c-note {
  font-size: 8.5pt; line-height: 4mm; color: ${GRAY.muted};
  padding-bottom: 1.5mm; border-bottom: 0.6mm solid #000; margin-bottom: 7mm;
}

.c-notice { border: 0.5mm solid #000; padding: 3mm 4mm 3.5mm; margin-bottom: 6mm; }
.c-notice-title { font-size: 9.5pt; font-weight: 700; line-height: 5mm; }
.c-notice-text { font-size: 8.5pt; line-height: 4.2mm; }

/* ---------- sections ---------- */
.c-heading {
  font-size: 11pt; font-weight: 700; line-height: 5mm;
  padding: 3mm 0 1.2mm; border-bottom: 0.4mm solid #000; margin-bottom: 2.5mm;
}
.c-space { height: 3mm; }

.c-kv { display: grid; grid-template-columns: 50mm 1fr; padding-bottom: 0.8mm; }
.c-kv-label { font-weight: 700; padding-right: 2mm; }
.c-kv-value { overflow-wrap: anywhere; white-space: pre-wrap; }

.c-paragraph { white-space: pre-wrap; }
.c-paragraph.is-small { font-size: 8.5pt; color: ${GRAY.muted}; padding-bottom: 4mm; }
.c-caption { font-size: 8pt; color: ${GRAY.muted}; padding-bottom: 1.5mm; }

/* ---------- tables ---------- */
.c-row { display: grid; column-gap: 2mm; }
.c-head {
  font-size: 8pt; font-weight: 700;
  padding-bottom: 0.8mm; border-bottom: 0.3mm solid #000; margin-bottom: 1.4mm;
}
.c-rule { border-bottom: 0.1mm solid ${GRAY.rowRule}; padding-bottom: 1.2mm; margin-bottom: 1.2mm; }
.c-meta { font-size: 8pt; }
.c-right { text-align: right; }
.c-nowrap { white-space: nowrap; }
.c-wrap { overflow-wrap: anywhere; white-space: pre-wrap; }

/* number · date & time · sender · message, at the old export's columns */
.c-transcript { grid-template-columns: 7mm 30mm 30mm 1fr; }
.c-no { color: ${GRAY.muted}; }
.c-time { color: ${GRAY.muted}; }
/* At most three lines of sender; the roster has every name in full. */
.c-sender { font-weight: 700; max-height: 12.6mm; overflow: hidden; overflow-wrap: anywhere; }
.c-message { overflow-wrap: anywhere; white-space: pre-wrap; }
.c-exhibit-ref { white-space: normal; }
/* What an excerpt leaves out, before its first and after its last message. */
.c-omitted { font-weight: 700; padding: 1mm 0 2.2mm; margin-bottom: 1.2mm; border-bottom: 0.3mm solid #000; }
.c-cont { position: absolute; left: 0; top: 0; font-size: 8pt; color: ${GRAY.muted}; }

.c-roster { grid-template-columns: 64mm 18mm 38mm 1fr; }
.c-index { grid-template-columns: 16mm 8mm 30mm 26mm 1fr; }
.c-index-detail { grid-column: 2 / -1; font-size: 7pt; color: ${GRAY.muted}; overflow-wrap: anywhere; }

/* Dates with the month as a word are wider than ISO ones. */
.is-long-dates.c-transcript { grid-template-columns: 7mm 33mm 29mm 1fr; }
.is-long-dates.c-roster { grid-template-columns: 58mm 20mm 38mm 1fr; }
.is-long-dates.c-index { grid-template-columns: 16mm 8mm 33mm 26mm 1fr; }

.c-months { grid-template-columns: 28mm 10mm repeat(4, 24mm); }
.c-months .is-empty { color: ${GRAY.faint}; }
.c-month-name { max-height: 8.4mm; overflow: hidden; overflow-wrap: anywhere; }

/* ---------- exhibit images ---------- */
.c-figure { padding-bottom: 8mm; }
.c-figure-caption { display: flex; gap: 3mm; font-size: 8pt; padding-bottom: 1mm; }
.c-figure-label { font-weight: 700; flex: none; }
/* one line: the index above has the full details */
.c-figure-text { color: ${GRAY.muted}; white-space: nowrap; overflow: hidden; }
.c-figure img { display: block; max-width: 100%; max-height: 115mm; }
.c-figure-missing { font-size: 8pt; color: ${GRAY.muted}; }

/* ---------- signature ---------- */
.c-signature { padding-top: 12mm; }
.c-signature-line {
  width: 80mm; border-top: 0.3mm solid #000; padding-top: 1mm;
  font-size: 8pt; color: ${GRAY.muted}; margin-bottom: 17mm;
}

.c-preview-title { font-size: 16pt; font-weight: 700; line-height: 8mm; }
`;

const pad = (lineNumber: number) => String(lineNumber).padStart(4, "0");

/** "U+12A0 U+1260": characters by number, where the font has no glyph. */
const codePoints = (text: string) =>
  Array.from(text)
    .map(
      (character) =>
        `U+${(character.codePointAt(0) as number).toString(16).toUpperCase().padStart(4, "0")}`,
    )
    .join(" ");

function courtBlock(html: string, options: BlockOptions = {}): string {
  return block(CHAPTER, html, options);
}

function heading(text: string, options: BlockOptions = {}): string {
  return courtBlock(
    `<div class="c-heading">${words(text.toUpperCase())}</div>`,
    {
      keepWithNext: true,
      ...options,
    },
  );
}

function keyValue(label: string, value: string | string[]): string {
  const lines = Array.isArray(value) ? value : [value || "—"];
  return courtBlock(
    `<div class="c-kv">
       <div class="c-kv-label">${words(label)}</div>
       <div class="c-kv-value">${lines.map((line) => `<div>${words(line)}</div>`).join("")}</div>
     </div>`,
  );
}

function paragraph(text: string, small = false): string {
  return courtBlock(
    `<div class="c-paragraph${small ? " is-small" : ""}">${words(text)}</div>`,
    { splittable: true },
  );
}

function noticeBox(title: string, text: string): string {
  return courtBlock(
    `<div class="c-notice">
       <div class="c-notice-title">${words(title)}</div>
       <div class="c-notice-text">${words(text)}</div>
     </div>`,
  );
}

function cells(cellsHtml: Array<{ html: string; className?: string }>): string {
  return cellsHtml
    .map(
      ({ html, className = "" }) => `<div class="${className}">${html}</div>`,
    )
    .join("");
}

function tableHeader(
  table: string,
  className: string,
  labels: Array<{ label: string; className?: string }>,
): string {
  return courtBlock(
    `<div class="c-row c-head ${className}">${cells(
      labels.map(({ label, className: cell }) => ({
        html: words(label),
        className: cell,
      })),
    )}</div>`,
    { tableHeader: table, keepWithNext: true },
  );
}

export async function renderCourtPdf(
  options: RenderCourtPdfOptions,
): Promise<Blob> {
  const {
    chat,
    attachments,
    isSample = false,
    source = null,
    onProgress,
    paper = "a4",
    language = "en",
    period = null,
  } = options;

  const doc = courtLanguage(language);
  const { t } = doc;

  const participants = Object.keys(chat.personColorMap || {});
  // The period as chosen on the page. One that covers every message leaves
  // nothing out, and is the whole chat; one without messages has no document.
  const selection = period ? selectPeriod(chat.chatObject, period) : null;
  if (selection && selection.count === 0) {
    throw new Error(`No messages to print: ${selection.status} period`);
  }
  const excerpt = selection?.status === "excerpt" ? selection : null;
  const chosen = excerpt
    ? chat.chatObject.slice(excerpt.first, excerpt.last + 1)
    : chat.chatObject;
  const messages = isSample ? chosen.slice(0, SAMPLE_MESSAGE_COUNT) : chosen;
  // An excerpt's times and numbers are those of the complete chat.
  const context = {
    ...(excerpt ? { chat: chat.chatObject, offset: excerpt.first } : {}),
    language: {
      time: doc.time,
      // In a WhatsApp chat these words are the export's own.
      placeholders:
        chatMessenger(chat) === "whatsapp" ? undefined : doc.placeholders,
    },
  };
  const { rows, exhibits, stats } = buildTranscript(
    messages,
    participants,
    context,
  );
  const roster = buildRoster(messages, participants, context);
  // Whole English documents print bare numbers, as they always have.
  const count = (value: number) =>
    excerpt || doc.code !== "en" ? doc.number(value) : String(value);
  /** What an excerpt is, for every text that says so. */
  const extent = excerpt && {
    first: doc.number(excerpt.first + 1),
    last: doc.number(excerpt.last + 1),
    total: doc.number(excerpt.total),
    omitted: doc.number(excerpt.total - excerpt.count),
    from: doc.day(excerpt.from),
    to: doc.day(excerpt.to),
  };
  // Names with letters no PDF font has: printed as said in the roster, which
  // gives those letters by number, so the record stays complete.
  const names = pdfPrintedNames(chat, t("person"));
  const printed = (name: string) => names[name] ?? name;

  // The source file is the better fingerprint, but it is gone once the chat
  // comes back from the browser session (e.g. after the Stripe redirect). The
  // transcript as printed is then hashed instead, and labelled as such.
  const sourceHash = source?.sha256 || null;
  const documentHash =
    sourceHash || (await sha256Hex(buildCanonicalTranscript(rows)));

  // Exhibits first: the annex needs every hash, and reading the media is the
  // slow part of a chat with many photos.
  const images = new Map<string, Attachment>();
  for (let index = 0; index < exhibits.length; index++) {
    const exhibit = exhibits[index];
    const attachment = await getAttachment(exhibit.fileName, attachments);
    const bytes = attachment.src;
    if (attachment.mimeTypeData.renderInPDF)
      images.set(exhibit.label, attachment);
    if (bytes) {
      exhibit.size = bytes.length;
      exhibit.sha256 = await sha256Hex(bytes);
    } else if (
      attachments.some((file) => file.name.includes(exhibit.fileName))
    ) {
      // a chat restored from the browser session keeps the file names of
      // its export but not the files themselves
      exhibit.notLoaded = true;
    }
    onProgress?.(((index + 1) / exhibits.length) * 15);
  }

  // Japanese, Korean, Chinese or Hebrew names and messages need their font.
  const fonts = await loadScriptFonts(
    [
      ...rows.map((row: any) => row.text),
      ...participants,
      ...exhibits.map((exhibit: any) => exhibit.fileName),
    ],
    doc.code,
  );
  const builder = await PdfBuilder.create({
    geometry: courtGeometry(paper),
    css: COURT_CSS,
    background: { value: null },
    fonts,
    language: doc.code,
    needsEmoji: anyEmoji([
      ...rows.map((row: any) => row.text),
      ...participants,
    ]),
  });

  const table = (className: string) =>
    doc.code === "en" ? className : `${className} is-long-dates`;

  try {
    //   ----- COVER PAGE
    let html = courtBlock(
      `<div class="c-title">${words(t(excerpt ? "titleExcerpt" : "title"))}</div>
       ${extent ? `<div class="c-range">${words(t("rangeLine", extent))}</div>` : ""}
       <div class="c-subtitle">${words(t(excerpt ? "subtitleExcerpt" : "subtitle"))}</div>
       <div class="c-note">${words(t("note"))}</div>`,
      { breakBefore: true },
    );

    if (isSample) {
      html += noticeBox(
        t("previewTitle"),
        t(excerpt ? "previewTextExcerpt" : "previewText"),
      );
    }

    html += heading(t("recordHeading"));
    if (extent) {
      html += keyValue(t("period"), t("periodValue", extent));
      html += keyValue(t("messageRange"), t("messageRangeValue", extent));
    }
    html += keyValue(t("sourceFile"), source?.name || t("sourceFileMissing"));
    if (source?.size)
      html += keyValue(
        t("sourceFileSize"),
        doc.size(formatFileSize(source.size)),
      );
    html += keyValue(
      sourceHash
        ? t(excerpt ? "hashExport" : "hashSource")
        : t(excerpt ? "hashExcerpt" : "hashTranscript"),
      formatHash(documentHash),
    );
    html += keyValue(
      t("verification"),
      sourceHash
        ? t("verifySource", { file: source?.name || t("verifySourceFile") })
        : t("verifyTranscript"),
    );
    const madeAt = new Date();
    html += keyValue(
      t("extracted"),
      doc.madeAt(formatExtractionTimestamp(madeAt), madeAt),
    );
    html += keyValue(
      t(excerpt ? "transcriptPeriodExcerpt" : "transcriptPeriod"),
      stats.start && stats.end
        ? t("timeRange", { from: stats.start, to: stats.end })
        : "—",
    );
    const precision = {
      seconds: { cover: "precisionSeconds", integrity: "integritySeconds" },
      minutes: { cover: "precisionMinutes", integrity: "integrityMinutes" },
      mixed: { cover: "precisionMixed", integrity: "integrityMixed" },
    }[stats.timePrecision as "seconds" | "minutes" | "mixed"];
    html += keyValue(t("precision"), t(precision.cover));
    html += keyValue(
      t(
        !excerpt
          ? "messageCount"
          : isSample
            ? "messageCountPreview"
            : "messageCountExcerpt",
      ),
      t(stats.system === 1 ? "messageCountValue_one" : "messageCountValue", {
        count: count(stats.total),
        system: count(stats.system),
      }),
    );
    html += keyValue(t("mediaCount"), count(stats.media));
    html += keyValue(t("deletedCount"), count(stats.deleted));
    html += keyValue(t("participantCount"), count(roster.length));
    if (excerpt) {
      html += courtBlock(
        `<div class="c-caption">${words(t(isSample ? "scopePreview" : "scopeExcerpt"))}</div>`,
      );
    }
    html += courtBlock('<div class="c-space"></div>');

    html += heading(t("rosterHeading"));
    const rosterCaption = [
      t(Object.keys(names).length ? "rosterCaptionNames" : "rosterCaption"),
    ];
    if (excerpt) {
      rosterCaption.push(t(isSample ? "rosterPreview" : "rosterExcerpt"));
      const others =
        buildRoster(chat.chatObject, participants).length - roster.length;
      if (others && !isSample)
        rosterCaption.push(t("rosterOthers", { count: others }));
    }
    html += courtBlock(
      `<div class="c-caption">${words(rosterCaption.join(" "))}</div>`,
      { keepWithNext: true },
    );
    html += tableHeader("roster", table("c-roster"), [
      { label: t("rosterName") },
      { label: t("rosterMessages"), className: "c-right" },
      { label: t("rosterFirst") },
      { label: t("rosterLast") },
    ]);
    for (const person of roster) {
      html += courtBlock(
        `<div class="c-row c-rule ${table("c-roster")}">${cells([
          {
            html:
              emojiText(printed(person.name), builder.sprite) +
              (names[person.name]
                ? `<div>${words(t("exportedAs", { codes: codePoints(person.name) }))}</div>`
                : ""),
            className: "c-wrap",
          },
          { html: words(count(person.messages)), className: "c-meta c-right" },
          { html: words(person.first), className: "c-meta c-nowrap" },
          { html: words(person.last), className: "c-meta c-nowrap" },
        ])}</div>`,
        { table: "roster" },
      );
    }
    html += courtBlock('<div class="c-space"></div>');

    html += heading(t("integrityHeading"));
    html += paragraph(
      extent
        ? t("integrityExcerpt", {
            ...extent,
            precision: t(precision.integrity),
            hash: [
              t(sourceHash ? "integrityHashExport" : "integrityHashExcerpt"),
              ...(exhibits.length ? [t("integrityHashFiles")] : []),
            ].join(" "),
          })
        : t("integrity", { precision: t(precision.integrity) }),
    );
    await builder.add(html);

    //   ----- TRANSCRIPT
    html = heading(t("transcriptHeading"), { breakBefore: true });
    html += tableHeader("transcript", table("c-transcript"), [
      { label: t("columnNumber") },
      { label: t("columnTime") },
      { label: t("columnSender") },
      { label: t("columnMessage") },
    ]);

    const omitted = (text: string) =>
      courtBlock(`<div class="c-omitted">${words(text)}</div>`, {
        table: "transcript",
      });
    if (excerpt) html += omitted(t("before", { count: excerpt.first }));

    for (let start = 0; start < rows.length; start += ROWS_PER_BATCH) {
      const batch = rows.slice(start, start + ROWS_PER_BATCH);
      for (const row of batch) {
        // The exhibit reference has to stay with the message it belongs to.
        const exhibitRef = row.exhibit
          ? `<div class="c-exhibit-ref">${words(t("exhibitReference", { label: row.exhibit }))}</div>`
          : "";
        html += courtBlock(
          `<div class="c-row c-rule ${table("c-transcript")}">${cells([
            {
              html: words(pad(row.lineNumber)),
              className: "c-meta c-no c-nowrap",
            },
            { html: words(row.timestamp), className: "c-meta c-time c-nowrap" },
            {
              html: emojiText(printed(row.speaker), builder.sprite),
              className: "c-meta c-sender",
            },
            {
              html:
                // Its own direction: a Hebrew or Arabic message runs from the
                // right, the reference below it that of the document.
                `<div dir="auto">${wrapWords(messageToHtml(row.text, builder.sprite))}</div>` +
                exhibitRef,
              className: "c-message",
            },
          ])}</div>
           <div class="c-cont" data-continuation>${words(t("continued"))}</div>`,
          { table: "transcript", splittable: true },
        );
      }
      await builder.add(html);
      html = "";
      onProgress?.(
        15 + ((start + batch.length) / Math.max(rows.length, 1)) * 75,
      );
      await nextFrame();
    }
    if (excerpt) {
      const rest = excerpt.count - rows.length;
      if (rest) html += omitted(t("previewRest", { count: rest }));
      html += omitted(t("after", { count: excerpt.total - excerpt.last - 1 }));
    }
    if (html) await builder.add(html);

    //   ----- ANNEX A: MEDIA EXHIBITS
    if (exhibits.length) {
      html = heading(t("exhibitsHeading"), {
        breakBefore: true,
      });
      html += paragraph(
        [
          t("exhibitsText"),
          ...(excerpt ? [t("exhibitsTextExcerpt")] : []),
        ].join(" "),
        true,
      );
      html += tableHeader("exhibits", table("c-index"), [
        { label: t("columnExhibit") },
        { label: t("columnLine") },
        { label: t("columnTime") },
        { label: t("columnSender") },
        { label: t("columnFile") },
      ]);

      for (const exhibit of exhibits) {
        const detail =
          `${exhibit.fileType || t("unknownType")} · ` +
          (exhibit.sha256
            ? `${doc.size(formatFileSize(exhibit.size ?? NaN))} · SHA-256 ${exhibit.sha256}`
            : exhibit.notLoaded
              ? t("notLoaded")
              : t("notContained"));
        html += courtBlock(
          `<div class="c-row c-rule ${table("c-index")} c-meta">${cells([
            { html: words(exhibit.label), className: "c-nowrap" },
            { html: words(pad(exhibit.lineNumber)), className: "c-nowrap" },
            { html: words(exhibit.timestamp), className: "c-nowrap" },
            {
              html: emojiText(printed(exhibit.sender), builder.sprite),
              className: "c-wrap",
            },
            { html: words(exhibit.fileName), className: "c-wrap" },
            { html: words(detail), className: "c-index-detail" },
          ])}</div>`,
          { table: "exhibits" },
        );
      }
      await builder.add(html);

      // The photos themselves, as contained in the export: JPEGs are embedded
      // byte for byte, so the image in the PDF is the file the hash identifies.
      const figures: string[] = [];
      for (const exhibit of exhibits) {
        const image = images.get(exhibit.label);
        if (!image?.src || !image.width || !image.height) continue;
        const isPng = image.mimeTypeData.mimeTypeEnding.toLowerCase() === "png";
        const dataUrl = await toDataUrl(
          image.src,
          isPng ? "image/png" : "image/jpeg",
        );
        figures.push(
          courtBlock(
            `<div class="c-figure">
               <div class="c-figure-caption">
                 <div class="c-figure-label">${words(exhibit.label)}</div>
                 <div class="c-figure-text">${words(
                   t("exhibitImageCaption", {
                     line: pad(exhibit.lineNumber),
                     time: exhibit.timestamp,
                     sender: printed(exhibit.sender),
                     file: exhibit.fileName,
                   }),
                 )}</div>
               </div>
               <img src="${dataUrl}" data-format="${isPng ? "PNG" : "JPEG"}" alt="">
             </div>`,
          ),
        );
      }
      if (figures.length) {
        await builder.add(
          heading(t("exhibitImagesHeading"), { breakBefore: true }) +
            figures.join(""),
        );
      }
    }

    //   ----- ANNEX B: MESSAGES PER MONTH
    const { people, months } = buildMonthlyCounts(
      messages,
      participants,
      // A preview stops short of the period's end.
      excerpt && !isSample ? excerpt : undefined,
    );
    if (months.length) {
      // per-person columns stop at four people, group chats get the total
      // only; a wider table would need landscape pages
      const perPerson = people.length <= 4;
      html = heading(t("monthsHeading"), { breakBefore: true });
      html += paragraph(
        [
          t("monthsText"),
          ...(excerpt ? [t("monthsTextExcerpt")] : []),
          ...(perPerson ? [] : [t("monthsPerPerson")]),
        ].join(" "),
        true,
      );
      html += courtBlock(
        `<div class="c-row c-head c-months">${cells([
          { html: words(t("columnMonth")) },
          { html: words(t("columnTotal")), className: "c-right" },
          ...(perPerson ? people : []).map((person: string) => ({
            html: words(printed(person)),
            className: "c-right c-month-name",
          })),
        ])}</div>`,
        { tableHeader: "months", keepWithNext: true },
      );
      for (const row of months) {
        // empty months in gray, so gaps stand out
        const empty = row.total ? "" : " is-empty";
        html += courtBlock(
          `<div class="c-row c-months c-meta">${cells([
            { html: words(doc.month(row.month)), className: empty },
            { html: words(count(row.total)), className: `c-right${empty}` },
            ...(perPerson ? row.perPerson : []).map((sent: number) => ({
              html: words(count(sent)),
              className: `c-right${empty}`,
            })),
          ])}</div>`,
          { table: "months" },
        );
      }
      await builder.add(html);
    }

    //   ----- DECLARATION / SIGNATURE PAGE
    html = heading(t("declarationHeading"), {
      breakBefore: true,
    });
    html += paragraph(
      extent ? t("declarationExcerpt", extent) : t("declaration"),
    );
    html += courtBlock('<div class="c-space" style="height:6mm"></div>');
    html += keyValue(
      t(
        !excerpt
          ? "fingerprint"
          : sourceHash
            ? "fingerprintExport"
            : "fingerprintExcerpt",
      ),
      formatHash(documentHash),
    );
    html += courtBlock(
      `<div class="c-signature">${[
        t("signaturePlace"),
        t("signature"),
        t("signatureName"),
      ]
        .map((label) => `<div class="c-signature-line">${words(label)}</div>`)
        .join("")}</div>`,
    );

    if (isSample) {
      html += courtBlock(
        `<div class="c-preview-title">${words(t("previewEndTitle"))}</div>`,
        { breakBefore: true },
      );
      html += paragraph(
        t(excerpt ? "previewEndTextExcerpt" : "previewEndText"),
      );
    }
    await builder.add(html);

    onProgress?.(100);
    await paintFrame();

    //   ----- RUNNING HEADER AND FOOTER ON EVERY SHEET
    const senders = roster.map((person) => printed(person.name));
    const participantsLabel =
      senders.length > 3
        ? t("moreParticipants", {
            names: senders.slice(0, 3).join(", "),
            count: senders.length - 3,
          })
        : senders.join(", ") || t("noParticipants");
    const hashSnippet = documentHash
      ? t(
          !excerpt
            ? "headerHash"
            : sourceHash
              ? "headerHashExport"
              : "headerHashExcerpt",
          { hash: documentHash.slice(0, 16) },
        )
      : "";
    const title = t(excerpt ? "documentTitleExcerpt" : "documentTitle", {
      participants: participantsLabel,
    });

    return await builder.finish(
      title,
      ({ doc: sheet, page, total, geometry }) => {
        const left = geometry.margin.left;
        const right = geometry.widthMm - geometry.margin.right;
        const contentWidth = right - left;

        const rule = (y: number) => {
          sheet.setDrawColor(170, 170, 170);
          sheet.setLineWidth(0.1);
          sheet.line(left, y, right, y);
        };

        sheet.setFontSize(7.5);
        sheet.setTextColor(90, 90, 90);
        const hashWidth = hashSnippet ? sheet.getTextWidth(hashSnippet) : 0;
        sheet.text(
          sheet.splitTextToSize(title, contentWidth - hashWidth - 6)[0],
          left,
          12,
        );
        if (hashSnippet) sheet.text(hashSnippet, right, 12, { align: "right" });
        rule(14.5);

        rule(geometry.heightMm - 16);
        sheet.text(
          t(isSample ? "footerPreview" : "footer"),
          left,
          geometry.heightMm - 11,
        );
        sheet.text(t("page", { page, total }), right, geometry.heightMm - 11, {
          align: "right",
        });
      },
    );
  } finally {
    builder.destroy();
  }
}
