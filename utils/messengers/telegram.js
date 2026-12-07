import { SYSTEM_AUTHOR } from "../systemMessages";

/** Telegram Desktop's result.json, from a single chat or an account export. */
export function readTelegramExport(text) {
  const json = text.trimStart();
  if (!json.startsWith("{")) return null;
  try {
    const data = JSON.parse(json);
    const account = Array.isArray(data?.chats?.list);
    const single =
      Array.isArray(data?.messages) &&
      typeof data.type === "string" &&
      /^(saved_messages|replies|(?:personal|bot)_chat|(?:private|public)_(?:group|supergroup|channel))$/.test(
        data.type,
      );
    return account || single ? data : null;
  } catch {
    return null;
  }
}

const asText = (value) => (typeof value === "string" ? value : "");

function bodyOf(row) {
  const parts = Array.isArray(row.text) ? row.text : row.text_entities;
  return typeof row.text === "string"
    ? row.text
    : (Array.isArray(parts) ? parts : [])
        .map((part) => asText(part?.text ?? part))
        .join("");
}

function attachmentPath(value) {
  if (typeof value !== "string" || value.startsWith("(")) return "";
  const path = value.replace(/\\/g, "/").replace(/^\.\//, "");
  return path &&
    path.split("/").every((part) => part && part !== ".." && part !== ".")
    ? path
    : "";
}

const MEDIA_LABELS = {
  voice_message: "voice",
  video_message: "video",
  video_file: "video",
  audio_file: "audio",
  animation: "GIF",
  sticker: "sticker",
};

function messageOf(row) {
  if (!row || (row.type !== "message" && row.type !== "service")) return null;
  const seconds = Number(row.date_unixtime);
  const date =
    row.date_unixtime && Number.isFinite(seconds)
      ? new Date(seconds * 1000)
      : new Date(typeof row.date === "string" ? row.date : NaN);
  if (Number.isNaN(date.getTime())) return null;

  const fileName = attachmentPath(row.photo) || attachmentPath(row.file);
  const label = row.photo
    ? "photo"
    : Object.hasOwn(MEDIA_LABELS, row.media_type)
      ? MEDIA_LABELS[row.media_type]
      : undefined;
  const marker = fileName
    ? `<attached: ${label ? label + " " : ""}${fileName}>`
    : label || row.file
      ? `<${label || "media"} omitted>`
      : "";
  const body = bodyOf(row);
  const text = [marker, body].filter(Boolean).join("\n");
  const action = asText(row.action).replaceAll("_", " ");
  const message = text || (row.type === "service" ? action : "");
  if (!message) return null;
  return {
    date,
    author:
      row.type === "service"
        ? SYSTEM_AUTHOR
        : asText(row.from).trim() ||
          asText(row.actor).trim() ||
          asText(row.from_id) ||
          asText(row.actor_id) ||
          SYSTEM_AUTHOR,
    message:
      row.edited || row.edited_unixtime
        ? `${message} <This message was edited>`
        : message,
    ...(fileName ? { attachment: { fileName } } : {}),
  };
}

export function parseTelegramExport(data) {
  const chats = data.chats?.list ?? [data];
  return chats.flatMap((chat, index) => {
    if (!Array.isArray(chat?.messages)) return [];
    const messages = chat.messages.map(messageOf).filter(Boolean);
    if (!messages.some(({ author }) => author !== SYSTEM_AUTHOR)) return [];
    return [
      {
        id: `${chat.type ?? "chat"}:${chat.id ?? index}`,
        title: asText(chat.name).trim() || "Telegram chat",
        isGroup: /group|channel/.test(chat.type),
        messages,
      },
    ];
  });
}
