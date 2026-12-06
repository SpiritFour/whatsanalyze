import { SYSTEM_AUTHOR } from "../systemMessages";

export const FACEBOOK_THREAD_FILE = /(?:^|\/)message_\d+\.json$/i;
export const FACEBOOK_HTML = /(?:^|\/)message_\d+\.html$/i;
export const FACEBOOK_JSON_REQUIRED = "facebook_json_required";

const text = (value) => (typeof value === "string" ? value : "");
const array = (value) => (Array.isArray(value) ? value : []);
const decoder = new TextDecoder("utf-8", { fatal: true });

/** Repair Meta's byte-escaped exports while preserving already-correct Unicode. */
export function facebookText(value) {
  return text(value).replace(
    /[\xc2-\xdf][\x80-\xbf]|[\xe0-\xef][\x80-\xbf]{2}|[\xf0-\xf4][\x80-\xbf]{3}/g,
    (run) => {
      try {
        return decoder.decode(
          Uint8Array.from(run, (char) => char.charCodeAt(0)),
        );
      } catch {
        return run;
      }
    },
  );
}

export function readFacebookExport(input) {
  const json = input.trimStart();
  if (!json.startsWith("{")) return null;
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data?.participants) || !Array.isArray(data?.messages))
      return null;
    return data.messages.some(
      (row) =>
        row &&
        typeof row === "object" &&
        (("timestamp_ms" in row && "sender_name" in row) ||
          ("timestamp" in row && "senderName" in row)),
    )
      ? data
      : null;
  } catch {
    return null;
  }
}

export function facebookTitle(data) {
  return (
    facebookText(data.title || data.threadName).trim() ||
    data.participants
      .map((person) => facebookText(person?.name ?? person).trim())
      .filter(Boolean)
      .join(", ") ||
    "Messenger chat"
  );
}

/** Local paths only. Remote shares stay text and are never fetched. */
export function facebookMediaPath(value) {
  const path = text(value).replace(/\\/g, "/").replace(/^\.\//, "");
  return path &&
    !path.includes(":") &&
    path.split("/").every((part) => part && part !== "." && part !== "..")
    ? path
    : "";
}

const MEDIA_FIELDS = {
  photos: "photo",
  videos: "video",
  audio_files: "voice",
  audio: "voice",
  gifs: "GIF",
  files: "",
  media: "",
};

function mediaLabel(item, fileName) {
  const mime = text(
    item?.mimeType ?? item?.mime_type ?? item?.type,
  ).toLowerCase();
  if (
    mime.startsWith("audio") ||
    /(?:^|\/)(?:audio|audio_files)\//i.test(fileName)
  )
    return "voice";
  return "";
}

function attachmentsOf(row) {
  const fields = Object.entries(MEDIA_FIELDS).flatMap(([key, label]) =>
    array(row[key]).map((item) => ({ item, label })),
  );
  if (row.sticker) fields.push({ item: row.sticker, label: "sticker" });
  const files = new Map();
  for (const { item, label } of fields) {
    const fileName = facebookMediaPath(item?.uri ?? item);
    if (!fileName || files.has(fileName)) continue;
    const kind = label || mediaLabel(item, fileName);
    files.set(fileName, {
      fileName,
      label: `<attached: ${kind ? kind + " " : ""}${fileName}>`,
    });
  }
  return [...files.values()];
}

function messageOf(row) {
  if (!row || typeof row !== "object") return null;
  const stamp = row.timestamp_ms ?? row.timestamp;
  if (typeof stamp !== "number" && (typeof stamp !== "string" || !stamp.trim()))
    return null;
  const time = Number(stamp);
  const date = new Date(
    row.timestamp_ms == null && Math.abs(time) < 1e11 ? time * 1000 : time,
  );
  if (Number.isNaN(date.getTime())) return null;
  const author =
    facebookText(row.sender_name ?? row.senderName).trim() || SYSTEM_AUTHOR;
  if (row.is_unsent || row.isUnsent) {
    return { author, date, message: "This message was deleted" };
  }
  const [first, ...rest] = attachmentsOf(row);
  const body = facebookText(row.content ?? row.text);
  const link = text(row.share?.link);
  const message = [
    first?.label,
    body,
    !body.includes(link) && /^https?:\/\//i.test(link) ? link : "",
  ]
    .filter(Boolean)
    .join("\n");
  if (!message && !first) return null;
  return {
    author,
    date,
    message,
    ...(first ? { attachment: { fileName: first.fileName } } : {}),
    ...(rest.length ? { additionalAttachments: rest } : {}),
  };
}

/** The Accounts Center shards start with the newest messages. */
export function parseFacebookShards(shards) {
  return shards
    .flatMap(({ messages }) =>
      messages.map(messageOf).filter(Boolean).reverse(),
    )
    .sort((a, b) => a.date - b.date);
}
