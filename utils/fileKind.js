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
