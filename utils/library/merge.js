import { SYSTEM_AUTHOR } from "~/utils/systemMessages";

/**
 * A newer export of a saved chat (docs/saved-chats.md, "Updating a saved
 * chat"): what it adds to what is saved. Pure, on stored messages (dates as
 * numbers), so it is tested without a database.
 *
 * What is saved always stays exactly as it is, in the same places: only the
 * messages after its end are added. So nothing saved can be lost to an export
 * that starts later or in which a message was edited or deleted since, and a
 * citation, which names a message by its place in the chat
 * (utils/ai/ask/citations.js), keeps pointing at the same message.
 */

const MINUTE = 60_000;
/** How many messages two exports must share to be the same chat. */
const MIN_SHARED = 20;
/** Two exports of one chat can read a message's time a minute or two apart. */
const TOLERANCE = 2 * MINUTE;

const spoken = (list) =>
  list.filter((m) => m.author !== SYSTEM_AUTHOR && Number.isFinite(m.date));

// Without the author: a contact renamed on the phone comes back under the
// new name, and the messages are still the same ones.
const keyOf = (m) => `${Math.floor(m.date / MINUTE)}\u0001${m.message}`;

/**
 * @param saved the saved chat's messages, in order
 * @param incoming the export's messages, in order
 * @returns null when the export is not this chat (too few messages in
 *   common), otherwise:
 *   - `merged`: the saved messages, then the export's newer ones;
 *   - `added`: how many participant messages that adds (0: nothing new);
 *   - `since`: when the last saved message was written;
 *   - `renamed`: people the export names differently, export name → saved
 *     name. The added messages carry the saved name.
 */
export function mergeMessages(saved, incoming) {
  const old = spoken(saved);
  const fresh = spoken(incoming);
  if (!old.length || !fresh.length) return null;

  // Where the two line up: every message they share votes for how far its
  // place in the export is from its place in the saved chat. A run of
  // matches wins, where single look-alikes ("ok" twice in a minute) and a
  // few edited or deleted messages don't matter.
  const places = new Map();
  old.forEach((m, at) => {
    const key = keyOf(m);
    if (!places.has(key)) places.set(key, []);
    places.get(key).push(at);
  });
  const votes = new Map();
  fresh.forEach((m, at) => {
    for (const place of places.get(keyOf(m)) ?? []) {
      votes.set(place - at, (votes.get(place - at) ?? 0) + 1);
    }
  });
  let offset = 0;
  let shared = 0;
  for (const [distance, count] of votes) {
    if (count > shared) [offset, shared] = [distance, count];
  }
  if (shared < Math.min(MIN_SHARED, old.length, fresh.length)) return null;

  // The same message under another name: who the export's people are here.
  const seen = new Map();
  fresh.forEach((m, at) => {
    const twin = old[at + offset];
    if (!twin || keyOf(twin) !== keyOf(m)) return;
    if (!seen.has(m.author)) seen.set(m.author, new Map());
    const names = seen.get(m.author);
    names.set(twin.author, (names.get(twin.author) ?? 0) + 1);
  });
  const renamed = {};
  for (const [author, names] of seen) {
    const [savedName] = [...names].sort((a, b) => b[1] - a[1])[0];
    if (savedName !== author) renamed[author] = savedName;
  }
  const nameOf = (m) => renamed[m.author] ?? m.author;

  // New is what comes after the last saved message. Around that moment the
  // clocks of two exports can disagree, so there a message counts as saved
  // when the saved chat has one by the same person with the same text.
  const since = old[old.length - 1].date;
  const atTheEnd = new Map();
  for (const m of old) {
    if (m.date < since - TOLERANCE) continue;
    const key = `${m.author}\u0001${m.message}`;
    atTheEnd.set(key, (atTheEnd.get(key) ?? 0) + 1);
  }
  let next = saved.reduce((max, m) => Math.max(max, m.absolute_id ?? 0), 0) + 1;
  const tail = [];
  let added = 0;
  for (const m of incoming) {
    const isSpoken = m.author !== SYSTEM_AUTHOR && Number.isFinite(m.date);
    if (!isSpoken) {
      // WhatsApp's own notices come along once the new messages have begun.
      if (added) tail.push({ ...m, absolute_id: next++ });
      continue;
    }
    if (m.date < since - TOLERANCE) continue;
    if (m.date <= since + TOLERANCE) {
      const key = `${nameOf(m)}\u0001${m.message}`;
      const left = atTheEnd.get(key) ?? 0;
      if (left) {
        atTheEnd.set(key, left - 1);
        continue;
      }
      // shortcut: a message from just before the saved chat's last one that
      // the saved chat lacks (edited since, or media named differently by an
      // export with media) is left out, so it isn't added twice. One at the
      // very same time as the last is added: on Android, where times have
      // no seconds, it may well be new. Compare attachments too if doubles
      // show up there.
      if (m.date < since) continue;
    }
    tail.push({ ...m, author: nameOf(m), absolute_id: next++ });
    added++;
  }

  return { merged: [...saved, ...tail], added, since, renamed };
}
