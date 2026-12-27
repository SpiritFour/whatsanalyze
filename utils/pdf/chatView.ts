import { isSystemMessage } from "~/utils/courtEvidence";
import {
  messageAttachments,
  withoutAttachmentMarker,
} from "~/utils/messageAttachments";
import { contrast, resolveStyle, textOn } from "~/utils/pdf/chatDesign";
import { allChatFontFaceCss, chatFontFamily } from "~/utils/pdf/chatFonts";
import { messageToHtml } from "~/utils/pdf/emoji";
import { block, emojiText, words, wrapWords } from "~/utils/pdf/html";
import { TEXT_SIZES } from "~/utils/pdf/chatStyles";
import type { ChatStyle, ChatViewOptions } from "~/utils/pdf/chatStyles";
import type { ChatCoverContent, ChatOutroContent } from "~/utils/pdf/chatPages";
import type { ChatAnalysisLabels } from "~/utils/pdf/chatAnalysis";
import { getAttachment, getAttachmentBytes } from "~/utils/attachments";
import {
  formatDuration,
  isVoiceAttachment,
  voiceDuration,
  voiceIcon,
  waveform,
} from "~/utils/pdf/voiceNote";
import type { AttachmentSource } from "~/utils/attachments";
import type { PrintedNames } from "~/utils/pdf/pdfScriptGap";
import { withoutFancyLetters } from "~/utils/pdf/printedNames";

/**
 * The chat, drawn like the conversation on a phone, as one piece of HTML that
 * three consumers share:
 *
 * - the live preview on the WhatsApp-to-PDF page (inside a shadow root),
 * - the browser's own print dialog (`@media print` below, and the `chat` named
 *   page in `chatPrintGlobalCss`),
 * - the PDF engine, which lays the same markup out and transcribes it
 *   (utils/pdf/chatPdf.ts).
 *
 * So what the preview shows is what the PDF prints: one template, one
 * stylesheet. Everything is under `.cv-root` and `cv-` class names, so it can
 * sit in a page without leaking styles into it.
 */

export const CHAT_CHAPTER = "chat";

/** `@page { size }` for each paper. */
const PAGE_SIZE_CSS: Record<string, string> = {
  a4: "A4",
  letter: "letter",
  a5: "A5",
};

export interface ChatViewMessage {
  author: string;
  message: string;
  date: Date | string;
  isSystem: boolean;
  media?: { dataUrl: string; format: string } | null;
  /**
   * A voice message: its length in seconds where the export has the file,
   * and what was said, where it was transcribed (Pro, utils/transcribe).
   */
  voice?: {
    duration: number | null;
    seed: string;
    transcript?: string;
  } | null;
}

export interface ChatViewLabels {
  /** "161 messages · 2 Jan 2021 – 25 Jul 2021" */
  subtitle: string;
  /** Shown after the last message of a preview; empty for the full chat. */
  notice?: string;
  /** The PDF's first page (utils/pdf/chatPages.ts). */
  cover?: ChatCoverContent;
  /** The PDF's last page, on a preview only. */
  outro?: ChatOutroContent | null;
  /** The analysis pages after the cover (utils/pdf/chatAnalysis.ts). */
  analysis?: ChatAnalysisLabels;
  /** An importer's media placeholders in the reader's language. */
  media?: Record<string, string>;
}

export interface ChatViewDocument {
  title: string;
  labels: ChatViewLabels;
  messages: ChatViewMessage[];
  colors: Record<string, string>;
  locale: string;
  /** Profile pictures by participant (data URLs), where uploaded (Pro). */
  avatars?: Record<string, string>;
  /** Names printed differently, for want of letters in the PDF's fonts. */
  names?: PrintedNames;
  /** Messages per month in the whole document, for the compact book layout
   * (a part rendered alone cannot count the months it does not hold). */
  monthCounts?: Record<string, number>;
}

type Context = "screen" | "pdf";

