import { chatFacts, conversations } from "./facts";
import { detectLanguage, isInLanguage, isInScript } from "./language";
import { SLICE_LIMITS, pickSlices } from "./slices";
import {
  checkNote,
  splitSentences,
  checkSlice,
  echoesInstructions,
  misattributed,
} from "./validate";
import { composeReading, duration, styleSentence } from "./compose";
import { buildDigest } from "../digest";
import { analyzeInactivity } from "../../inactivity";
import { answerQuestion, describeSlice, parseAnswer } from "./tasks";
import { readChat, runKey } from "./pipeline";
import { T } from "./templates";

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;
const START = new Date(2025, 0, 6, 9, 0).getTime();

/**
 * A made-up chat between two: friendly every few days for a year, one
 * fight in May, a warm evening in March, a long silence in the autumn.
 */
function chat() {
  const out = [];
  const say = (t, a, x) => out.push({ t, a, x });
  for (let d = 0; d < 360; d += 3) {
    if (d > 250 && d < 290) continue; // five weeks of silence
    const t = START + d * DAY;
    say(t, "Person A", "Good morning! How did you sleep?");
    say(t + 4 * MIN, "Person B", "ok, long day ahead");
    say(t + 5 * MIN, "Person A", "Want to get pizza tonight?");
    say(t + 30 * MIN, "Person B", "maybe, I'll text you later");
    say(t + 32 * MIN, "Person A", "Sure, the place near the station");
    say(t + 40 * MIN, "Person B", "deal");
  }
  const fight = START + 130 * DAY + 20 * 60 * MIN;
  [
    ["Person A", "Why did you forget the concert tickets again?"],
    ["Person B", "I'm sorry, work was crazy today"],
    ["Person A", "You always say that when you forget something"],
    ["Person B", "That's not fair, I have a lot going on"],
    ["Person A", "And I don't? I was looking forward to it so much"],
    ["Person B", "I'll check if there are tickets left"],
    ["Person B", "Sold out. I'm really sorry"],
    ["Person A", "Whatever. I'm just disappointed"],
    ["Person B", "Can I come over tomorrow?"],
    ["Person A", "Fine. Bring chocolate"],
  ].forEach(([a, x], i) => say(fight + i * 2 * MIN, a, x));
  const warm = START + 70 * DAY + 21 * 60 * MIN;
  [
    ["Person B", "I booked two tickets to Lisbon for your birthday"],
    ["Person A", "NO WAY. I love you ❤️"],
    ["Person B", "love you too ❤️"],
    ["Person A", "you are the best, I can't believe it 🥰"],
    ["Person B", "miss you already ❤️"],
    ["Person A", "miss you more 😘"],
    ["Person B", "sleep well ❤️"],
    ["Person A", "you too, can't wait for Lisbon 🥰"],
    ["Person B", "❤️❤️ sweet dreams"],
    ["Person A", "love you, goodnight 😘"],
  ].forEach(([a, x], i) => say(warm + i * MIN, a, x));
  return out.sort((x, y) => x.t - y.t);
}

const ALIASES = ["Person A", "Person B"];

