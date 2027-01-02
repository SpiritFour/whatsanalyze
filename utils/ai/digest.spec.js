import fs from "node:fs";
import { parseString } from "whatsapp-chat-parser";
import { markSystemMessages } from "../systemMessages";
import {
  buildDigest,
  readerText,
  fullPlaceholders,
  restoreNames,
  sample,
  tidyInsights,
} from "./digest";

const at = (minute) => new Date(2026, 0, 1, 12, minute);
const msg = (author, message, minute = 0, extra = {}) => ({
  author,
  message,
  date: at(minute),
  ...extra,
});

describe("buildDigest", () => {
  test("renames participants by message count and maps them back", () => {
    const { digest, names } = buildDigest(
      [
        msg("Bob", "hi", 1),
        msg("Anna Schmidt", "hey Bob", 2),
        msg("Anna Schmidt", "how are you", 3),
      ],
      10_000,
    );
    expect(digest.participants).toEqual([
      { alias: "Person A", messages: 2 },
      { alias: "Person B", messages: 1 },
    ]);
    expect(names).toEqual({ "Person A": "Anna Schmidt", "Person B": "Bob" });
    expect(digest.transcript).toContain("Person A: hey Person B");
    expect(digest.transcript).not.toMatch(/Anna|Bob/);
  });

  test("replaces first names too, but only as whole words", () => {
    const { digest } = buildDigest(
      [
        msg("Anna Schmidt", "x", 1),
        msg("Tom", "Anna, pass the banana. Anna Schmidt!", 2),
      ],
      10_000,
    );
    expect(digest.transcript).toContain(
      "Person B: Person A, pass the banana. Person A!",
    );
  });

  test("catches a full name run together inside a word", () => {
    const { digest } = buildDigest(
      [
        msg("Jane Doe", "x", 1),
        msg("Al", "user janeDoe92, pw JANEDOEStreet", 2),
      ],
      10_000,
    );
    expect(digest.transcript).toContain("user Person A92, pw Person AStreet");
  });

  test("blanks IBANs", () => {
    const { digest } = buildDigest(
      [msg("Al", "DE89 3704 0044 0532 0130 00 and DE89370400440532013000")],
      10_000,
    );
    expect(digest.transcript).toContain("[iban] and [iban]");
  });

  test("blanks links, emails and phone numbers but keeps dates", () => {
    const { digest } = buildDigest(
      [
        msg(
          "Al",
          "see https://x.com/a, mail me@x.org, call +49 151 2345 6789 on 12.10.2026",
        ),
      ],
      10_000,
    );
    expect(digest.transcript).toContain(
      "see [link] mail [email], call [phone] on 12.10.2026",
    );
  });

  test("leaves out system notices and media placeholders", () => {
    const { digest } = buildDigest(
      [
        msg("System", "Messages are end-to-end encrypted"),
        msg("Al", "<Media omitted>", 1),
        msg("Al", "photo", 2, { attachment: { fileName: "a.jpg" } }),
        msg("Al", "real text", 3),
      ],
      10_000,
    );
    expect(digest.transcript).toBe("2026-01-01 12:03 Person A: real text");
  });

  test("anonymizes other text the same way", () => {
    const { anonymize } = buildDigest(
      [msg("Anna Schmidt", "x", 1), msg("Tom", "y", 2)],
      10_000,
    );
    expect(anonymize("Is Anna into Tom? Ask anna@x.org")).toBe(
      "Is Person A into Person B? Ask [email]",
    );
  });

  test("a damaged export's endless name doesn't fail the analysis", () => {
    for (const filler of ["\0", "💘"]) {
      const { digest, anonymize } = buildDigest(
        [
          msg("Tom", "hi Olivia", 1),
          msg(`Olivia${filler.repeat(60_000)}`, "hi Tom", 2),
          msg("\0\0", "x", 3),
        ],
        10_000,
      );
      expect(digest.participants).toHaveLength(3);
      expect(anonymize("Tom says no")).toBe("Person A says no");
      if (filler === "\0") {
        expect(digest.transcript).toContain("Person A: hi Person B");
      }
    }
  });

  test("throws when nobody said anything", () => {
    expect(() => buildDigest([msg("System", "x")], 100)).toThrow("no_messages");
  });

  test("lists at most 50 participants, the cloud's limit, most active first", () => {
    const members = Array.from(
      { length: 60 },
      (_, i) => `Member${String(i + 1).padStart(2, "0")}`,
    );
    const { digest } = buildDigest(
      [
        msg("Member60", "first!", 0),
        ...members.map((m, i) => msg(m, "hi", i + 1)),
      ],
      100_000,
    );
    expect(digest.participants).toHaveLength(50);
    expect(digest.participants[0]).toEqual({ alias: "Person A", messages: 2 });
    // Everyone still speaks in the transcript, past the 50th too.
    expect(digest.transcript).toContain("Person BH: hi");
  });

  test("the sample chat comes out within budget with no real names", async () => {
    const text = fs.readFileSync("tests/fixtures/chat_example.txt", "utf8");
    const messages = markSystemMessages(await parseString(text)).map((m) => ({
      ...m,
      author: typeof m.author === "string" ? m.author.trim() : m.author,
    }));
    const { digest, names } = buildDigest(messages, 3_000);
    expect(digest.transcript.length).toBeLessThanOrEqual(3_000);
    for (const real of Object.values(names)) {
      expect(digest.transcript).not.toContain(real);
    }
  });
});