/** Messages whose text is only the "file attached" line of a shown photo. */
function isAttachmentLine(text: string, fileName: string): boolean {
  const trimmed = text.trim();
  return (
    !trimmed.includes("\n") &&
    trimmed.includes(fileName) &&
    trimmed.length <= fileName.length + 24
  );
}

async function toDataUrl(data: Uint8Array, mimeType: string): Promise<string> {
  const blob = new Blob([data as Uint8Array<ArrayBuffer>], { type: mimeType });
  return await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/**
 * The chat's messages as the view needs them, with photos read from the
 * export and voice bubbles prepared for both the HTML preview and PDF.
 */
export async function prepareChatMessages(
  messages: any[],
  attachments: AttachmentSource[],
  participants: string[],
  {
    showMedia,
    transcripts = {},
    mediaLabels = {},
    names = {},
  }: {
    showMedia: boolean;
    /** Voice message transcripts by file name, where made (Pro). */
    transcripts?: Record<string, string>;
    /** Placeholder → its words in the reader's language (chatMediaLabels). */
    mediaLabels?: Record<string, string>;
    /** Names printed differently, for the lines that mention them. */
    names?: PrintedNames;
  },
): Promise<ChatViewMessage[]> {
  const known = new Set(participants);
  const prepared: ChatViewMessage[] = [];

  // A photo per preview bubble, without changing the source message count.
  const viewMessages = messages.flatMap((message) => [
    message,
    ...messageAttachments(message)
      .slice(1)
      .map((attachment) => ({
        ...message,
        attachment,
        message: attachment.label || `<attached: ${attachment.fileName}>`,
      })),
  ]);
  for (const message of viewMessages) {
    const isSystem = isSystemMessage(message, known);
    let media: ChatViewMessage["media"] = null;
    let text: string = message.message || "";
    text = mediaLabels[text] ?? text;

    const fileName = message.attachment?.fileName;
    let voice: ChatViewMessage["voice"] = null;
    // A voice message is part of the conversation, photos on or off: drawn
    // as WhatsApp draws it instead of as its file name.
    if (isVoiceAttachment(fileName, text)) {
      let bytes: Uint8Array | undefined;
      try {
        bytes = await getAttachmentBytes(fileName, attachments);
      } catch {
        bytes = undefined;
      }
      voice = {
        duration: await voiceDuration(bytes, fileName),
        seed: fileName,
        transcript: transcripts[fileName] || undefined,
      };
      text = isAttachmentLine(text, fileName)
        ? ""
        : withoutAttachmentMarker(text, fileName);
    } else if (showMedia && fileName) {
      try {
        const attachment = await getAttachment(fileName, attachments);
        if (attachment.mimeTypeData.renderInPDF && attachment.src) {
          const isPng =
            attachment.mimeTypeData.mimeTypeEnding.toLowerCase() === "png";
          media = {
            dataUrl: await toDataUrl(
              attachment.src,
              isPng ? "image/png" : "image/jpeg",
            ),
            format: isPng ? "PNG" : "JPEG",
          };
          text = isAttachmentLine(text, fileName)
            ? ""
            : withoutAttachmentMarker(text, fileName);
        }
      } catch (error) {
        console.error("Could not read an attachment for the chat view", error);
      }
    }

    // As the names over the bubbles: "Anna added Person 3", "@Person 3".
    for (const [name, printed] of Object.entries(names)) {
      text = text.replaceAll(name, printed);
    }
    text = withoutFancyLetters(text);

    prepared.push({
      author: message.author,
      message: text,
      date: message.date,
      isSystem,
      media,
      voice,
    });
  }

  return prepared;
}

function dayKey(date: Date | string): string {
  const value = new Date(date);
  return `${value.getFullYear()}-${value.getMonth()}-${value.getDate()}`;
}

function dayLabel(date: Date | string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(
      new Date(date),
    );
  } catch {
    return new Date(date).toDateString();
  }
}

function timeLabel(date: Date | string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(date));
  } catch {
    return "";
  }
}

function initials(name: string): string {
  const letters = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    // Two Arabic initials stay two letters, not a joined pair.
    .join(/\p{Script=Arabic}/u.test(name) ? "\u200c" : "");
  return letters.toUpperCase() || "?";
}

