import { onlyEmoji } from "emoji-aware";
import moment from "moment";
import { othersColor } from "~/utils/colors";
import { Chat, isNoiseWord } from "~/utils/transformChatData";

// WhatsApp exports reference voice notes either by attachment file name or by
// a localised "audio omitted" placeholder. Catching both keeps the duel card
// honest across locales without parsing the attachment archive.
const VOICE_NOTE_PATTERN =
  /\.(opus|m4a|mp3|aac|ogg)\b|\b(ptt|audio)\b[^\n]*\b(omitted|weggelassen|omesso|omitido|omis|ausgeschlossen)\b/i;

const EMOJI_PRESENTATION = /\p{Emoji_Presentation}/u;

/**
 * Counted off the word frequencies rather than the messages themselves.
 *
 * `onlyEmoji` costs around 4ms per call, so running it over 30,000 messages
 * took two minutes and froze the page; over the few thousand distinct words
 * behind them it is instant, and it is also how the emoji cloud counts, so the
 * two cannot disagree about who used what.
 */
function countEmojis(freqDict) {
  const counts = Object.create(null);
  Object.entries(freqDict).forEach(([word, freq]) => {
    // Most words hold none, and asking onlyEmoji is the slow part.
    if (!EMOJI_PRESENTATION.test(word)) return;
    const emojis = onlyEmoji(word);
    if (!Array.isArray(emojis)) return;
    emojis.forEach((emoji) => {
      // Skip text-presentation glyphs (©, ™, digits with keycaps) which read as
      // noise on a share card.
      if (!EMOJI_PRESENTATION.test(emoji)) return;
      counts[emoji] = (counts[emoji] || 0) + freq;
    });
  });
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([emoji, count]) => ({ emoji, count }));
}

function countVoiceNotes(messages) {
  return messages.filter(({ message }) =>
    VOICE_NOTE_PATTERN.test(message || ""),
  ).length;
}

function peakHourOf(hourly) {
  return hourly.reduce(
    (best, count, hour) => (count > hourly[best] ? hour : best),
    0,
  );
}

function shareOfHours(hourly, from, to) {
  const total = hourly.reduce((sum, count) => sum + count, 0);
  if (!total) return 0;
  let inRange = 0;
  for (let hour = from; hour <= to; hour += 1) inRange += hourly[hour];
  return inRange / total;
}

/**
 * Picks the words a person uses far more often than everybody else in the chat.
 * Score is the person's share of all uses of that word, weighted by how often
 * they use it, so a word needs to be both distinctive and frequent to win.
 */
