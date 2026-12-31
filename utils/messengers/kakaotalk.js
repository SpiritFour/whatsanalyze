/**
 * KakaoTalk's chat export: chat room → ≡ → ⚙ → Export Messages. One chat,
 * as text, or zipped with its media. Kakao doesn't document the format, and
 * it differs between apps and languages:
 *
 *   Emma 님과 카카오톡 대화                 (KakaoTalk Chats with Emma)
 *   저장한 날짜 : 2026. 3. 17. 오후 11:30     (Date Saved : …)
 *
 *   Android, Korean   2026년 3월 14일 오후 7:12, Emma : 안녕
 *   iOS, Korean       2026. 3. 14. 오후 7:12, Emma : 안녕
 *   English           March 14, 2026 at 7:12 PM, Emma : Hi
 *   older phones      오후 7:12, 2026년 3월 14일, Emma : 안녕
 *   notices           2026. 3. 14. 오후 7:13, Noah님이 들어왔습니다.
 *
 *   Windows           --------------- 2026년 3월 14일 토요일 ---------------
 *                     [Emma] [오후 7:12] 안녕
 *
 *   macOS             Date,User,Message
 *                     2026-03-14 19:12:00,"Emma","안녕"
 *
 * A line that starts nothing new continues the message before it. Media is
 * named by a word ("사진", "Photo"), or by its file name when exported with
 * media.
 */
import { SYSTEM_AUTHOR } from "../systemMessages";
import {
  ATTACHMENT_NAME,
  DELETED,
  MEDIA_MARKERS,
  MONTH_NAME,
  linesOf,
  localDate,
  monthNumber,
  parseClock,
} from "./textExport";

const CSV_HEADER = /^Date,User,Message$/i;
const SAVED = /^(?:저장한 날짜|Date Saved)\s*:/i;
const TITLES = [
  /^(.+?)\s*님과 카카오톡 대화$/,
  /^(.+?)\s*카카오톡 대화$/,
  /^KakaoTalk Chats? with (.+?)$/i,
  /^Talk_.*$/i,
];

/** Is this KakaoTalk's export? Its first lines are looked at. */
export function isKakaoTalkExport(text) {
  const head = linesOf(String(text ?? "").slice(0, 4096))
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 3);
  if (!head.length) return false;
  return (
    CSV_HEADER.test(head[0]) ||
    /^[^:]*카카오톡 대화$|^KakaoTalk Chats?\b/i.test(head[0]) ||
    head.some((line) => SAVED.test(line))
  );
}

function titleOf(header) {
  for (const pattern of TITLES) {
    const match = pattern.exec(header);
    if (match?.[1]) return match[1].trim();
  }
  return "";
}

const CLOCK = String.raw`(?:오전|오후|AM|PM)?\s?\d{1,2}:\d{2}(?::\d{2})?(?:\s?(?:AM|PM))?`;

// A phone export's timestamp, each with the rest of the line.
const STAMPS = [
  // 2026년 3월 14일 오후 7:12
  new RegExp(
    String.raw`^(?<y>\d{4})년 (?<mo>\d{1,2})월 (?<d>\d{1,2})일\s+(?<t>${CLOCK})(?<rest>.*)$`,
  ),
  // 2026. 3. 14. 오후 7:12
  new RegExp(
    String.raw`^(?<y>\d{4})\.\s?(?<mo>\d{1,2})\.\s?(?<d>\d{1,2})\.?\s+(?<t>${CLOCK})(?<rest>.*)$`,
  ),
  // March 14, 2026 at 7:12 PM / March 14, 2026, 7:12 PM
  new RegExp(
    String.raw`^(?<mon>${MONTH_NAME})\.? (?<d>\d{1,2}),? (?<y>\d{4})(?: at|,) (?<t>${CLOCK})(?<rest>.*)$`,
    "i",
  ),
  // 2026-03-14 19:12
  new RegExp(
    String.raw`^(?<y>\d{4})-(?<mo>\d{2})-(?<d>\d{2})\s+(?<t>${CLOCK})(?<rest>.*)$`,
  ),
  // 오후 7:12, 2026년 3월 14일
  new RegExp(
    String.raw`^(?<t>${CLOCK}), (?<y>\d{4})년 (?<mo>\d{1,2})월 (?<d>\d{1,2})일(?<rest>.*)$`,
  ),
];

/** When a message was sent, and whether the export says it to the second. */
function timeFrom(groups) {
  const clock = parseClock(groups.t);
  if (!clock) return null;
  const month = groups.mon ? monthNumber(groups.mon) : Number(groups.mo);
  const date = localDate(
    Number(groups.y),
    month,
    Number(groups.d),
    clock.hours,
    clock.minutes,
    clock.seconds,
  );
  return date && { date, hasSeconds: clock.seconds !== undefined };
}

function readStamp(line) {
  for (const pattern of STAMPS) {
    const match = pattern.exec(line);
    if (!match) continue;
    const time = timeFrom(match.groups);
    if (time) return { time, rest: match.groups.rest };
  }
  return null;
}

// Day lines: "2026년 3월 14일 토요일", "Saturday, March 14, 2026", and on
// Windows either one between dashes.
const DAY_KO = /^(\d{4})년 (\d{1,2})월 (\d{1,2})일(?:\s+\S+요일)?$/;
const DAY_EN = new RegExp(
  String.raw`^(?:[A-Za-z]+, )?(${MONTH_NAME})\.? (\d{1,2}), (\d{4})$`,
  "i",
);

function readDay(line) {
  const text = line.replace(/^-{3,}\s*|\s*-{3,}$/g, "").trim();
  let match = DAY_KO.exec(text);
  if (match) return localDate(+match[1], +match[2], +match[3]);
  match = DAY_EN.exec(text);
  if (match) return localDate(+match[3], monthNumber(match[1]), +match[2]);
  return null;
}