function nameColor(
  style: ChatStyle,
  colors: Record<string, string>,
  author: string,
): string {
  if (!style.colorNames) return style.name;
  const color = colors[author];
  // A participant's colour only where it reads on the incoming bubble: a
  // custom bubble colour can be anything.
  return color &&
    /^#[0-9a-f]{6}$/i.test(color) &&
    contrast(color, style.bubbleIn) >= 3
    ? color
    : style.name;
}

/**
 * Where a long chat rendered in parts left off, so the next part carries on
 * the same day and the same run of messages instead of starting afresh.
 */
export interface ChatViewState {
  previousDay: string;
  previousAuthor: string;
  /** Book layout: the month the last chapter opened with (YYYY-MM). */
  previousMonth?: string;
  /** Book layout: the chapter now being written, and each chapter's last
   * month, for a footer such as "March – April 2021". */
  chapter?: string;
  chapterEnds?: Record<string, string>;
}

/** Compact book layout: a month with fewer messages joins the page before. */
export const COMPACT_MONTH_LIMIT = 25;

/** Messages per month (YYYY-MM). */
export function countByMonth(
  messages: Array<{ date: Date | string }>,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const message of messages) {
    const key = monthKey(message.date);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}

function monthKey(date: Date | string): string {
  const value = new Date(date);
  return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}`;
}

function monthLabel(date: Date | string, locale: string): string {
  try {
    return new Intl.DateTimeFormat(locale, {
      month: "long",
      year: "numeric",
    }).format(new Date(date));
  } catch {
    return monthKey(date);
  }
}

/** A message's day as YYYY-MM-DD, in the local time zone like the export. */
function isoDay(date: Date | string): string {
  const value = new Date(date);
  return `${monthKey(value)}-${String(value.getDate()).padStart(2, "0")}`;
}

/**
 * The messages a document shows, after the content filters: WhatsApp's own
 * notices left out on request, and only the chosen days. The preview, the
 * printout and the PDF all go through this, so they count the same messages.
 */
export function filterChatMessages<
  T extends { author?: string; date: Date | string },
>(
  messages: T[],
  options: Pick<ChatViewOptions, "hideSystem" | "from" | "to">,
  participants: string[],
): T[] {
  const known = new Set(participants);
  const { hideSystem, from, to } = options;
  if (!hideSystem && !from && !to) return messages;
  return messages.filter((message) => {
    if (hideSystem && isSystemMessage(message, known)) return false;
    const day = isoDay(message.date);
    if (from && day < from) return false;
    if (to && day > to) return false;
    return true;
  });
}

/** At most this many circles in a group's header; the rest become "+N". */
const MAX_AVATARS = 5;

/**
 * The circles at the start of the chat header: the other person in a
 * one-on-one chat, every other member of a group. A circle shows the
 * uploaded picture where there is one, otherwise the initials on the
 * participant's colour, in whichever text colour reads on it.
 */
function avatarsHtml(
  people: string[],
  doc: ChatViewDocument,
  style: ChatStyle,
  sprite: Map<string, string>,
): string {
  if (!people.length) return "";
  const group = people.length > 1 ? " is-group" : "";
  const circles = faceCircles(people, doc, style, sprite, {
    max: MAX_AVATARS,
    className: `cv-avatar${group}`,
    more: `cv-avatar is-group" style="background:${style.dayBackground};color:${style.dayText}`,
  });
  return `<div class="cv-avatars">${circles.join("")}</div>`;
}

/**
 * One circle per person, at most `max` of them with the last one a "+N" for
 * the rest: the uploaded picture where there is one, otherwise the initials
 * on the participant's colour, in whichever text colour reads on it.
 */
function faceCircles(
  people: string[],
  faces: Pick<ChatViewDocument, "colors" | "avatars" | "names">,
  style: ChatStyle,
  sprite: Map<string, string>,
  { max, className, more }: { max: number; className: string; more: string },
): string[] {
  const shown = people.length > max ? people.slice(0, max - 1) : people;
  const rest = people.length - shown.length;

  const circles = shown.map((name) => {
    const photo = faces.avatars?.[name];
    if (photo) {
      return `<img class="${className} is-photo" src="${photo}" data-format="JPEG" alt="">`;
    }
    const color =
      faces.colors[name] && /^#[0-9a-f]{6}$/i.test(faces.colors[name])
        ? faces.colors[name]
        : style.name;
    return `<div class="${className}" style="background:${color};color:${textOn(
      color,
    )}">${emojiText(initials(faces.names?.[name] ?? name), sprite)}</div>`;
  });
  if (rest > 0) circles.push(`<div class="${more}">${words(`+${rest}`)}</div>`);
  return circles;
}

