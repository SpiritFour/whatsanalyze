/**
 * What a picked file is, by its first bytes rather than its name.
 *
 * Android's file picker often hands over a chat export without its name's
 * ending and with no type, or with "application/octet-stream": a zip saved
 * from WhatsApp to Drive or Files can arrive as "WhatsApp Chat with Ana" or a
 * bare number. Read by its name, such a zip was taken for text and showed "no
 * messages" on the home page, and Wrapped turned it down as an unsupported type.
 */

// A zip starts with a local file header, or with the end record when empty.
const ZIP_SIGNATURES = [
  [0x50, 0x4b, 0x03, 0x04],
  [0x50, 0x4b, 0x05, 0x06],
];
const SNIFF_BYTES = 4096;
const KNOWN_ENDING = /\.(?:txt|zip|jsonl?|html?|csv)$/i;

/** Whether the name ends the way a chat export's does (.txt, .zip, .json …). */
export const hasChatEnding = (name) => KNOWN_ENDING.test(name ?? "");

/** "zip", "text", "binary" or "empty", from the file's first bytes. */
export async function sniffFileKind(file) {
  if (!file?.size) return "empty";
  let bytes;
  try {
    bytes = new Uint8Array(await file.slice(0, SNIFF_BYTES).arrayBuffer());
  } catch {
    // Unreadable here: let the reader that follows say why.
    return "text";
  }
  if (
    ZIP_SIGNATURES.some((signature) =>
      signature.every((byte, index) => bytes[index] === byte),
    )
  ) {
    return "zip";
  }
  // Text exports (UTF-8, as WhatsApp, Telegram and the rest write them) never
  // hold a zero byte; pictures, voice notes and PDFs nearly always do.
  return bytes.includes(0) ? "binary" : "text";
}

/**
 * The file as the rest of the site expects it: with the name ending and type
 * its content calls for, when it came without them. Anything else, including
 * a file whose name already says what it is, comes back as it was.
 */
export async function withRecognizedName(file) {
  if (!file || hasChatEnding(file.name)) return file;
  const kind = await sniffFileKind(file);
  const recognized =
    kind === "zip"
      ? { ending: ".zip", type: "application/zip" }
      : kind === "text"
        ? { ending: ".txt", type: "text/plain" }
        : null;
  if (!recognized) return file;
  return new File([file], `${file.name || "chat"}${recognized.ending}`, {
    type: recognized.type,
    lastModified: file.lastModified,
  });
}

/**
 * The file described for analytics, without its name: the ending, the type
 * the browser gave it and what its bytes are, e.g. "none|octet-stream|zip".
 */
export async function describeFileForAnalytics(file) {
  if (!file) return undefined;
  const ending = /\.([a-z0-9]{1,8})$/i.exec(file.name ?? "")?.[1];
  const type = String(file.type || "none")
    .replace(/^application\//, "")
    .slice(0, 40);
  return `${ending?.toLowerCase() ?? "none"}|${type}|${await sniffFileKind(file)}`;
}

const TEXT_ENDING = /\.(?:txt|jsonl?|html?|csv)$/i;

/** The same file as a zip: its name ending ".zip", its type a zip's. */
export const renamedAsZip = (file) =>
  new File([file], `${file.name.replace(TEXT_ENDING, "") || "chat"}.zip`, {
    type: "application/zip",
    lastModified: file.lastModified,
  });

/**
 * A zip whose name says text ("WhatsApp Chat with Ana.txt"), as a zip: some
 * Android apps keep the chat file's name for the export they saved. Read only
 * when asked, so a text file that reads fine costs nothing. Anything else
 * comes back as it was.
 */
export async function asZipIfNamedAsText(file) {
  if (!file || !TEXT_ENDING.test(file.name ?? "")) return file;
  return (await sniffFileKind(file)) === "zip" ? renamedAsZip(file) : file;
}

/**
 * The first line of a text file that gave no messages, as its shape only:
 * every digit a 9, every word an "a", an emoji a "*", invisible marks a "^",
 * the rest of the
 * punctuation as it is. "[26.08.19, 17:47:03] Jane Doe: hi" becomes
 * "[99.99.99, 99:99:99] a a: a": enough to see a date format the parser
 * doesn't know, and nothing anyone wrote.
 */
export async function firstLineShape(file) {
  if (!file?.size) return undefined;
  let text;
  try {
    text = await file.slice(0, SNIFF_BYTES).text();
  } catch {
    return undefined;
  }
  const line = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .find((l) => l.trim());
  if (!line) return undefined;
  return line
    .replace(/\p{Nd}/gu, "9")
    .replace(/[\p{L}\p{M}]+/gu, "a")
    .replace(/\p{Extended_Pictographic}/gu, "*")
    .replace(/\p{Cf}/gu, "^")
    .replace(/[^\s9a^\p{P}\p{S}]/gu, "?")
    .replace(/\s+/g, " ")
    .slice(0, 60);
}