describe("language", () => {
  it("tells the site's languages apart and passes short texts", () => {
    expect(detectLanguage("Ich habe heute keine Zeit, aber morgen gerne")).toBe(
      "de",
    );
    expect(detectLanguage("I don't have time today but tomorrow is fine")).toBe(
      "en",
    );
    expect(detectLanguage("ok 👍")).toBeNull();
    expect(isInLanguage("They plan a trip and argue about it", "de")).toBe(
      false,
    );
    expect(isInLanguage("Pizza", "de")).toBe(true);
  });

  it("fails a text mostly in another script, whatever its words", () => {
    // What the phone's 1B model wrote into English readings of made-up
    // Japanese, Chinese, Korean, Hindi and Hebrew chats: no English word
    // to vote with, so only the script tells.
    for (const text of [
      "京都行かない？",
      "宿は旅館にする？ゲストハウス？",
      "住民宿還是青年旅館",
      "쓰레기 버렸어?",
      "चेक इपॉक्स",
      "אנן, כל קבות, כל קבות",
      "میلون או אכסניה?",
    ]) {
      expect(isInLanguage(text, "en")).toBe(false);
    }
    // "Person A" is a name in every language: it doesn't make a line English.
    expect(isInLanguage("Person B: 宿は旅館にする？ゲストハウス？", "en")).toBe(
      false,
    );
    expect(isInLanguage("Person A asks Person B 京都行かない", "en")).toBe(
      false,
    );
    // A word of the chat's own script in an English sentence is fine.
    expect(
      isInLanguage("Person A suggests a ryokan (旅館) near the station", "en"),
    ).toBe(true);
    expect(isInLanguage("Tokyo 東京", "en")).toBe(true);
    expect(isInLanguage("Ramen", "it")).toBe(true);
    // Nothing to judge: no letters at all.
    expect(isInScript("13,400 🎉", "en")).toBe(true);
    // The site's other languages go by their own script.
    expect(isInLanguage("京都旅行の計画", "ja")).toBe(true);
    expect(isInLanguage("They plan a trip to Kyoto", "ja")).toBe(false);
    expect(isInLanguage("טיסה לאילת", "he")).toBe(true);
    expect(isInLanguage("搭火車去花蓮", "zh-hant")).toBe(true);
  });
});

describe("facts", () => {
  const messages = chat();
  const facts = chatFacts(messages, ALIASES);

  it("counts who starts conversations and how fast each answers", () => {
    const a = facts.people.find((p) => p.alias === "Person A");
    const b = facts.people.find((p) => p.alias === "Person B");
    expect(a.startShare).toBeGreaterThan(0.9);
    expect(b.replyMedianMs).toBeGreaterThan(a.replyMedianMs);
  });

  it("finds the longest silence and who broke it", () => {
    expect(facts.silence.ms).toBeGreaterThan(30 * DAY);
    expect(facts.silence.brokenBy).toBe("Person A");
  });

  it("splits conversations at three-hour pauses", () => {
    const convs = conversations(messages);
    for (const c of convs) {
      for (let i = c.start + 1; i < c.end; i++) {
        expect(messages[i].t - messages[i - 1].t).toBeLessThan(3 * 60 * MIN);
      }
    }
  });
});

describe("slices", () => {
  const messages = chat();
  const slices = pickSlices(messages, SLICE_LIMITS.desktop);

  it("reads the fight and the warm evening, each from one conversation", () => {
    const heated = slices.find((s) => s.kind === "heated");
    const warm = slices.find((s) => s.kind === "warm");
    expect(heated.lines.map((l) => l.x).join(" ")).toMatch(/concert tickets/);
    expect(warm.lines.map((l) => l.x).join(" ")).toMatch(/Lisbon/);
    for (const s of slices) {
      const times = s.lines.map((l) => messages[l.i].t);
      expect(Math.max(...times) - Math.min(...times)).toBeLessThan(DAY);
    }
  });

  it("ends with the latest exchange and stays within its limits", () => {
    const recent = slices.find((s) => s.kind === "recent");
    expect(recent.lines.at(-1).i).toBe(messages.length - 1);
    expect(slices.length).toBeLessThanOrEqual(SLICE_LIMITS.desktop.slices);
    for (const s of slices) {
      expect(s.lines.length).toBeLessThanOrEqual(SLICE_LIMITS.desktop.messages);
    }
  });
});