/** At most this many circles on the cover; the rest become "+N". */
const MAX_COVER_FACES = 8;

/**
 * The cover's row of circles: everyone in the chat, the person printing it
 * included. Styled by chatPagesCss (utils/pdf/chatPages.ts).
 */
export function coverFacesHtml(
  people: string[],
  faces: Pick<ChatViewDocument, "colors" | "avatars" | "names">,
  options: ChatViewOptions,
  sprite: Map<string, string> = new Map(),
): string {
  if (!people.length || options.cover?.faces === false) return "";
  const size = people.length > 4 ? " is-small" : "";
  const circles = faceCircles(people, faces, resolveStyle(options), sprite, {
    max: MAX_COVER_FACES,
    className: `cp-face${size}`,
    more: `cp-face cp-face-more${size}`,
  });
  return `<div class="cp-faces">${circles.join("")}</div>`;
}

/**
 * A voice message as WhatsApp draws it: the sender's picture (or initials)
 * with a microphone, a play button, a waveform from a dot, and below it the
 * length on the left and the time on the right.
 */
function voiceHtml(
  message: ChatViewMessage,
  doc: ChatViewDocument,
  style: ChatStyle,
  isOut: boolean,
  sprite: Map<string, string>,
  showTime: boolean,
): string {
  const voice = message.voice!;
  const ink = isOut ? (style.mutedOut ?? style.muted) : style.muted;
  const text = isOut ? (style.textOut ?? style.text) : style.text;
  const [face] = faceCircles([message.author], doc, style, sprite, {
    max: 1,
    className: "cv-voice-face",
    more: "cv-voice-face",
  });
  const mic = voiceIcon("mic", ink);
  const play = voiceIcon("play", ink);
  const bars = waveform(voice.seed)
    .map(
      (height) =>
        `<span class="cv-voice-bar" style="height:${height}px;background:${ink}"></span>`,
    )
    .join("");
  return `<div class="cv-voice">
      <div class="cv-voice-avatar">${face}${
        mic
          ? `<img class="cv-voice-mic" src="${mic}" data-format="PNG" alt="">`
          : ""
      }</div>
      ${play ? `<img class="cv-voice-play" src="${play}" data-format="PNG" alt="">` : ""}
      <div class="cv-voice-main">
        <div class="cv-voice-wave"><span class="cv-voice-dot" style="background:${text}"></span>${bars}</div>
        <div class="cv-voice-meta" style="color:${ink}">
          <span>${voice.duration ? words(formatDuration(voice.duration)) : ""}</span>
          ${showTime ? `<span>${words(timeLabel(message.date, doc.locale))}</span>` : ""}
        </div>
      </div>
    </div>${
      voice.transcript
        ? `<div class="cv-voice-transcript" dir="auto" style="border-color:${ink}">${wrapWords(
            messageToHtml(voice.transcript, sprite),
          )}</div>`
        : ""
    }`;
}

