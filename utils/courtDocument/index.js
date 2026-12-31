import { DELETED } from "~/utils/messengers/textExport";
import { formatExactTimestamp } from "~/utils/courtEvidence";
import de from "./de";
import en from "./en";

/**
 * The court transcript in the language chosen for the document, which is not
 * the page's: someone reading the site in German may file in the UK. The
 * messages themselves are never translated.
 *
 * Not in utils/translations: the site loads only the reader's language, and
 * the document may need another one.
 */
export const COURT_TEXTS = { en, de };

/** The languages on offer, each by its own name. */
export const COURT_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
];

/** The document language to start with: the page's if there is one. */
export function courtLanguageFor(locale) {
  return Object.hasOwn(COURT_TEXTS, locale) ? locale : "en";
}

// English dates day first, with the month as a word: "1 March 2025".
const INTL_LOCALE = { en: "en-GB", de: "de-DE" };

const fill = (text, values) =>
  text.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  );

/** Everything the document needs to say something in `language`. */
export function courtLanguage(language) {
  const code = courtLanguageFor(language);
  const texts = COURT_TEXTS[code];
  const intl = (options) => new Intl.DateTimeFormat(INTL_LOCALE[code], options);
  const number = new Intl.NumberFormat(INTL_LOCALE[code]);
  const day = intl({ day: "numeric", month: "long", year: "numeric" });
  const shortDay = intl({ day: "numeric", month: "short", year: "numeric" });
  const month = intl({ month: "long", year: "numeric" });

  /** The text for a key; with a `count`, its `_none` or `_one` twin. */
  function t(key, values = {}) {
    const twin =
      values.count === 0 ? "_none" : values.count === 1 ? "_one" : "";
    const text = texts[key + twin] ?? texts[key];
    if (text === undefined) throw new Error(`No court text "${key}"`);
    return fill(text, {
      ...values,
      ...(typeof values.count === "number"
        ? { count: number.format(values.count) }
        : {}),
    });
  }

  /**
   * A message's time. English keeps the ISO form courts compare; other
   * languages write the date their own way, with the month as a word.
   */
  function time(date, hasSeconds = true) {
    const iso = formatExactTimestamp(date, hasSeconds);
    if (!iso || code === "en") return iso;
    return `${shortDay.format(new Date(date))}, ${iso.slice(iso.indexOf(" ") + 1)}`;
  }

  return {
    code,
    t,
    time,
    number: (value) => number.format(value),
    /** A day given as YYYY-MM-DD. */
    day: (iso) => {
      const [y, m, d] = iso.split("-").map(Number);
      return day.format(new Date(y, m - 1, d));
    },
    /** A month given as YYYY-MM. */
    month: (iso) => {
      if (code === "en") return iso;
      const [y, m] = iso.split("-").map(Number);
      return month.format(new Date(y, m - 1, 1));
    },
    /** "2.4 MB" with the language's decimal mark. */
    size: (text) => (code === "en" ? text : text.replace(".", ",")),
    /** When it was made: the time, its offset and the zone's name. */
    madeAt(text, date = new Date()) {
      if (code === "en") return text;
      const offset = text.match(/\(UTC([^,)]+)/)?.[1] ?? "";
      const zone = zoneName(INTL_LOCALE[code], date);
      return `${time(date)} (UTC${offset}${zone ? `, ${zone}` : ""})`;
    },
    /** Placeholders for media, in this language (see below). */
    placeholders: (text) =>
      PLACEHOLDERS[code] ? withPlaceholders(text, PLACEHOLDERS[code]) : text,
  };
}

/** "Mitteleuropäische Zeit": the zone by name, summer and winter alike. */
function zoneName(locale, date) {
  try {
    return new Intl.DateTimeFormat(locale, { timeZoneName: "longGeneric" })
      .formatToParts(date)
      .find(({ type }) => type === "timeZoneName")?.value;
  } catch {
    // An older browser: the offset says it.
    return "";
  }
}

/**
 * What our importers write, in English, for media in exports that aren't
 * WhatsApp's (utils/messengers). In a WhatsApp chat the same words are the
 * export's own and stay as they are.
 */
const PLACEHOLDERS = {
  de: {
    attached: "Anhang",
    omitted: "weggelassen",
    edited: "<Diese Nachricht wurde bearbeitet>",
    deleted: "Diese Nachricht wurde gelöscht",
    viewOnce: "<Einmal-Ansicht weggelassen>",
    kinds: {
      photo: "Foto",
      image: "Foto",
      video: "Video",
      voice: "Sprachnachricht",
      audio: "Audio",
      sticker: "Sticker",
      GIF: "GIF",
      document: "Dokument",
      media: "Medien",
      "Contact card": "Kontakt",
    },
  },
};

const KINDS = Object.keys(PLACEHOLDERS.de.kinds).join("|");
const ATTACHED = new RegExp(`^<attached: (?:(${KINDS}) )?(.+)>$`, "gm");
const OMITTED = new RegExp(`^<(${KINDS}) omitted>`, "gm");

function withPlaceholders(text, words) {
  if (text === DELETED) return words.deleted;
  if (text === "view once omitted") return words.viewOnce;
  // First, as it may share its line with one of the others.
  const edited = / ?<This message was edited>$/;
  const suffix = edited.test(text) ? ` ${words.edited}` : "";
  return (
    text
      .replace(edited, "")
      .replace(
        ATTACHED,
        (_match, kind, file) =>
          `<${words.attached}: ${kind ? `${words.kinds[kind]} ` : ""}${file}>`,
      )
      .replace(
        OMITTED,
        (_match, kind) => `<${words.kinds[kind]} ${words.omitted}>`,
      ) + suffix
  );
}

/**
 * The PDF's file name. `period` is the selection of an excerpt
 * (utils/courtPeriod.js): its name says it is one.
 */
export function courtFileName({ language, name, period = null }) {
  const { t } = courtLanguage(language);
  return period
    ? t("fileNameExcerpt", { from: period.from, to: period.to, name })
    : t("fileName", { name });
}