describe("validate", () => {
  const slice = pickSlices(chat(), SLICE_LIMITS.desktop).find(
    (s) => s.kind === "heated",
  );

  it("keeps slots that pass", () => {
    const out = checkSlice(
      {
        topic: "concert tickets",
        about:
          "A forgotten ticket purchase turns into an argument and an apology.",
        tone: "tense",
        moment: 3,
      },
      slice,
      "en",
    );
    expect(out).toMatchObject({
      topic: "Concert tickets",
      raw: "concert tickets",
      tone: "tense",
      moment: 3,
    });
    expect(out.about).toMatch(/apology\.$/);
  });

  it("drops each bad slot on its own", () => {
    const out = checkSlice(
      {
        topic: "Person A",
        about: "Sarah and Person C fight about 300 euros on 12 May.",
        tone: "angry",
        moment: 99,
      },
      slice,
      "en",
    );
    expect(out).toMatchObject({
      topic: null,
      about: null,
      tone: null,
      moment: null,
    });
    expect(out.issues).toEqual(
      expect.arrayContaining([
        "topic:person_as_topic",
        "about:invented_name",
        "about:unknown_person",
        "about:invented_number",
        "tone:invalid",
        "moment:invalid",
      ]),
    );
  });

  it("drops a sentence in the wrong language", () => {
    const out = checkSlice(
      {
        topic: "Konzertkarten",
        about: "They argue because the tickets were forgotten again.",
        tone: "tense",
        moment: 1,
      },
      slice,
      "de",
    );
    expect(out.about).toBeNull();
    expect(out.issues).toContain("about:language");
    expect(out.topic).toBe("Konzertkarten");
  });

  it("drops a chat line copied into an English reading, keeps it quoted", () => {
    const trip = {
      id: "s1",
      kind: "longest",
      day: START,
      keywords: [],
      lines: [
        { n: 1, a: "Person A", x: "京都行かない？" },
        { n: 2, a: "Person B", x: "いいね！14日なら空いてる" },
        { n: 3, a: "Person A", x: "宿は旅館にする？ゲストハウス？" },
        { n: 4, a: "Person B", x: "旅館がいい、温泉あるところ" },
      ],
    };
    const copied = checkSlice(
      {
        topic: "京都行かない？",
        about: "Person B: 宿は旅館にする？ゲストハウス？",
        tone: "practical",
        moment: 3,
      },
      trip,
      "en",
    );
    expect(copied).toMatchObject({ topic: null, about: null });
    expect(copied.issues).toEqual(
      expect.arrayContaining(["topic:language", "about:language"]),
    );

    for (const about of [
      "Person A asks “宿は旅館にする？ゲストハウス？” and Person B picks the inn.",
      "Person A asks 「宿は旅館にする？」 and Person B picks the inn.",
    ]) {
      const quoted = checkSlice(
        { topic: "Where to stay", about, tone: "practical", moment: 3 },
        trip,
        "en",
      );
      expect(quoted).toMatchObject({ topic: "Where to stay", about });
    }
    // A quote is still checked against the chat.
    expect(
      checkSlice(
        {
          topic: "Where to stay",
          about: "Person A asks 「ホテルにする？」 and Person B picks the inn.",
          tone: "practical",
          moment: 3,
        },
        trip,
        "en",
      ).issues,
    ).toContain("about:quote_not_in_source");
  });

  it("drops a slot that says the model's own instructions back", () => {
    const { system } = describeSlice(slice, "en");
    const echo = checkSlice(
      {
        topic: "what they talk about",
        about: "Never a person, a subject, plan or event from the excerpt.",
        tone: "tense",
        moment: 3,
      },
      slice,
      "en",
      system,
    );
    expect(echo).toMatchObject({ topic: null, about: null });
    expect(echo.issues).toEqual(
      expect.arrayContaining(["topic:instructions", "about:instructions"]),
    );
    expect(echoesInstructions("a subject, plan or event", system)).toBe(true);
    // A real answer shares words with the instructions, not whole runs of
    // them; placeholders listed in both don't count.
    const fine = checkSlice(
      {
        topic: "concert tickets",
        about:
          "A forgotten ticket purchase turns into an argument and an apology.",
        tone: "tense",
        moment: 3,
      },
      slice,
      "en",
      system,
    );
    expect(fine.issues).toEqual([]);
    expect(
      echoesInstructions(
        "Person A and Person B talk about what happens in the evening.",
        system,
      ),
    ).toBe(false);
  });

  it("drops a sentence that gives someone else's words to a person", () => {
    // In the fight, Person B forgot the tickets and Person A is disappointed.
    expect(
      misattributed(
        "Person B checks if tickets are left and apologises.",
        slice,
      ),
    ).toBe(false);
    expect(
      misattributed("Person A apologises because work was crazy.", slice),
    ).toBe(true);
    expect(
      misattributed("They argue about forgotten concert tickets.", slice),
    ).toBe(false);
  });

  it("drops a message retold in the first person", () => {
    const out = checkSlice(
      {
        topic: "tickets",
        about: "I forgot the tickets again, sorry.",
        tone: "tense",
        moment: 2,
      },
      slice,
      "en",
    );
    expect(out.about).toBeNull();
    expect(out.issues).toContain("about:first_person");
  });

  it("splits sentences after . ! ? and keeps the punctuation", () => {
    expect(splitSentences("Hi. Why?!  Ok…\nNo 3.5 x! ")).toEqual([
      "Hi.",
      "Why?!",
      "Ok…\nNo 3.5 x!",
      "",
    ]);
    expect(
      checkNote(
        { note: "A b c d. E f g h. I j k l." },
        {
          lang: "en",
          source: "",
          aliases: ALIASES,
        },
      ).issues,
    ).toContain("sentences");
  });

  it("checks the note on a question", () => {
    const source = "Person A: Why did you forget the concert tickets again?";
    expect(
      checkNote(
        { note: "Person A is hurt that the tickets were forgotten again." },
        { lang: "en", source, aliases: ALIASES },
      ).note,
    ).toBeTruthy();
    expect(
      checkNote(
        { note: "Person A only replied 2 times." },
        { lang: "en", source, aliases: ALIASES },
      ).note,
    ).toBeNull();
    const { system } = answerQuestion({
      question: "Who cares more?",
      me: "Person A",
      lang: "en",
      facts: [],
      topics: [],
    });
    const echo = checkNote(
      { note: "Something said or done in it that bears on the question." },
      { lang: "en", source, aliases: ALIASES, instructions: system },
    );
    expect(echo.note).toBeNull();
    expect(echo.issues).toContain("instructions");
  });
});