/** The whole chat view: header, day separators, bubbles, preview notice. */
export function chatViewHtml(
  doc: ChatViewDocument,
  options: ChatViewOptions,
  sprite: Map<string, string> = new Map(),
  part: { header?: boolean; state?: ChatViewState } = {},
): string {
  const { header = true, state = { previousDay: "", previousAuthor: "" } } =
    part;
  const style = resolveStyle(options);
  // Book layout: every month is its own chapter, so it starts a fresh page
  // and its pages can say which month they are in.
  const chapterOf = (date: Date | string) =>
    options.book ? `${CHAT_CHAPTER}-${monthKey(date)}` : CHAT_CHAPTER;
  let chapter =
    state.chapter ??
    (doc.messages.length ? chapterOf(doc.messages[0].date) : CHAT_CHAPTER);
  const chapterEnds = (state.chapterEnds ??= {});
  const monthCounts = doc.monthCounts ?? countByMonth(doc.messages);
  const others = Object.keys(doc.colors).filter((name) => name !== options.me);

  let html = "";
  if (header) {
    html += block(
      chapter,
      `<div class="cv-header">
       ${avatarsHtml(others, doc, style, sprite)}
       <div class="cv-header-text">
         <div class="cv-title">${emojiText(doc.title, sprite)}</div>
         <div class="cv-subtitle">${words(doc.labels.subtitle)}</div>
       </div>
     </div>`,
      { breakBefore: true, keepWithNext: true },
    );
  }

  let { previousDay, previousAuthor } = state;
  let previousMonth = state.previousMonth ?? "";

  for (const message of doc.messages) {
    if (options.book) {
      const month = monthKey(message.date);
      if (month !== previousMonth) {
        // Compact: a quiet month carries on where the last one ended, as
        // part of its chapter, instead of taking a page for two messages.
        const joins =
          options.bookCompact &&
          !!previousMonth &&
          (monthCounts[month] ?? 0) < COMPACT_MONTH_LIMIT;
        if (!joins) chapter = chapterOf(message.date);
        chapterEnds[chapter] = month;
        html += block(
          chapter,
          `<div class="cv-month">${words(monthLabel(message.date, doc.locale))}</div>`,
          // The chat's header shares the first month's page.
          { keepWithNext: true, breakBefore: !!previousMonth && !joins },
        );
        previousMonth = month;
        previousDay = "";
      }
    }

    const day = dayKey(message.date);
    if (day !== previousDay) {
      html += block(
        chapter,
        `<div class="cv-day"><span class="cv-day-label">${words(
          dayLabel(message.date, doc.locale),
        )}</span></div>`,
        { keepWithNext: true },
      );
      previousDay = day;
      previousAuthor = "";
    }

    if (message.isSystem) {
      html += block(
        chapter,
        `<div class="cv-system"><span class="cv-system-label">${wrapWords(
          messageToHtml(message.message, sprite),
        )}</span></div>`,
      );
      previousAuthor = "";
      continue;
    }

    const isOut = message.author === options.me;
    const isFollowUp = message.author === previousAuthor;
    previousAuthor = message.author;

    const name =
      options.showNames && !isOut && !isFollowUp
        ? `<div class="cv-name" style="color:${nameColor(
            style,
            doc.colors,
            message.author,
          )}">${emojiText(doc.names?.[message.author] ?? message.author, sprite)}</div>`
        : "";
    const media = message.media
      ? `<div class="cv-media"><img src="${message.media.dataUrl}" data-format="${message.media.format}" alt=""></div>`
      : "";
    const text = message.message
      ? `<div class="cv-text" dir="auto">${wrapWords(
          messageToHtml(message.message, sprite),
        )}</div>`
      : "";
    const time = options.showTimes
      ? `<div class="cv-time">${words(timeLabel(message.date, doc.locale))}</div>`
      : "";
    const voice = message.voice
      ? voiceHtml(message, doc, style, isOut, sprite, options.showTimes)
      : "";

    html += block(
      chapter,
      `<div class="cv-bubble${voice ? " is-voice" : ""}">${name}${media}${voice}${text}${
        voice ? "" : time
      }</div>`,
      {
        className: [
          "cv-msg",
          isOut ? "is-out" : "is-in",
          isFollowUp ? "is-follow-up" : "",
        ]
          .filter(Boolean)
          .join(" "),
      },
    );
  }

  state.previousDay = previousDay;
  state.previousAuthor = previousAuthor;
  state.previousMonth = previousMonth;
  state.chapter = chapter;

  if (doc.labels.notice) {
    html += block(
      chapter,
      `<div class="cv-notice">${words(doc.labels.notice)}</div>`,
    );
  }

  return html;
}