function signatureWords(personFreq, overallFreq, limit) {
  return Object.entries(personFreq)
    .filter(
      ([word, freq]) => freq >= 3 && word.length > 2 && !isNoiseWord(word),
    )
    .map(([word, freq]) => ({
      word,
      freq,
      score: (freq / (overallFreq[word] || freq)) * Math.log(1 + freq),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

function freqDictOf(messages) {
  return Chat.createSortedFreqDict(messages).reduce((dict, [word, freq]) => {
    dict[word] = freq;
    return dict;
    // No prototype, as in createSortedFreqDict: "constructor" is a word too.
  }, Object.create(null));
}

/**
 * Derives everything the highlights need from a parsed chat. This walks every
 * message several times and builds a word frequency table per person, so it is
 * the expensive half; buildSocialCards below is only formatting.
 *
 * Call socialStatsFor instead unless you want the work done again.
 */
export function collectSocialStats(chat) {
  const messages = chat.filterdChatObject;
  if (!messages.length) return null;

  // One pass for the span and the days that saw a message. Spreading the dates
  // into Math.min would throw on a chat past about 65,000 messages, and
  // formatting each one through moment cost a second on its own.
  let first = messages[0].date.getTime();
  let last = first;
  const activeDays = new Set();
  messages.forEach(({ date }) => {
    const time = date.getTime();
    if (time < first) first = time;
    if (time > last) last = time;
    activeDays.add(
      `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`,
    );
  });
  const start = new Date(first);
  const end = new Date(last);
  const totalDays = Math.max(1, moment(end).diff(moment(start), "days") + 1);

  // Every message belongs to exactly one entry here (extra participants are
  // collapsed into "Others"), so merging these is the whole chat's word count
  // and saves walking all the messages a third time to get it.
  const perPersonFreq = chat.messagesPerPerson.map((person) =>
    freqDictOf(person.messages),
  );
  const overallFreq = Object.create(null);
  perPersonFreq.forEach((freqDict) => {
    Object.entries(freqDict).forEach(([word, freq]) => {
      overallFreq[word] = (overallFreq[word] || 0) + freq;
    });
  });

  const enrich = (person, personFreq) => {
    const hourly = Chat.hourlyDataFromChat(person.messages);
    return {
      name: person.name,
      color: person.color,
      messages: person.messages.length,
      words: Chat.getTotalNumberOfWords(person.messages),
      voiceNotes: countVoiceNotes(person.messages),
      emojis: countEmojis(personFreq).slice(0, 5),
      hourly,
      peakHour: peakHourOf(hourly),
      // Late evening and the small hours both count as "up late", which a plain
      // average over the hour numbers would cancel out against each other.
      lateShare: shareOfHours(hourly, 18, 23) + shareOfHours(hourly, 0, 4),
      earlyShare: shareOfHours(hourly, 5, 11),
      signatureWords: signatureWords(personFreq, overallFreq, 3),
    };
  };
  const enrichedPeople = chat.messagesPerPerson.map((person, index) =>
    enrich(person, perPersonFreq[index]),
  );

  // Who "Others" are, one by one, for "Show all". In the grey of Others: the
  // colours are taken.
  const others = chat.messagesPerPerson.find(isOthers);
  const rest = Object.entries(
    Chat.getMessagesPerPerson(others ? others.messages : []),
  )
    .sort((a, b) => b[1].length - a[1].length)
    .map(([name, theirs]) =>
      enrich(
        { name, color: othersColor, messages: theirs },
        freqDictOf(theirs),
      ),
    );
  const everyone = [...enrichedPeople.filter((p) => !isOthers(p)), ...rest];

  return {
    totalMessages: messages.length,
    totalPeople: chat.numPersonsInChat,
    totalDays,
    activeDays: activeDays.size,
    averagePerDay: messages.length / totalDays,
    start,
    end,
    people: enrichedPeople,
    rest,
    // Numbers only: a share link has these, and not `rest` with its names.
    peopleWithEmojis: everyone.filter(hasEmojis).length,
    peopleWithWords: everyone.filter(hasWords).length,
  };
}

const hasEmojis = (person) => person.emojis.length > 0;
const hasWords = (person) => person.signatureWords.length > 0;

const STATS_BY_CHAT = new WeakMap();

/**
 * The stats for a chat, computed once.
 *
 * The highlights on the results page and the share dialog both need them, and
 * the dialog rebuilds its cards every time a privacy option changes. Without
 * this the whole chat was walked again each of those times, which on a long
 * chat locked the page up for long enough that clicks were simply lost.
 */
export function socialStatsFor(chat) {
  // A shared analysis arrives with these already computed, and has no messages
  // behind it to compute them from.
  if (chat.socialStats) return chat.socialStats;

  if (!STATS_BY_CHAT.has(chat)) {
    STATS_BY_CHAT.set(chat, collectSocialStats(chat));
  }
  return STATS_BY_CHAT.get(chat);
}

function percentSplit(values) {
  const total = values.reduce((sum, value) => sum + value, 0);
  if (!total) return values.map(() => 0);
  return values.map((value) => Math.round((value / total) * 100));
}

/**
 * The entry Chat pools everyone past the eighth person in. Told by its colour
 * too, so a contact saved as "Others" stays a person. Share links made before
 * have nothing else to go by.
 */
function isOthers(person) {
  return person.name === "Others" && person.color === othersColor;
}

/**
 * Everyone in a group by messages, "Others" last and without a rank. Equal
 * counts share a rank, and the next one skips: 1, 1, 3. `rest` is who
 * "Others" are, for "Show all"; a share link doesn't have them.
 */
function rankPeople(stats, { t, formatNumber }) {
  const others = stats.people.find(isOthers);
  const named = stats.people
    .filter((person) => person !== others)
    .sort((a, b) => b.messages - a.messages);
  const listed = others ? [...named, others] : named;
  const rest = (others && stats.rest) || [];
  const everyone = [...named, ...rest];
  const total = listed.reduce((sum, person) => sum + person.messages, 0);
  const most = Math.max(...listed.map((person) => person.messages));
  const withVoiceNotes = listed.some((person) => person.voiceNotes > 0);

  const nameOf = (person) => {
    if (person !== others) return person.name;
    const label = t("pdfTool.analysis.others");
    return stats.totalPeople
      ? `${label} (${formatNumber(stats.totalPeople - named.length)})`
      : label;
  };
  const percentOf = ({ messages }) => {
    const percent = Math.round((messages / total) * 100);
    // Someone who wrote is never at zero.
    return messages && !percent ? "<1%" : `${percent}%`;
  };

  const row = (person) => ({
    others: person === others,
    rank:
      person === others
        ? ""
        : String(
            everyone.findIndex(({ messages }) => messages === person.messages) +
              1,
          ),
    name: nameOf(person),
    color: person.color,
    percent: percentOf(person),
    value: formatNumber(person.messages),
    // The bars compare people with each other: in a big group everyone's
    // share of the whole chat would be a sliver.
    width: (person.messages / most) * 100,
    details: [
      {
        label: t("totalWords").replace(/\s*[:：]$/, ""),
        value: formatNumber(person.words),
      },
      ...(withVoiceNotes
        ? [
            {
              label: t("socialCardVoiceNotes"),
              value: formatNumber(person.voiceNotes),
            },
          ]
        : []),
    ],
  });

  return {
    ranking: { label: t("socialCardMessages"), people: listed.map(row) },
    rest: rest.map(row),
    showAll: rest.length
      ? t("socialCardShowAll", { count: formatNumber(everyone.length) })
      : "",
  };
}

/** Up to this many people are all listed; of more, the first MAX_LISTED. */
const MAX_WHOLE_GROUP = 9;
const MAX_LISTED = 8;

/**
 * The people a card lists, most active first: the ones it shows, the `rest`
 * behind "Show all", and `more`, the line that counts the rest where there is
 * nothing to tap (an image, a share link). `total` is how many there are in
 * all, for a share link, which doesn't have the rest. Links from before
 * don't know it: they say "+ Others".
 */
function listPeople(stats, { t, formatNumber, has = () => true, total }) {
  const everyone = [
    ...stats.people.filter((person) => !isOthers(person)),
    ...(stats.rest || []),
  ].filter(has);
  const shown =
    everyone.length > MAX_WHOLE_GROUP
      ? everyone.slice(0, MAX_LISTED)
      : everyone;
  const rest = everyone.slice(shown.length);

  let more = "";
  if (stats.rest || !stats.people.some(isOthers)) {
    if (rest.length)
      more = t("socialCardMore", { count: formatNumber(rest.length) });
  } else if (total === undefined) {
    more = `+ ${t("pdfTool.analysis.others")}`;
  } else if (total > shown.length) {
    more = t("socialCardMore", { count: formatNumber(total - shown.length) });
  }

  return {
    shown,
    rest,
    more,
    showAll: rest.length
      ? t("socialCardShowAll", { count: formatNumber(everyone.length) })
      : "",
  };
}

/** Fewer messages than this say little about someone's hours. */
const MIN_CLOCK_MESSAGES = 10;

/**
 * Who competes for "Night owl" and "Early bird". In a bigger group only
 * people who write enough: one message at 3 am would take the title.
 */
function clockContenders(people) {
  if (people.length <= 4) return people;
  const regulars = people.filter(
    ({ messages }) => messages >= MIN_CLOCK_MESSAGES,
  );
  return regulars.length > 1 ? regulars : people.slice(0, 4);
}

/**
 * Turns raw stats into the renderable card descriptors, applying the privacy
 * choices (name masking, hiding absolute counts) on the way. Cards without
 * enough data to be interesting are left out entirely.
 */
export function buildSocialCards(stats, { t, locale }) {
  if (!stats) return [];

  const people = stats.people;
  const [first, second] = people;
  const formatNumber = (value) => {
    // A chat that runs for years can average well under one message a day, and
    // rounding that to a flat "1" would be a lie on a public card.
    const absolute = Math.abs(value);
    const digits = absolute < 1 ? 2 : absolute < 10 ? 1 : 0;
    return Number(value).toLocaleString(locale, {
      maximumFractionDigits: digits,
    });
  };
  const formatHour = (hour) => `${String(hour).padStart(2, "0")}:00`;
  // The chart labels carry a trailing colon, which reads wrong as a card label.
  const label = (key) => t(key).replace(/\s*:$/, "");
  // The rows of a card that lists people.
  const listed = ({ shown, rest, more, showAll }, row) => ({
    people: shown.map(row),
    rest: rest.map(row),
    more,
    showAll,
  });
  const cards = [];

  const overviewStats = [
    {
      label: t("socialCardMessages"),
      value: formatNumber(stats.totalMessages),
    },
    { label: t("socialCardDays"), value: formatNumber(stats.totalDays) },
    { label: t("socialCardPeople"), value: formatNumber(people.length) },
    { label: t("socialCardPerDay"), value: formatNumber(stats.averagePerDay) },
  ];
  cards.push({
    id: "overview",
    type: "stats",
    kicker: t("socialCardOverviewKicker"),
    title: t("socialCardOverviewTitle"),
    subtitle: `${moment(stats.start).format("MMM YYYY")} – ${moment(
      stats.end,
    ).format("MMM YYYY")}`,
    stats: overviewStats,
    accent: first?.color,
  });

  if (people.length > 2) {
    // Still the "duel" card, so its image and its shares keep their name.
    cards.push({
      id: "duel",
      type: "duel",
      kicker: t("socialCardRankingKicker"),
      title: t("socialCardRankingTitle"),
      ...rankPeople(stats, { t, formatNumber }),
      accent: first.color,
    });
  } else if (second) {
    const rows = [
      {
        label: t("socialCardMessages"),
        values: [first.messages, second.messages],
      },
      { label: label("totalWords"), values: [first.words, second.words] },
    ];
    if (first.voiceNotes + second.voiceNotes > 0) {
      rows.push({
        label: t("socialCardVoiceNotes"),
        values: [first.voiceNotes, second.voiceNotes],
      });
    }
    cards.push({
      id: "duel",
      type: "duel",
      kicker: t("socialCardDuelKicker"),
      title: t("socialCardDuelTitle"),
      contenders: [first, second],
      rows: rows.map((row) => ({
        label: row.label,
        percents: percentSplit(row.values),
        values: row.values.map(formatNumber),
      })),
      accent: first.color,
    });
  }

  const clock = listPeople(stats, {
    t,
    formatNumber,
    total: stats.totalPeople,
  });
  const clockPeople = clock.shown;
  if (clockPeople.some((person) => person.messages > 0)) {
    // The card promises a contrast, so the badges are handed out by comparing
    // people against each other rather than against a fixed hour. The night owl
    // is settled first, so the same person cannot take both titles.
    const contenders = clockContenders(clockPeople);
    const nightOwl = contenders.reduce((owl, person) =>
      person.lateShare > owl.lateShare ? person : owl,
    );
    const earlyBird = contenders
      .filter((person) => person !== nightOwl)
      .reduce(
        (bird, person) =>
          !bird || person.earlyShare > bird.earlyShare ? person : bird,
        null,
      );

    cards.push({
      id: "clock",
      type: "clock",
      kicker: t("socialCardClockKicker"),
      title: t("socialCardClockTitle"),
      ...listed(clock, (person) => ({
        name: person.name,
        color: person.color,
        hourly: person.hourly,
        peakHour: person.peakHour,
        peakLabel: formatHour(person.peakHour),
        badge:
          person === nightOwl
            ? t("socialCardNightOwl")
            : person === earlyBird
              ? t("socialCardEarlyBird")
              : "",
      })),
      accent: first?.color,
    });
  }

  const emoji = listPeople(stats, {
    t,
    formatNumber,
    has: hasEmojis,
    total: stats.peopleWithEmojis,
  });
  const emojiPeople = emoji.shown;
  if (emojiPeople.length) {
    cards.push({
      id: "emoji",
      type: "emoji",
      kicker: t("socialCardEmojiKicker"),
      title: t("socialCardEmojiTitle"),
      ...listed(emoji, (person) => ({
        name: person.name,
        color: person.color,
        emojis: person.emojis.map((entry) => ({
          emoji: entry.emoji,
          count: formatNumber(entry.count),
        })),
      })),
      accent: emojiPeople[0].color,
    });
  }

  const words = listPeople(stats, {
    t,
    formatNumber,
    has: hasWords,
    total: stats.peopleWithWords,
  });
  const wordPeople = words.shown;
  if (wordPeople.length) {
    cards.push({
      id: "words",
      type: "words",
      kicker: t("socialCardWordsKicker"),
      title: t("socialCardWordsTitle"),
      ...listed(words, (person) => ({
        name: person.name,
        color: person.color,
        words: person.signatureWords.map((entry) => ({
          word: entry.word,
          count: formatNumber(entry.freq),
        })),
      })),
      accent: wordPeople[0].color,
    });
  }

  return cards;
}
