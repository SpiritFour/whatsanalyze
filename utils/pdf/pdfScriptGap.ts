import { toRaw } from "vue";
import { FONT_COVERAGE } from "~/utils/pdf/chatFontCoverage";
import { SCRIPT_FONT_COVERAGE } from "~/utils/pdf/scriptFontCoverage";
import { findScriptGap } from "~/utils/pdf/scriptGap";

/**
 * Where the PDF can't print a chat's letters (utils/pdf/scriptGap.js), for
 * the PDF dialog and the WhatsApp-to-PDF tool.
 */

export interface ScriptGap {
  /** Languages ("ja", "ko", "zh", "he", "th") or scripts ("Deva", "Arab"). */
  scripts: string[];
  /** Messages with letters the PDF can't draw, of `total` with text. */
  messages: number;
  total: number;
  /** A name has them: it would be missing from the cover and the bubbles. */
  names: boolean;
}

/**
 * What every PDF can draw: the default font, and the script fonts loaded for
 * the chats that need them (Japanese, Korean, Chinese, Hebrew; see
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