/**
 * The stylesheet, for one style and set of adjustments. `screen` adds the
 * wallpaper and padding the preview needs; in the PDF the page itself is the
 * wallpaper and the margins come from the page geometry.
 */
export function chatViewCss(
  options: ChatViewOptions,
  context: Context,
): string {
  const s = resolveStyle(options);
  const size = TEXT_SIZES[options.textSize];
  const small = Math.round(size * 0.78 * 10) / 10;
  const tiny = Math.round(size * 0.72 * 10) / 10;

  return `
.cv-root {
  font-family: ${chatFontFamily(options.font)};
  color: ${s.text};
  font-size: ${size}px;
  line-height: 1.4;
  text-align: left;
  ${
    context === "screen"
      ? `background: ${s.page}; padding: 16px 14px 20px; border-radius: 14px;
  /* The font mirrors brackets in Hebrew and Arabic once more than browsers. */
  font-feature-settings: "rtla" 0;`
      : "background: transparent;"
  }
}
.cv-root *, .cv-root *::before, .cv-root *::after { box-sizing: border-box; margin: 0; padding: 0; }
.cv-root img { border: 0; }

.cv-header {
  display: flex; align-items: center; gap: 12px;
  background: ${s.header}; color: ${s.headerText};
  border-radius: 12px; padding: 10px 14px; margin-bottom: 10px;
}
.cv-avatars { display: flex; flex: none; gap: 4px; }
.cv-avatar {
  flex: none; width: 38px; height: 38px; border-radius: 19px;
  display: flex; align-items: center; justify-content: center;
  color: #ffffff; font-weight: 700; font-size: 15px; line-height: 1;
}
.cv-avatar.is-group { width: 32px; height: 32px; border-radius: 16px; font-size: 12px; }
img.cv-avatar { display: block; }
.cv-header-text { min-width: 0; }
.cv-title { font-weight: 700; font-size: ${Math.round(size * 1.2)}px; overflow-wrap: anywhere; }
.cv-subtitle { color: ${s.headerMuted}; font-size: ${small}px; padding-top: 2px; }

.cv-month {
  font-size: ${Math.round(size * 2.1)}px; font-weight: 700; line-height: 1.2;
  color: ${textOn(s.page)}; padding: 18px 0 10px;
}

.cv-day { display: flex; justify-content: center; padding: 10px 0 8px; }
.cv-day-label {
  background: ${s.dayBackground}; color: ${s.dayText};
  font-size: ${small}px; border-radius: ${s.dayRadius}px; padding: 4px 12px;
}

.cv-system { display: flex; justify-content: center; padding: 2px 0 8px; }
.cv-system-label {
  max-width: 82%; text-align: center;
  background: ${s.systemBackground}; color: ${s.systemText};
  font-size: ${small}px; border-radius: 8px; padding: 5px 12px;
  white-space: pre-wrap; overflow-wrap: anywhere;
}

.cv-msg { display: flex; padding-top: 6px; }
.cv-msg.is-follow-up { padding-top: 2px; }
.cv-msg.is-out { justify-content: flex-end; }

.cv-bubble {
  max-width: 78%; min-width: 64px;
  border-radius: ${s.radius}px; padding: 6px 10px 5px;
  background: ${s.bubbleIn};
}
.is-out .cv-bubble { background: ${s.bubbleOut}; color: ${s.textOut ?? s.text}; }
.is-out .cv-time { color: ${s.mutedOut ?? s.muted}; }

.cv-name { font-weight: 700; font-size: ${small}px; padding-bottom: 2px; overflow-wrap: anywhere; }
/* A right-to-left message (dir="auto") sits at the right of its bubble. */
.cv-text { text-align: start; white-space: pre-wrap; overflow-wrap: anywhere; }
.cv-media { padding: 2px 0 4px; }
.cv-media img { display: block; max-width: 100%; max-height: 360px; border-radius: ${Math.max(
    4,
    s.radius - 6,
  )}px; }
.cv-time { color: ${s.muted}; font-size: ${tiny}px; text-align: right; padding-top: 1px; }

.cv-bubble.is-voice { padding: 8px 12px 6px 8px; }
.cv-voice { display: flex; align-items: center; gap: 10px; width: 270px; max-width: 100%; }
.cv-voice-avatar { position: relative; flex: none; width: 46px; height: 46px; }
.cv-voice-face {
  width: 46px; height: 46px; border-radius: 23px;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 16px; line-height: 1;
}
img.cv-voice-face { display: block; }
.cv-voice-mic { position: absolute; right: -5px; bottom: -3px; width: 18px; height: 18px; }
.cv-voice-play { flex: none; width: 20px; height: 20px; }
.cv-voice-main { flex: 1; min-width: 0; padding-top: 10px; }
.cv-voice-wave { display: flex; align-items: center; justify-content: space-between; height: 24px; overflow: hidden; }
.cv-voice-dot { flex: none; width: 12px; height: 12px; border-radius: 6px; margin-right: 2px; }
.cv-voice-bar { flex: none; width: 3px; border-radius: 2px; }
.cv-voice-meta {
  display: flex; justify-content: space-between;
  font-size: ${tiny}px; padding-top: 3px;
}
/* What was said, under the player: a quote line in the bubble's own ink. */
.cv-voice-transcript {
  max-width: 100%; box-sizing: border-box;
  margin: 6px 0 2px 4px; padding: 0 0 0 9px;
  border-left: 2px solid; text-align: start;
  white-space: pre-wrap; overflow-wrap: anywhere;
}

.cv-notice {
  margin-top: 16px; padding: 10px 14px; border-radius: 10px;
  background: ${s.header}; color: ${s.headerText};
  font-size: ${small}px; text-align: center;
}

/* Emoji: artwork in the PDF (see utils/pdf/emoji.ts), the system font on
   screen, sized the same either way. */
.cv-root .wa-emoji { display: inline-block; height: 1.15em; width: 1.15em; vertical-align: -0.2em; margin: 0 0.05em; }

@media print {
  .cv-root {
    padding: 0; border-radius: 0;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .cv-header, .cv-msg, .cv-system, .cv-notice { break-inside: avoid; page-break-inside: avoid; }
  .cv-day, .cv-header { break-after: avoid; page-break-after: avoid; }
  .cv-media img { max-height: 110mm; }
}
`;
}