describe("compose", () => {
  const messages = chat();
  const facts = chatFacts(messages, ALIASES);
  const slices = pickSlices(messages, SLICE_LIMITS.desktop);

  it.each(Object.keys(T))(
    "fills every template in %s, even with no model output",
    (lang) => {
      const reading = composeReading({ facts, slices, described: {}, lang });
      const text = JSON.stringify(reading);
      expect(text).not.toMatch(/\{\w+\}/);
      expect(reading.people.map((p) => p.name)).toEqual(ALIASES);
      expect(reading.dynamics.length).toBeGreaterThanOrEqual(2);
      expect(reading.highlights.length).toBeGreaterThanOrEqual(1);
      for (const h of reading.highlights) {
        const quote = h.match(/[“„«] ?(.+?) ?[”“»]$/)[1];
        expect(messages.some((m) => m.x === quote)).toBe(true);
      }
    },
  );

  it("says waits the way people do", () => {
    expect(duration(40 * 1000, "en")).toBe("a minute");
    expect(duration(12 * MIN, "en")).toBe("12 minutes");
    expect(duration(70 * MIN, "de")).toBe("einer Stunde");
  });

  it("does not crash on high-laugh short chats where no participant meets the minimum count", () => {
    const shortMessages = [];
    for (let i = 0; i < 10; i++) {
      shortMessages.push({
        t: START + i * MIN,
        a: i % 2 === 0 ? "Person A" : "Person B",
        x: i < 4 ? "hahaha 😂" : "sounds good",
      });
    }
    const shortFacts = chatFacts(shortMessages, ALIASES);
    expect(shortFacts.laughRate).toBeGreaterThanOrEqual(0.08);
    const shortSlices = pickSlices(shortMessages, SLICE_LIMITS.mobile);
    const reading = composeReading({
      facts: shortFacts,
      slices: shortSlices,
      described: {},
      lang: "de",
    });
    expect(reading.people.map((p) => p.name)).toEqual(ALIASES);
    expect(
      reading.dynamics.find((d) => d.title === T.de.dyn.laughTitle),
    ).toBeUndefined();
  });
});

