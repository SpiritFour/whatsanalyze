/**
 * Hindi typed in Latin letters, as most Indian chats are: "kal milte hain
 * yaar". No interface language covers it (the Hindi one writes Devanagari),
 * so the story reads it off the chat itself and tells the roles the same way.
 */

// Words that mark Hinglish and mean nothing in the languages the site
// speaks. "to", "main", "hi", "the", "me" and the like are left out: they are
// English words too.
const MARKERS = new Set(
  "hai hain nahi nahin kya kyu kyun toh bhi hoon raha rahi rahe aur yaar bhai haan abhi kuch mujhe mera meri tera teri kaise kaisa accha acha theek thik matlab bahut bohot kab kahan karna karo gaya gayi wala liye lekin phir aaj kal ghar chalo arre".split(
    " ",
  ),
);

export const isHinglishWord = (word) => MARKERS.has(word);

/** Enough of the chat's words are Hinglish to call the chat that. */
export const isHinglish = (markerWords, words) =>
  markerWords >= 25 && markerWords / words >= 0.03;

/** `{value}` is the role's own number, as in the translated lines. */
export const HINGLISH_ROLES = {
  nightOwl: {
    title: "Raat ka Ullu",
    line: "Raat 11 ke baad {value}% messages. Neend?",
  },
  earlyBird: {
    title: "Subah ka Alarm",
    line: "Subah 9 se pehle {value}% messages. Kyun?",
  },
  novelist: {
    title: "Nibandh Expert",
    line: "{value} words per message. Poora nibandh.",
  },
  minimalist: {
    title: "'Hmm' Champion",
    line: "{value} words per message. Bas, itna hi.",
  },
  speedster: {
    title: "Reply Express",
    line: "{value} mein reply. Phone chipka hai kya?",
  },
  ghost: {
    title: "Seen-Zone Specialist",
    line: "Reply mein {value} lagte hain. Aaram se.",
  },
  starter: {
    title: "Topic Starter",
    line: "{value}% baatein yahin se shuru hoti hain.",
  },
  emojiPoet: {
    title: "Emoji Shayar",
    line: "{value} emoji per message. Words kyun?",
  },
  machineGun: {
    title: "Message ki Baarish",
    line: "Lagataar {value} messages. Saans toh lo.",
  },
  interrogator: {
    title: "Sawaalon ki Dukaan",
    line: "{value}% messages sirf sawaal hain.",
  },
  comedian: {
    title: "Hahaha Machine",
    line: "{value}% messages mein hasi.",
  },
  goodMorning: {
    title: "Good Morning Mantri",
    line: "{value} good morning bheje. Bina naaga, roz.",
  },
  paparazzi: {
    title: "Group ka Photographer",
    line: "{value}% photos, videos aur voice notes.",
  },
};