/**
 * Document-level CSS for printing the chat with the browser's own print
 * dialog. It has to live in the page, not the preview's shadow root: fonts
 * and `@page` rules only apply from the document.
 *
 * While `html.cv-printing` is set (see the tool's beforeprint handler) only
 * `#cv-print-root` is printed, on A4 sheets in the style's colours.
 */
export function chatPrintGlobalCss(
  options: ChatViewOptions,
  fontFaceCss: string,
): string {
  const s = resolveStyle(options);
  const size = PAGE_SIZE_CSS[options.paper] ?? "A4";
  return `
${fontFaceCss}
${allChatFontFaceCss()}
@page chat { size: ${size}; margin: 12mm; background: ${s.page}; }
/* For engines without named pages (Safari): no page margins at all, so
   there is no white frame around the wallpaper and no room for the
   browser's own URL and date; the chat is inset by padding instead. */
@page { size: ${size}; margin: 0; }
#cv-print-root { display: none; }
@media print {
  html.cv-printing, html.cv-printing body {
    background: ${s.page} !important;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  html.cv-printing body > *:not(#cv-print-root) { display: none !important; }
  html.cv-printing #cv-print-root { display: block; page: chat; }
  @supports not (page: chat) {
    html.cv-printing #cv-print-root {
      padding: 12mm;
      -webkit-box-decoration-break: clone;
      box-decoration-break: clone;
    }
  }
}
`;
}
