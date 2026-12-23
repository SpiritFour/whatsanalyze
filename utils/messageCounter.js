import { chatDurationInDays, participantMessages } from "~/utils/utils";

const pad = (value) => String(value).padStart(2, "0");
/** YYYY-MM-DD on the wall clock, which is what the parser builds dates from. */
const localDay = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export function analyzeMessages(messages, parseDurationMs = 0) {
  const validMessages = participantMessages(messages);

  if (validMessages.length === 0) {
    return null;
  }

  const sorted = [...validMessages].sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  );

  const startDate = sorted[0].date;
  const endDate = sorted[sorted.length - 1].date;
  // Same calendar-day span the analyzer reports, so the two pages agree.
  const totalDays = Math.max(1, chatDurationInDays(startDate, endDate));

  let totalLines = 0;
  let totalChars = 0;
  const participantMap = new Map();
  const dayCounts = new Map();

  for (const msg of sorted) {
    const lines = msg.message ? msg.message.split("\n").length : 1;
    const chars = msg.message ? msg.message.length : 0;
    totalLines += lines;
    totalChars += chars;

    // Day bucket for busiest day, by the export's own clock: read as UTC, a
    // message sent just after midnight counted for the day before.
    const dayKey = localDay(msg.date);
    dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);

    if (!participantMap.has(msg.author)) {
      participantMap.set(msg.author, {
        name: msg.author,
        messageCount: 0,
        lineCount: 0,
        charCount: 0,
        wordsCount: 0,
      });
    }

    const p = participantMap.get(msg.author);
    p.messageCount += 1;
    p.lineCount += lines;
    p.charCount += chars;
    p.wordsCount += msg.message
      ? msg.message.trim().split(/\s+/).filter(Boolean).length
      : 0;
  }

  const totalMessages = sorted.length;
  const avgMessagesPerDay = Math.round((totalMessages / totalDays) * 10) / 10;

  // Busiest day
  let maxDayKey = "";
  let maxDayCount = 0;
  for (const [dayKey, count] of dayCounts.entries()) {
    if (count > maxDayCount) {
      maxDayCount = count;
      maxDayKey = dayKey;
    }
  }

  const participants = Array.from(participantMap.values())
    .map((p) => {
      const percentage = Math.round((p.messageCount / totalMessages) * 100);
      const avgChars =
        p.messageCount > 0 ? Math.round(p.charCount / p.messageCount) : 0;
      return {
        ...p,
        percentage,
        avgCharsPerMessage: avgChars,
      };
    })
    .sort((a, b) => b.messageCount - a.messageCount);

  return {
    totalMessages,
    totalLines,
    totalChars,
    totalDays,
    avgMessagesPerDay,
    dateRange: {
      start: startDate,
      end: endDate,
    },
    busiestDay: {
      dateStr: maxDayKey,
      count: maxDayCount,
    },
    participants,
    parseDurationMs,
  };
}
