import { CONVERSATION_GAP_MS, REPLY_LIMIT_MS } from "~/utils/inactivity";
import { chatDurationInDays, participantMessages } from "~/utils/utils";

/** The start of the day, week (from Monday) or month a date is in. */
function periodStart(date, unit) {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  if (unit === "month") start.setDate(1);
  if (unit === "week")
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return start;
}

function nextPeriod(start, unit) {
  const next = new Date(start);
  if (unit === "month") next.setMonth(next.getMonth() + 1);
  else next.setDate(next.getDate() + (unit === "week" ? 7 : 1));
  return next;
}

export function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2
    ? sorted[middle]
    : (sorted[middle - 1] + sorted[middle]) / 2;
}

/**
 * Per person and month (week or day in a short chat), counted as the
 * inactivity tool does (utils/inactivity.js):
 * - "starts": how many conversations they started, the first message after
 *   six quiet hours;
 * - "replies": their typical (median) time to reply in ms, null in a period
 *   without a reply. A median, as one night's sleep would carry an average.
 *
 * Null when there is no trend to draw: a single period, or too few
 * conversations or replies.
 *
 * @param {"starts" | "replies"} kind
 */
export function chatTrend(messages, kind) {
  const sorted = participantMessages(messages ?? []).sort(
    (a, b) => a.date.getTime() - b.date.getTime(),
  );
  if (!sorted.length) return null;
  const last = sorted[sorted.length - 1].date;
  const days = chatDurationInDays(sorted[0].date, last);
  const unit = days >= 120 ? "month" : days >= 28 ? "week" : "day";

  const periods = [];
  const indexOf = new Map();
  for (
    let start = periodStart(sorted[0].date, unit);
    start <= last;
    start = nextPeriod(start, unit)
  ) {
    indexOf.set(start.getTime(), periods.length);
    periods.push(start);
  }
  if (periods.length < 2) return null;

  const found = new Map();
  sorted.forEach((message, i) => {
    if (!found.has(message.author)) {
      found.set(message.author, { all: [], per: periods.map(() => []) });
    }
    const previous = sorted[i - 1];
    const gap = previous ? message.date - previous.date : Infinity;
    const counts =
      kind === "starts"
        ? gap >= CONVERSATION_GAP_MS
        : previous?.author !== message.author &&
          gap > 0 &&
          gap <= REPLY_LIMIT_MS;
    if (!counts) return;
    const person = found.get(message.author);
    person.all.push(gap);
    person.per[indexOf.get(periodStart(message.date, unit).getTime())].push(
      gap,
    );
  });

  const measure = kind === "starts" ? (gaps) => gaps.length : median;
  const people = [...found].map(([name, { all, per }]) => ({
    name,
    total: measure(all),
    values: per.map(measure),
  }));
  const drawn = people.some(
    ({ values }) => values.filter((value) => value).length > 1,
  );
  return drawn ? { unit, periods, people } : null;
}