/** Made-up names only. The first person listed writes most: Person A. */
describe("names in scripts that run words together", () => {
  const chat = (...people) =>
    buildDigest(
      people.flatMap((author, i) =>
        Array.from({ length: people.length - i }, (_, k) =>
          msg(author, "x", k),
        ),
      ),
      10_000,
    ).anonymize;

  test("Latin names still go only as whole words", () => {
    const anonymize = chat("Ana Lima", "Leo");
    expect(
      anonymize("Banana, Ana! bAna Anas Ana2 Leonardo Leo. Ana Lima"),
    ).toBe("Banana, Person A! bAna Anas Ana2 Leonardo Person B. Person A");
  });

  test("the edge before a name stays: start, punctuation, repeats", () => {
    const anonymize = chat("Ana Lima", "Leo");
    expect(anonymize("Ana: (Leo) ¿Ana? Leo Leo,Leo\nAna-Ana Ana")).toBe(
      "Person A: (Person B) ¿Person A? Person B Person B,Person B Person A-Person A Person A",
    );
    expect(anonymize("Ana Lima")).toBe("Person A");
    expect(anonymize("xLeo Leox ÄLeo Leoé 2Leo")).toBe(
      "xLeo Leox ÄLeo Leoé 2Leo",
    );
  });

  test("a Latin name touching Japanese is replaced, a longer word isn't", () => {
    const anonymize = chat("Ana Lima", "Leo");
    expect(anonymize("Anaさん、Leoの家に行く？Bananaさん")).toBe(
      "Person Aさん、Person Bの家に行く？Bananaさん",
    );
  });

  test("Japanese: given and family name, inside the sentence", () => {
    const { digest, anonymize } = buildDigest(
      [
        msg("佐藤 美咲", "健太の分、13,400円ね", 1),
        msg("田中 健太", "美咲さん、ありがとう", 2),
        msg("佐藤 美咲", "どういたしまして", 3),
      ],
      10_000,
    );
    expect(digest.transcript).toContain("Person A: Person Bの分、13,400円ね");
    expect(digest.transcript).toContain("Person B: Person Aさん、ありがとう");
    expect(anonymize("佐藤さんと佐藤美咲、田中 健太の返信")).toBe(
      "Person AさんとPerson A、Person Bの返信",
    );
  });

  test("Japanese: a kana given name and a foreign name in katakana", () => {
    const anonymize = chat("田中ゆい", "マリア・ガルシア");
    expect(anonymize("ゆいちゃんとマリアさん、田中さんも")).toBe(
      "Person AちゃんとPerson Bさん、Person Aさんも",
    );
  });

  test("a one-character name only goes standing alone", () => {
    const anonymize = chat("愛", "Leo");
    expect(anonymize("可愛い！愛、元気？")).toBe("可愛い！Person A、元気？");
  });

  test("Chinese: the given name of a name written without a space", () => {
    const anonymize = chat("陳怡君", "林家豪", "歐陽娜娜");
    expect(anonymize("家豪每次都拖到最後，怡君說娜娜也是。去樹林走走")).toBe(
      "Person B每次都拖到最後，Person A說Person C也是。去樹林走走",
    );
  });

  test("Korean: the given name before a particle, not a one-syllable surname", () => {
    const anonymize = chat("김지민", "박서준", "이 수아");
    expect(
      anonymize("서준이 때문에 답답해. 지민아, 김치 먹자. 수아가 이 책을"),
    ).toBe(
      "Person B이 때문에 답답해. Person A아, 김치 먹자. Person C가 이 책을",
    );
  });

  test("Hebrew: a name after one or two prefix letters, which stay", () => {
    const anonymize = chat("נועה כהן", "יונתן לוי");
    expect(anonymize("ליונתן, וליונתן ושנועה.\nיונתן? לנועה כהן")).toBe(
      "לPerson B, ולPerson B ושPerson A. Person B? לPerson A",
    );
  });

  test("Hebrew: at the start, after punctuation and next to CJK", () => {
    const anonymize = chat("נועה כהן", "יונתן לוי");
    expect(anonymize("יונתן,נועה (ליונתן) 健太ויונתן")).toBe(
      "Person B,Person A (לPerson B) 健太ויונתן",
    );
  });

  test("CJK names at the start, after punctuation, next to letters", () => {
    const anonymize = chat("佐藤 美咲", "林家豪", "愛");
    expect(anonymize("美咲、家豪!愛。Ken家豪 美咲x 愛x 可愛い")).toBe(
      "Person A、Person B!Person C。KenPerson B Person Ax 愛x 可愛い",
    );
  });

  test("Hebrew: not after another letter or a third prefix", () => {
    const anonymize = chat("נועה כהן", "יונתן לוי");
    expect(anonymize("אליונתן ושליונתן דיונתן")).toBe(
      "אליונתן ושליונתן דיונתן",
    );
  });
});