describe("parseAnswer", () => {
  it("reads JSON behind a think block or a fence, and nothing else", () => {
    expect(parseAnswer('<think></think>{"a":1}')).toEqual({ a: 1 });
    expect(parseAnswer('```json\n{"a":1}\n```')).toEqual({ a: 1 });
    expect(parseAnswer("no json")).toBeNull();
    expect(parseAnswer('{"a":')).toBeNull();
  });
});

describe("readChat", () => {
  const messages = chat();
  const good = async (task) =>
    task.name === "slice"
      ? JSON.stringify({
          topic: "plans",
          about: "They make plans for the evening and settle on a place.",
          tone: "playful",
          moment: 1,
        })
      : JSON.stringify({
          note: "Person B apologises and offers to come over the next day.",
        });

  it("uses what the model filled in, and counts the rest", async () => {
    const out = await readChat({
      messages,
      aliases: ALIASES,
      lang: "en",
      complete: good,
    });
    expect(out.insights.topics[0]).toEqual({
      title: "Plans",
      description: "They make plans for the evening and settle on a place.",
    });
    expect(out.insights.vibe).toBeTruthy();
    expect(out.log.every((e) => e.issues.length === 0)).toBe(true);
  });

  it("still writes a reading when every model step fails", async () => {
    const out = await readChat({
      messages,
      aliases: ALIASES,
      lang: "de",
      ask: { preset: "effort", question: "Wer gibt sich mehr Mühe?" },
      complete: async () => {
        throw Object.assign(new Error("Prompt too long"), {
          recoverable: true,
        });
      },
    });
    expect(out.insights.summary).toMatch(/Person A und Person B/);
    expect(out.insights.answer).toMatch(/^In Zahlen:/);
  });

  it("keeps a Japanese chat's lines and its own instructions out of an English reading", async () => {
    // Made up. The model answers as the phone's 1B model did on one like it.
    const lines = [
      ["Person A", "京都行かない？"],
      ["Person B", "いいね！ゲストハウスに泊まる？"],
      ["Person A", "ゲストハウスより旅館がいいな"],
      ["Person B", "了解、旅館を探してみる"],
      ["Person A", "温泉があるところがいい"],
      ["Person B", "ゲストハウスなら安いけどね"],
      ["Person A", "たまには贅沢しようよ"],
      ["Person B", "わかった、予約しておくね"],
      ["Person A", "ありがとう！楽しみ"],
      ["Person B", "新幹線の時間も調べる"],
    ];
    const japanese = lines.map(([a, x], i) => ({ t: START + i * MIN, a, x }));
    const out = await readChat({
      messages: japanese,
      aliases: ALIASES,
      lang: "en",
      device: "mobile",
      complete: async () =>
        JSON.stringify({
          topic: "京都行かない？",
          about: "Never a person, a subject, plan or event from the excerpt.",
          tone: "tense",
          moment: 7,
        }),
    });
    expect(out.log[0].issues).toEqual(
      expect.arrayContaining(["topic:language", "about:instructions"]),
    );
    const prose = JSON.stringify([out.insights.summary, out.insights.topics]);
    expect(prose).not.toMatch(
      /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,
    );
    expect(prose).not.toMatch(/Never a person/);
    // No topic left to name: the summary still says something.
    expect(out.insights.summary).toMatch(
      /^The tone between Person A and Person B is mostly /,
    );
  });

  it("fails the run when the model itself fails", async () => {
    await expect(
      readChat({
        messages,
        aliases: ALIASES,
        lang: "en",
        complete: async () => {
          throw new Error("Device was lost");
        },
      }),
    ).rejects.toThrow("Device was lost");
  });

  it("resumes from saved steps without asking again", async () => {
    let saved = null;
    let calls = 0;
    const counting = async (task) => {
      calls += 1;
      return good(task);
    };
    await readChat({
      messages,
      aliases: ALIASES,
      lang: "en",
      complete: counting,
      onSave: (s) => {
        saved = s;
      },
    });
    const first = calls;
    await readChat({
      messages,
      aliases: ALIASES,
      lang: "en",
      complete: counting,
      saved,
    });
    expect(calls).toBe(first);
    // A different question is a different run.
    expect(runKey(messages, "en", { question: "x" })).not.toBe(saved.key);
  });
});

