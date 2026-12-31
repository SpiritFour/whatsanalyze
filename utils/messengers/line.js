/**
 * LINE's chat export: in a chat, ≡ → Settings → Export chat history. One
 * chat, text only, a .txt in the phone's language:
 *
 *   [LINE] Chat history with Emma          ([LINE] Emmaとのトーク履歴)
 *   Saved on: 2026/12/03 10:00             (保存日時：2026/12/03 10:00)
 *
 *   2026/03/14(Sat)                        (2026/03/14(土), Sat, 03/14/2026)
 *   10:15<TAB>Emma<TAB>Morning!
 *   10:16<TAB>Emma<TAB>[Photo]
 *   10:17<TAB>Noah<TAB>"Two
 *   lines"
 *   10:18<TAB><TAB>Noah joined the group.
 *
 * Each day starts with a date line, each message with its time, sender and
 * text separated by tabs. A message over several lines is quoted. Media is
 * left out and named in brackets, a word that follows the phone's language.
 */
import { SYSTEM_AUTHOR } from "../systemMessages";
import {
  DELETED,
  MEDIA_MARKERS,
  MONTH_NAME,
  firstLine,
  linesOf,
  localDate,
  monthNumber,
  parseClock,
} from "./textExport";

const HEADER = /^\[LINE\]\s*(.*)$/i;

/** Is this LINE's export? Only its first line is looked at. */
export function isLineExport(text) {
  return HEADER.test(firstLine(text)?.trim() ?? "");
}

// The chat's name inside the header, in the languages LINE exports in.
const TITLES = [
  /^Chat history (?:with|in) (.+)$/i,
  /^Chats? with (.+)$/i,
  /^(.+?)とのトーク履歴$/,
  /^(.+?)のトーク履歴$/,
  /^與(.+?)的聊天記錄$/,
  /^(.+?)的聊天記錄$/,
  /^ประวัติ(?:การ)?แชท(?:กับ)?\s*(.+)$/,
  /^(.+?)(?:님)?과의 대화$|^(.+?)와의 대화$/,
];

function titleOf(header) {
  const rest = HEADER.exec(header.trim())?.[1].trim() ?? "";
  for (const pattern of TITLES) {
    const match = pattern.exec(rest);
    const name = match?.slice(1).find(Boolean);
    if (name) return name.replace(/^["“「『]|["”」』]$/g, "").trim();
  }
  return rest;
}

// Day lines. Year first: "2026/03/14(Sat)", "2026.03.14 Saturday",
// "2026年3月14日(土)". Year last: "Sat, 03/14/2026", "วันเสาร์, 14/03/2569".
// Spelled out: "Saturday, March 14, 2026".
const WEEKDAY = String.raw`\s*(?:[（(][^)）]*[)）]|[^\d\t:：]*)`;
const YEAR_FIRST = new RegExp(
  String.raw`^(\d{4})\s*[/.\-年]\s*(\d{1,2})\s*[/.\-月]\s*(\d{1,2})\s*[日.]?${WEEKDAY}$`,
);
const YEAR_LAST = new RegExp(
  String.raw`^(?:[^\d\t:：,]+,?\s*)?(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4})${WEEKDAY}$`,
);
const SPELLED = new RegExp(
  String.raw`^(?:[A-Za-z]+,?\s+)?(${MONTH_NAME})\.?\s+(\d{1,2}),?\s+(\d{4})$`,
  "i",
);

/**
 * Read a day line. `dayFirst` says how to read "03/04/2026", which LINE
 * writes month first in English and day first in Thai and most of Europe.
 */
function readDay(line, dayFirst) {
  const text = line.trim();
  if (!text || text.includes("\t")) return null;
  let match = YEAR_FIRST.exec(text);
  if (match) return localDate(+match[1], +match[2], +match[3]);
  match = YEAR_LAST.exec(text);
  if (match) {
    const [a, b] = [+match[1], +match[2]];
    return dayFirst ? localDate(+match[3], b, a) : localDate(+match[3], a, b);
  }
  match = SPELLED.exec(text);
  if (match) return localDate(+match[3], monthNumber(match[1]), +match[2]);
  return null;
}

/** Are this export's "dd/mm/yyyy" day lines day first? */
function isDayFirst(lines, header) {
  let dayFirst = /[฀-๿]/.test(header);
  for (const line of lines) {
    const match = YEAR_LAST.exec(line.trim());
    if (!match) continue;
    if (+match[1] > 12) return true;
    if (+match[2] > 12) return false;
  }
  return dayFirst;
}