test("a big group's names are all replaced, in any case and run together", () => {
  const people = Array.from(
    { length: 60 },
    (_, i) => `Member${i}x Family${i}x`,
  );
  const { anonymize, names } = buildDigest(
    people.map((name, i) => msg(name, "hi", i + 1)),
    10_000,
  );
  for (const [alias, name] of Object.entries(names)) {
    const [first] = name.split(" ");
    const joined = name.replace(" ", "").toUpperCase();
    expect(anonymize(`ask ${name}, ${first} or ${joined}`)).toBe(
      `ask ${alias}, ${alias} or ${alias}`,
    );
  }
  expect(anonymize("nobody is named here")).toBe("nobody is named here");
});

describe("readerText", () => {
  const { anonymize } = buildDigest(
    [msg("Anna Schmidt", "x", 1), msg("Tom", "y", 2)],
    10_000,
  );

  test("anonymizes what the reader adds like the chat", () => {
    expect(
      readerText(
        anonymize,
        "Anna is my sister.\nWe fell out in July, call her on +49 170 1234567",
        500,
      ),
    ).toBe("Person A is my sister. We fell out in July, call her on [phone]");
  });

  test("caps it after the names are replaced, not before", () => {
    // 60 characters typed; "Anna" comes out as the longer "Person A".
    const text = readerText(anonymize, "Anna ".repeat(12), 50);
    expect(text).toHaveLength(50);
    expect(text).toMatch(/^Person A Person A/);
    expect(text).not.toContain("Anna");
  });

  test("sends nothing for an empty box", () => {
    expect(readerText(anonymize, "   \n ", 500)).toBeUndefined();
    expect(readerText(anonymize, "", 500)).toBeUndefined();
    expect(readerText(anonymize, undefined, 500)).toBeUndefined();
  });
});

