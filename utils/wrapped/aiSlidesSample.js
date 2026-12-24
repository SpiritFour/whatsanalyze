import { buildDigest } from "~/utils/ai/digest";

/**
 * One story, told apart by its counts: no names in the device's storage.
 *
 * @param {{ year: number, peopleCount: number,
 *   totals: { messages: number, daysActive: number } }} story
 * @returns {string}
 */
export const storyKey = ({ year, totals, peopleCount }) =>
  [year, peopleCount, totals.messages, totals.daysActive].join("-");

/**
 * What an export writes in place of a picture, a file or a call. The cards
 * would joke about it, and it takes the room of real messages.
 */
const NOT_SAID =
  /(omitted|omitid[oa]|omise?s?|weggelassen|ausgeschlossen|omess[oia]|ocultad[oa]|oculto|non incluse?s?|nicht einbezogen)>?$|^(missed |silenced )?((group )?(voice|video)|group) call|^((verpasst|stummgeschaltet)er )?(sprach|video|gruppen)anruf/i;
const isSaid = ({ message }) => {
  // An iPhone export starts WhatsApp's own lines, in any language, with an
  // invisible direction mark. Android has none, so the words decide there.
  if (/^\s*\u200e/.test(message ?? "")) return false;
  const text = (message ?? "")
    .replace(/[\u200e\u200f\u202a-\u202e]/g, "")
    .trim();
  return !!text && !(text.length < 90 && NOT_SAID.test(text));
};

/**
 * The anonymized sample of the story's year that the AI slides are made from,
 * and which name each placeholder stands for, which is never sent. Null when
 * the year has nothing to read.
 *
 * @param {{ date: Date | string | number, author?: string | null,
 *   message?: string }[]} messages
 * @param {number} year
 * @param {{ maxChars: number, maxPeople: number }} limits
 * @returns {{ chat: { transcript: string, people: string[], year: number },
 *   names: Record<string, string> } | null}
 */
export function slidesSample(messages, year, { maxChars, maxPeople }) {
  const ofYear = messages.filter(
    (m) => new Date(m.date).getFullYear() === year && isSaid(m),
  );
  if (!ofYear.length) return null;
  const { digest, names } = buildDigest(ofYear, maxChars);
  const people = digest.participants.map((p) => p.alias).slice(0, maxPeople);
  if (!people.length || !digest.transcript) return null;
  return {
    chat: { transcript: digest.transcript.slice(0, maxChars), people, year },
    names,
  };
}

/**
 * The names as the slides print them: first names, or in full where two
 * people share one.
 *
 * @param {Record<string, string>} names placeholder to name
 * @param {(name: string) => string} shorten
 * @returns {Record<string, string>}
 */
export function slideNames(names, shorten) {
  const shorts = Object.values(names).map(shorten);
  return Object.fromEntries(
    Object.entries(names).map(([alias, name]) => {
      const short = shorten(name);
      const shared = shorts.filter((other) => other === short).length > 1;
      return [alias, shared ? name : short];
    }),
  );
}
