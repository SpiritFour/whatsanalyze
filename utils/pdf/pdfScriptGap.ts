import { toRaw } from "vue";
import { FONT_COVERAGE } from "~/utils/pdf/chatFontCoverage";
import { SCRIPT_FONT_COVERAGE } from "~/utils/pdf/scriptFontCoverage";
import { printedNames } from "~/utils/pdf/printedNames";
import { findScriptGap } from "~/utils/pdf/scriptGap";

/**
 * Where the PDF can't print a chat's letters (utils/pdf/scriptGap.js), and the
 * names it prints differently (utils/pdf/printedNames.js), for the PDF dialog
 * and the WhatsApp-to-PDF tool.
 */

export interface ScriptGap {
  /** Languages ("ja", "ko", "zh", "he", "th") or scripts ("Deva", "Arab"). */
  scripts: string[];
  /** Messages with letters the PDF can't draw, of `total` with text. */
  messages: number;
  total: number;
  /** Too many of the people would be left without their name. */
  names: boolean;
}

/**
 * What every PDF can draw: the default font, and the script fonts loaded for
 * the chats that need them (Japanese, Korean, Chinese, Hebrew, Arabic, …; see
 * utils/pdf/scriptFonts.ts). The chat tool's other fonts are only offered
 * when they cover the chat (utils/pdf/chatFonts.ts), and fall back to these.
 */
const DRAWABLE: Array<[number, number]> = [
  ...FONT_COVERAGE.default,
  ...SCRIPT_FONT_COVERAGE,
];

// One answer per chat: the dialog and the tool ask about the same one.
const cache = new WeakMap<object, ScriptGap | null>();

/** The chat's gap, or null when the PDF can print all of it. */
export function pdfScriptGap(chat: any): ScriptGap | null {
  const raw = chat && toRaw(chat);
  if (!raw?.chatObject) return null;
  if (cache.has(raw)) return cache.get(raw) ?? null;
  const gap = findScriptGap(
    {
      messages: raw.chatObject.map((message: any) => message.message),
      names: Object.keys(raw.personColorMap || {}),
    },
    DRAWABLE,
  ) as ScriptGap | null;
  cache.set(raw, gap);
  return gap;
}

/** Names the PDF prints differently, as { name: printed name }. */
export type PrintedNames = Record<string, string>;

/**
 * The chat's names the PDF can't draw as they are, with what it prints
 * instead. `person` is the reader's word for "Person" ("Person 2").
 */
export function pdfPrintedNames(chat: any, person: string): PrintedNames {
  const raw = chat && toRaw(chat);
  return printedNames(Object.keys(raw?.personColorMap || {}), DRAWABLE, person);
}

/**
 * The messages under those names, for the charts the PDF shows as pictures;
 * the same array where no name changes.
 */
export function withPrintedNames<T extends { author?: string }>(
  messages: T[],
  names: PrintedNames,
): T[] {
  if (!Object.keys(names).length) return messages;
  return messages.map((message) =>
    message.author && names[message.author]
      ? { ...message, author: names[message.author] }
      : message,
  );
}