describe("sample", () => {
  const lines = Array.from({ length: 200 }, (_, i) => `line ${i}`);

  test("keeps everything that fits", () => {
    expect(sample(lines.slice(0, 5), 1_000)).toBe(lines.slice(0, 5).join("\n"));
  });

  test("spreads windows across the chat and always ends on the latest", () => {
    const out = sample(lines, 600);
    expect(out.length).toBeLessThanOrEqual(600);
    expect(out).toContain("line 0\n");
    expect(out.endsWith("line 199")).toBe(true);
    expect(out).toContain("\n…\n");
  });

  test("never exceeds maxChars across many chunks joined by the ellipsis separator", () => {
    // Regression: counting +2 instead of "\n…\n".length (3) per chunk let large
    // chats overflow CLOUD_TRANSCRIPT_CHARS (400_000) and fail cloud validation.
    let seed = 42;
    const rand = () =>
      (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let trial = 0; trial < 20; trial++) {
      const chat = Array.from({ length: 15_000 }, () => {
        const len =
          rand() < 0.7
            ? 5 + Math.floor(rand() * 35)
            : 40 + Math.floor(rand() * 180);
        return `2026-01-01 12:00 Person A: ${"x".repeat(len)}`;
      });
      expect(sample(chat, 400_000).length).toBeLessThanOrEqual(400_000);
    }
  });
});

/**
 * An emoji is two UTF-16 units. Cut between them, half an emoji is left over,
 * and OpenAI turns the whole request down as invalid JSON.
 */
describe("cutting text never splits an emoji", () => {
  const emoji = "😀";

  test("a long message cut where an emoji sits drops the emoji whole", () => {
    // 279 letters, then an emoji across the 280-unit cut.
    const { digest } = buildDigest(
      [msg("Anna", `${"a".repeat(279)}${emoji}${"b".repeat(50)}`, 1)],
      10_000,
    );
    expect(digest.transcript.isWellFormed()).toBe(true);
    expect(digest.transcript).toContain(`: ${"a".repeat(279)}…`);
  });

  test("an emoji that fits before the cut stays", () => {
    const { digest } = buildDigest(
      [msg("Anna", `${"a".repeat(278)}${emoji}${"b".repeat(50)}`, 1)],
      10_000,
    );
    expect(digest.transcript).toContain(`${"a".repeat(278)}${emoji}…`);
  });

  test("what the reader adds is capped the same way", () => {
    const { anonymize } = buildDigest([msg("Anna", "x", 1)], 10_000);
    const text = readerText(anonymize, `${"a".repeat(49)}${emoji}`, 50);
    expect(text.isWellFormed()).toBe(true);
    expect(text).toBe("a".repeat(49));
  });

  test("a window bigger than the budget is cut from the start safely", () => {
    // 101 units: the last 100 would start in the middle of the emoji.
    const out = sample([`${emoji}${"x".repeat(99)}`], 100);
    expect(out.isWellFormed()).toBe(true);
    expect(out).toBe("x".repeat(99));
  });
});

