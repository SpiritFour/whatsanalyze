import { chatDays, isoDay } from "~/utils/chatDays";

/**
 * Which messages a court transcript of a period holds.
 *
 * Always one unbroken run of the chat, from the first message in the period
 * to the last: a chat whose dates jump back (a phone with a wrong clock) then
 * has no gap inside the excerpt, and "messages X to Y" stays true. Both days
 * are included, in local time, and cut to the days the chat covers, so the
 * document never claims a period the export can't speak for.
 *
 * `status` is "whole" (nothing left out), "excerpt", or why there is nothing
 * to print: "reversed" or "empty". `first` and `last` are positions in
 * `messages`; the number printed next to a message is its position plus one.
 */
export function selectPeriod(messages, { from = "", to = "" } = {}) {
  const total = messages.length;
  const days = chatDays(messages);
  const nothing = { from, to, first: -1, last: -1, count: 0, total };
  if (from && to && from > to) return { status: "reversed", ...nothing };

  const start = !from || from < days.first ? days.first : from;
  const end = !to || to > days.last ? days.last : to;
  const within = ({ date }) => {
    const day = isoDay(date);
    return day !== "" && day >= start && day <= end;
  };
  const inPeriod = total && start <= end;
  let first = inPeriod ? messages.findIndex(within) : -1;
  if (first < 0) return { status: "empty", ...nothing };
  let last = messages.findLastIndex(within);

  // Every day of the chat: messages whose date can't be read belong too.
  if (start === days.first && end === days.last) {
    first = 0;
    last = total - 1;
  }
  const count = last - first + 1;
  return {
    status: count === total ? "whole" : "excerpt",
    from: start,
    to: end,
    first,
    last,
    count,
    total,
  };
}