const PC_MESSAGE = new RegExp(String.raw`^\[(.+?)\] \[(${CLOCK})\] ?(.*)$`);

// What a Windows export writes between messages without a time.
const PC_NOTICE =
  /님(?:이|께서) .+(?:초대(?:하였|했)습니다|나갔습니다|들어왔습니다|내보냈습니다)\.?$|님이 (?:나갔|들어왔)습니다\.?$|\b(?:joined|left) (?:this |the )?chat ?room\.?$|\binvited .+\.$/i;

const MEDIA = [
  ["photo", /^(?:사진|photo|사진 \d+장|\d+ photos)$/i],
  ["video", /^(?:동영상|video|동영상 \d+개|\d+ videos)$/i],
  ["sticker", /^(?:이모티콘|emoticons?|sticker)$/i],
  ["voice", /^(?:음성\s?메시지|voice (?:message|note)|audio)$/i],
  ["file", /^(?:파일|file)(?:: .+)?$/i],
  ["contact", /^(?:연락처|contact)$/i],
];

const DELETED_TEXT =
  /^(?:삭제된 메시지입니다|메시지가 삭제되었습니다|this message (?:has been|was) deleted|message deleted)\.?$/i;

function messageOf(time, author, text) {
  const body = text.trim();
  if (DELETED_TEXT.test(body)) return { ...time, author, message: DELETED };
  if (ATTACHMENT_NAME.test(body))
    return {
      ...time,
      author,
      message: `<attached: ${body}>`,
      attachment: { fileName: body },
    };
  const kind = MEDIA.find(([, pattern]) => pattern.test(body));
  return { ...time, author, message: kind ? MEDIA_MARKERS[kind[0]] : text };
}

/** A CSV with quoted fields that may hold commas, quotes and line breaks. */
function csvRows(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const source = String(text).replace(/^\uFEFF/, "");
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (field || row.length) rows.push([...row, field]);
  return rows;
}

function parseCsv(text) {
  return csvRows(text)
    .slice(1)
    .flatMap(([stamp, user, message]) => {
      const match =
        /^(\d{4})-(\d{2})-(\d{2})[ T](\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(
          stamp ?? "",
        );
      if (!match || message === undefined) return [];
      const date = localDate(
        +match[1],
        +match[2],
        +match[3],
        +match[4],
        +match[5],
        +(match[6] ?? 0),
      );
      if (!date) return [];
      const time = { date, hasSeconds: match[6] !== undefined };
      return user?.trim()
        ? [messageOf(time, user.trim(), message)]
        : [{ ...time, author: SYSTEM_AUTHOR, message }];
    });
}

function parseText(lines) {
  const messages = [];
  let day = null;
  let current = null;
  const continueWith = (line) => {
    if (current) current.message = `${current.message}\n${line}`;
  };

  for (const line of lines) {
    if (!line.trim()) {
      if (current) continueWith("");
      continue;
    }
    const stamp = readStamp(line);
    if (stamp && !stamp.rest.trim()) {
      current = null; // a timestamp alone: the day's first line
      continue;
    }
    if (stamp && stamp.rest.startsWith(",")) {
      const body = stamp.rest.slice(1).trimStart();
      const split = body.indexOf(" : ");
      current =
        split > 0
          ? messageOf(
              stamp.time,
              body.slice(0, split).trim(),
              body.slice(split + 3),
            )
          : { ...stamp.time, author: SYSTEM_AUTHOR, message: body };
      messages.push(current);
      if (current.author === SYSTEM_AUTHOR) current = null;
      continue;
    }

    const newDay = readDay(line);
    if (newDay) {
      day = newDay;
      current = null;
      continue;
    }

    const pc = day && PC_MESSAGE.exec(line);
    const clock = pc && parseClock(pc[2]);
    if (clock) {
      const date = new Date(day);
      date.setHours(clock.hours, clock.minutes, clock.seconds ?? 0);
      const time = { date, hasSeconds: clock.seconds !== undefined };
      current = messageOf(time, pc[1].trim(), pc[3]);
      messages.push(current);
      continue;
    }
    if (day && PC_NOTICE.test(line.trim())) {
      const last = messages[messages.length - 1];
      const follows = last && last.date >= day;
      messages.push({
        date: follows ? last.date : new Date(day),
        hasSeconds: follows ? last.hasSeconds : false,
        author: SYSTEM_AUTHOR,
        message: line.trim(),
      });
      current = null;
      continue;
    }
    continueWith(line);
  }

  // A message's trailing blank lines are the gap before the next day.
  for (const message of messages)
    message.message = message.message.replace(/\n+$/, "");
  return messages;
}

/**
 * The one chat in a KakaoTalk export.
 *
 * @returns {Array<{ id: string, title: string, isGroup: boolean,
 *   messages: object[] }>}
 */
export function parseKakaoTalkExport(text) {
  const lines = linesOf(text);
  const start = lines.findIndex((line) => line.trim());
  const header = (lines[start] ?? "").trim();
  const csv = CSV_HEADER.test(header);
  const messages = csv ? parseCsv(text) : parseText(lines.slice(start + 1));
  if (!messages.some(({ author }) => author !== SYSTEM_AUTHOR)) return [];

  const authors = new Set(
    messages.map(({ author }) => author).filter((a) => a !== SYSTEM_AUTHOR),
  );
  return [
    {
      id: "kakaotalk",
      title: (!csv && titleOf(header)) || "KakaoTalk chat",
      // A group's header lists its members: "Emma, Noah 님과 카카오톡 대화".
      isGroup: authors.size > 2 || (!csv && titleOf(header).includes(", ")),
      messages,
    },
  ];
}