describe("restoreNames", () => {
  test("puts real names back everywhere, longest placeholder first", () => {
    const names = { "Person A": "Anna", "Person AA": "Zoe" };
    expect(
      restoreNames(
        {
          summary: "Person A and Person AA",
          people: [
            { name: "Person AA", role: "r", style: "Person A's friend" },
          ],
        },
        names,
      ),
    ).toEqual({
      summary: "Anna and Zoe",
      people: [{ name: "Zoe", role: "r", style: "Anna's friend" }],
    });
  });

  test("keeps a possessive on the name: German without an apostrophe, English with", () => {
    const names = { "Person A": "Anna", "Person B": "Tom Weber" };
    expect(
      restoreNames(
        {
          why: "Das greift Person Bs Entschuldigung und Person As Frage auf.",
          en: "It picks up Person B's apology.",
        },
        names,
      ),
    ).toEqual({
      why: "Das greift Tom Webers Entschuldigung und Annas Frage auf.",
      en: "It picks up Tom Weber's apology.",
    });
  });

  test("leaves words that only start like a placeholder alone", () => {
    const names = { "Person A": "Anna", "Person S": "Sam" };
    expect(
      restoreNames(
        { text: "Person Sam, Person Also, Person Asked, Person Bs" },
        names,
      ),
    ).toEqual({ text: "Person Sam, Person Also, Person Asked, Person Bs" });
  });

  test("also undoes a placeholder the model translated", () => {
    expect(
      restoreNames(
        { summary: "Persona A y Personne B, Pessoa A, Person C" },
        { "Person A": "Ana", "Person B": "Luc" },
      ),
    ).toEqual({ summary: "Ana y Luc, Ana, Person C" });
  });

  test("puts names back in scripts that write no spaces, and in translations there", () => {
    const names = { "Person A": "美咲", "Person B": "健太" };
    expect(
      restoreNames(
        {
          summary: "Person Aさんは計画担当で、Person Bは返信が遅い。",
          vibe: "人物Aと人物Bの旅",
          people: [{ name: "Person A", role: "計画係", style: "パーソンB" }],
        },
        names,
      ),
    ).toEqual({
      summary: "美咲さんは計画担当で、健太は返信が遅い。",
      vibe: "美咲と健太の旅",
      people: [{ name: "美咲", role: "計画係", style: "健太" }],
    });
    expect(
      restoreNames(
        {
          summary: "사람 A는 Person B에게 먼저 연락해요.",
          vibe: "व्यक्ति A और Person B",
          answer: "אדם A מתכננת, Person B משלם.",
        },
        { "Person A": "Noa", "Person B": "Yoni" },
      ),
    ).toEqual({
      summary: "Noa는 Yoni에게 먼저 연락해요.",
      vibe: "Noa और Yoni",
      answer: "Noa מתכננת, Yoni משלם.",
    });
  });
});

describe("tidyInsights", () => {
  it("keeps the New Year's resolutions, tidied, and adds none elsewhere", () => {
    const tidy = tidyInsights({
      resolutions: [
        { who: "Mia", title: " Book the trip ", description: "Six times." },
        { who: "Mia", title: "Book the trip", description: "Again." },
        { who: "together", title: "", description: "No title" },
        { who: "together", title: "Ask more", description: "" },
      ],
    });
    expect(tidy.resolutions).toEqual([
      { who: "Mia", title: "Book the trip", description: "Six times." },
      { who: "together", title: "Ask more", description: "" },
    ]);
    expect("resolutions" in tidyInsights({})).toBe(false);
  });

  test("drops blanks and repeats, and caps the lists", () => {
    const tidy = tidyInsights({
      answer: "  yes ",
      summary: "s",
      vibe: "v",
      topics: [
        { title: "Trip", description: "Lisbon" },
        { title: "Trip again", description: "lisbon " },
        { title: "", description: "" },
      ],
      people: [{ name: "Person A", role: "r", style: "s" }, { name: "" }],
      dynamics: [{ title: "x", description: "" }],
      highlights: ["a", "", "a", "b", "c", "d"],
    });
    expect(tidy.answer).toBe("yes");
    expect(tidy.topics).toEqual([
      { title: "Trip", description: "Lisbon", cites: [] },
    ]);
    expect(tidy.people).toHaveLength(1);
    expect(tidy.dynamics).toEqual([]);
    expect(tidy.highlights).toEqual(["a", "b", "c"]);
    // A reading from before reasons and steps: none to show.
    expect(tidy.answerWhy).toEqual([]);
    expect(tidy.nextSteps.try).toBe("");
  });

  it("keeps each highlight's citations beside it through the tidying", () => {
    const tidy = tidyInsights({
      highlights: ["a", "a", "b"],
      highlightCites: [["m1"], ["m2"], ["m3", 4]],
      dynamics: [
        { title: "x", description: "y", cites: ["m5"], badge: "reply" },
      ],
      answerWhy: [{ point: "p", cites: ["m6"] }, { point: " " }],
    });
    expect(tidy.highlights).toEqual(["a", "b"]);
    expect(tidy.highlightCites).toEqual([["m1"], ["m3"]]);
    expect(tidy.dynamics[0]).toMatchObject({ cites: ["m5"], badge: "reply" });
    expect(tidy.answerWhy).toEqual([{ point: "p", cites: ["m6"] }]);
  });
});

