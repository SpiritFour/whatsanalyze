/**
 * Calendar days of a chat, as YYYY-MM-DD in the local time zone, like the
 * export's own times. For the date ranges of the PDF tools, which compare
 * these with what a date input gives.
 */

/** A message's local day, "" for a date that can't be read. */
export function isoDay(date) {
  const value = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(value.getTime())) return "";
  const pad = (number, length) => String(number).padStart(length, "0");
  return `${pad(value.getFullYear(), 4)}-${pad(value.getMonth() + 1, 2)}-${pad(value.getDate(), 2)}`;
}

/** The first and last day anything was written, "" for an empty chat. */
export function chatDays(messages) {
  let first = null;
  let last = null;
  for (const { date } of messages || []) {
    const time = +new Date(date);
    if (Number.isNaN(time)) continue;
    if (first === null || time < first) first = time;
    if (last === null || time > last) last = time;
  }
  return {
    first: first === null ? "" : isoDay(first),
    last: last === null ? "" : isoDay(last),
  };
}

/** The first day of the last `months` of a chat that runs over `days`. */
export function rangeStart(months, days) {
  if (!months || !days.last) return "";
  const [year, month, day] = days.last.split("-").map(Number);
  const start = isoDay(new Date(year, month - 1 - months, day + 1));
  return start < days.first ? days.first : start;
}
