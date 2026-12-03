/**
 * The names under the charts, in the page's language: weekdays, months and
 * hours. The chart data counts them in JavaScript's order (Sunday first,
 * January first, midnight first, see utils/transformChatData.js); these
 * names follow the same order, from the browser's own Intl data, so every
 * language the site speaks gets them without a translation file.
 */

function format(locale, options, date) {
  try {
    return new Intl.DateTimeFormat(locale, options).format(date);
  } catch {
    return new Intl.DateTimeFormat("en", options).format(date);
  }
}

/** Sunday … Saturday. 7 January 2024 was a Sunday. */
export function weekdayNames(locale, width = "long") {
  return Array.from({ length: 7 }, (_, day) =>
    format(locale, { weekday: width }, new Date(2024, 0, 7 + day)),
  );
}

/** January … December. */
export function monthNames(locale, width = "long") {
  return Array.from({ length: 12 }, (_, month) =>
    format(locale, { month: width }, new Date(2024, month, 1)),
  );
}

/** Midnight … 11 pm, the way the locale writes an hour ("13 Uhr", "1 PM"). */
export function hourNames(locale) {
  return Array.from({ length: 24 }, (_, hour) =>
    format(locale, { hour: "numeric" }, new Date(2024, 0, 1, hour)),
  );
}

/** The labels for a chart grouped by "hourly", "daily" or "weekly". */
export function chartLabels(grouping, locale) {
  if (grouping === "daily") return weekdayNames(locale);
  if (grouping === "weekly") return monthNames(locale);
  return hourNames(locale);
}