describe("fullPlaceholders", () => {
  const two = { "Person A": "Anna", "Person B": "Tom" };
  const group = { ...two, "Person C": "Mia", "Person D": "Noa" };
  const named = (text, language, names = group) =>
    restoreNames(fullPlaceholders(text, names, language), names);

  // From answers of the dev AI about made-up chats.
  test.each([
    [
      "de",
      "Also: A trägt insgesamt viel, B hat zuletzt häufiger den ersten Anstoß gegeben.",
      "Also: Anna trägt insgesamt viel, Tom hat zuletzt häufiger den ersten Anstoß gegeben.",
    ],
    ["de", "Nachts kann C nicht schlafen", "Nachts kann Mia nicht schlafen"],
    [
      "de",
      "Es passt [m3]. A plant, Person B folgt [m4] und C lacht.",
      "Es passt [m3]. Anna plant, Tom folgt [m4] und Mia lacht.",
    ],
    [
      "de",
      "Wenn B schreibt, hilft Cs Humor.",
      "Wenn Tom schreibt, hilft Mias Humor.",
    ],
    [
      "en",
      "A greets, B checks in, C laughs, and D organizes.",
      "Anna greets, Tom checks in, Mia laughs, and Noa organizes.",
    ],
    [
      "en",
      "The chat shows A’s parrot and B's pizza.",
      "The chat shows Anna’s parrot and Tom's pizza.",
    ],
    ["en", "A and B keep it going.", "Anna and Tom keep it going."],
    [
      "it",
      "Person A, B e C sostengono il filo.",
      "Anna, Tom e Mia sostengono il filo.",
    ],
    [
      "es",
      "A saluda, B pregunta y C ríe.",
      "Anna saluda, Tom pregunta y Mia ríe.",
    ],
    [
      "es",
      "Ana anima, C confirma, A aparece de noche.",
      "Ana anima, Mia confirma, Anna aparece de noche.",
    ],
    ["ja", "Aは計画、Bは返信。", "Annaは計画、Tomは返信。"],
  ])("writes a shortened placeholder out (%s): %s", (language, said, shown) => {
    expect(named(said, language)).toBe(shown);
  });

  test("does the same for two people, in every text of a reading", () => {
    expect(
      named(
        {
          answerShort: "A brings stories, B often makes plans.",
          people: [{ name: "A", role: "r" }],
          answerWhy: [{ point: "Mostly B.", cites: ["m1"] }],
        },
        "en",
        two,
      ),
    ).toEqual({
      answerShort: "Anna brings stories, Tom often makes plans.",
      people: [{ name: "Anna", role: "r" }],
      answerWhy: [{ point: "Mostly Tom.", cites: ["m1"] }],
    });
  });

  test.each([
    ["en", "A parrot steals the scene"],
    ["en", "A long chat, B-sides included. A calm, steady pace."],
    ["en", "What A Day"],
    ["en", "A long chat, a good one."],
    ["en", "They fell back on plan B, got an A and went from A to B."],
    ["de", "Es waren 20 C am See."],
    ["de", "Plan B klappt, z. B. mit Vitamin C von A nach B."],
    ["de", "Das A und O ist die Serie A, sagt das A-Team."],
    ["de", "Jemand schrieb „B ist zu weit“."],
    ["pt", "A piada do pombo, A playlist de sempre"],
    ["it", "A volte chiude la serata."],
    ["en", "Z is nobody here."],
  ])("leaves an ordinary letter alone (%s): %s", (language, said) => {
    expect(named(said, language)).toBe(said);
  });
});