describe("agreeing with the results page", () => {
  it("labels a length by the number it shows", () => {
    const base = {
      emojiRate: 0.05,
      questionRate: 0,
      burstRate: 0,
      nightRate: 0,
    };
    const john = styleSentence({ ...base, avgWords: 5.6 }, "en");
    const jane = styleSentence({ ...base, avgWords: 6.4 }, "en");
    expect(john).toMatch(/^Writes medium-length messages \(about 6 words\)/);
    expect(jane).toMatch(/^Writes medium-length messages \(about 6 words\)/);
    expect(styleSentence({ ...base, avgWords: 5.4 }, "en")).toMatch(
      /^Writes short messages \(about 5 words\)/,
    );
  });

  /**
   * Two people over 40 days. Jane opens most mornings; John opens some
   * evenings 4 hours after the last message (a new conversation by the
   * pipeline's own 3-hour rule, not by the page's 6 hours), and once with a
   * photo (media, which the page counts and the model never sees).
   */
  function rawChat() {
    const out = [];
    const at = (day, h, m = 0) => new Date(2025, 0, 1 + day, h, m);
    const say = (date, author, message) => out.push({ date, author, message });
    for (let d = 0; d < 40; d++) {
      const opener = d % 3 === 0 ? "John" : "Jane";
      const other = opener === "John" ? "Jane" : "John";
      say(at(d, 9), opener, "Good morning, how did you sleep?");
      say(at(d, 9, 1), other, "ok, long day ahead of me");
      say(at(d, 9, 2), opener, "Lunch later?");
      say(at(d, 9, 30), other, "sure, at noon");
      say(at(d, 13, 30), "John", "back at my desk, that was nice");
      say(at(d, 13, 32), "Jane", "it was, see you tonight");
    }
    say(at(40, 9), "John", "<Media omitted>");
    say(at(40, 9, 5), "Jane", "haha what a view");
    return out;
  }

  it("states the conversation starts and their shares exactly as the lens does", async () => {
    const raw = rawChat();
    const lens = analyzeInactivity(raw);
    const { digest, names, messages, counts } = buildDigest(raw, 48_000);
    const out = await readChat({
      messages,
      aliases: digest.participants.map((p) => p.alias),
      lang: "en",
      counts,
      complete: async () => "{}",
    });
    const starts = out.insights.dynamics.find(
      (d) => d.title === "Who reaches out first",
    );
    const alias = (name) => Object.keys(names).find((a) => names[a] === name);
    for (const p of lens.participants) {
      expect(starts.description).toContain(`${p.conversationStartersPct}%`);
    }
    const jane = lens.participants.find((p) => p.name === "Jane");
    expect(starts.description).toMatch(
      new RegExp(`^${alias("Jane")} starts ${jane.conversationStartersPct}%`),
    );
    // Without the shared counts, the pipeline's own 3-hour rule says otherwise.
    const own = await readChat({
      messages,
      aliases: digest.participants.map((p) => p.alias),
      lang: "en",
      complete: async () => "{}",
    });
    expect(
      own.insights.dynamics.find((d) => d.title === "Who reaches out first")
        .description,
    ).not.toBe(starts.description);
  });

  it("says a reply time is the typical one when the average reads far longer", async () => {
    const raw = rawChat();
    const { digest, messages, counts } = buildDigest(raw, 48_000);
    const out = await readChat({
      messages,
      aliases: digest.participants.map((p) => p.alias),
      lang: "en",
      counts,
      complete: async () => "{}",
    });
    const reply = out.insights.dynamics.find((d) => d.title === "Reply speed");
    expect(reply.description).toMatch(/typical reply; the average is longer/);
  });
});