const MEDIA = [
  ["photo", /^(?:photos?|images?|写真|画像|照片|相片|圖片|รูป(?:ภาพ)?|사진)$/i],
  ["video", /^(?:videos?|動画|影片|視訊|วิดีโอ|동영상)$/i],
  [
    "voice",
    /^(?:voice messages?|audio|ボイスメッセージ|語音訊息|語音|ข้อความเสียง|음성\s?메시지)$/i,
  ],
  ["sticker", /^(?:stickers?|スタンプ|貼圖|สติกเกอร์|스티커)$/i],
  ["gif", /^gif$/i],
  ["file", /^(?:files?|ファイル|檔案|ไฟล์|파일)$/i],
  ["contact", /^(?:contacts?|連絡先|聯絡資訊|联系人|รายชื่อติดต่อ|연락처)$/i],
];

function mediaMarker(text) {
  const match = /^\[([^\]]+)\]$/.exec(text.trim());
  if (!match) return null;
  const kind = MEDIA.find(([, pattern]) => pattern.test(match[1].trim()));
  return kind ? MEDIA_MARKERS[kind[0]] : null;
}

// "Emma unsent a message.", "Emmaがメッセージの送信を取り消しました",
// "Emma已收回訊息", "Emma ยกเลิกข้อความ".
const UNSENT =
  /\s*(?:unsent a message\.?|が?メッセージの送信を取り消しました。?|已?收回(?:了)?(?:一則)?訊息。?|ได้?ยกเลิก(?:การส่ง)?ข้อความ|님이 메시지 (?:전송을 )?취소했습니다\.?)$/i;

function messageOf(time, author, text) {
  if (UNSENT.test(text)) {
    const who = author || text.replace(UNSENT, "").trim();
    return who
      ? { ...time, author: who, message: DELETED }
      : { ...time, author: SYSTEM_AUTHOR, message: text };
  }
  if (!author) return { ...time, author: SYSTEM_AUTHOR, message: text };
  return { ...time, author, message: mediaMarker(text) ?? text };
}

/**
 * LINE quotes a message that runs over several lines: '"first' opens it and
 * the line ending in '"' closes it, with quotes inside doubled.
 */
const opensQuote = (text) =>
  text === '"' || (text.startsWith('"') && !text.endsWith('"'));

const unquote = (parts) =>
  parts.join("\n").replace(/"$/, "").replace(/""/g, '"');

/**
 * The one chat in a LINE export.
 *
 * @returns {Array<{ id: string, title: string, isGroup: boolean,
 *   messages: object[] }>}
 */
export function parseLineExport(text) {
  const lines = linesOf(text);
  const headerIndex = lines.findIndex((line) => line.trim());
  const header = lines[headerIndex] ?? "";
  const dayFirst = isDayFirst(lines, header);
  const messages = [];
  let day = null;
  let open = null; // a quoted message's lines, while it runs on

  for (const line of lines.slice(headerIndex + 1)) {
    if (open) {
      open.parts.push(line);
      open.message.message = unquote(open.parts);
      if (line.endsWith('"')) open = null;
      continue;
    }

    const newDay = readDay(line, dayFirst);
    if (newDay) {
      day = newDay;
      continue;
    }
    if (!day) continue; // the header: "Saved on: …"

    const fields = line.split("\t");
    const clock = fields.length > 1 ? parseClock(fields[0]) : null;
    if (clock) {
      const date = new Date(day);
      date.setHours(clock.hours, clock.minutes, clock.seconds ?? 0);
      const time = { date, hasSeconds: clock.seconds !== undefined };
      const author = fields.length > 2 ? fields[1].trim() : "";
      const body = fields.slice(fields.length > 2 ? 2 : 1).join("\t");
      if (author && opensQuote(body)) {
        const message = { ...time, author, message: "" };
        open = { message, parts: [body.slice(1)] };
        message.message = unquote(open.parts);
        messages.push(message);
        continue;
      }
      messages.push(messageOf(time, author, body.trim()));
      continue;
    }

    // A line that starts nothing new belongs to the message before it.
    const last = messages[messages.length - 1];
    if (last && line.trim() && last.author !== SYSTEM_AUTHOR)
      last.message = `${last.message}\n${line}`;
  }

  if (!messages.some(({ author }) => author !== SYSTEM_AUTHOR)) return [];
  const authors = new Set(
    messages.map(({ author }) => author).filter((a) => a !== SYSTEM_AUTHOR),
  );
  const rest = HEADER.exec(header.trim())?.[1] ?? "";
  return [
    {
      id: "line",
      title: titleOf(header) || "LINE chat",
      isGroup: authors.size > 2 || /^Chat history in /i.test(rest),
      messages,
    },
  ];
}
