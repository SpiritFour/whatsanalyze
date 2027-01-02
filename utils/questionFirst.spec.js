import {
  FREE_TOTAL,
  OWN,
  QUESTIONS,
  RELATIONSHIPS,
  askNote,
  callName,
  chartFor,
  fitsGroup,
  freeNote,
  freeState,
  freeUsed,
  keepFreeUsed,
  questionFirstArm,
  questionTarget,
  questionText,
  rememberQuestionFirst,
  showsQuestionFirst,
  togglePick,
  utcDay,
} from "./questionFirst";
import { AI_QUESTIONS } from "./ai/questions";
import { messages } from "./translations";

/** vue-i18n's t, as far as these texts need it. */
const tIn =
  (locale) =>
  (key, named = {}) =>
    key
      .split(".")
      .reduce((texts, part) => texts[part], messages[locale])
      .replace(/\{(\w+)\}/g, (_, name) => named[name]);
const t = tIn("en");

describe("the switch", () => {
  beforeEach(() => {
    const kept = new Map();
    global.window = {
      localStorage: {
        getItem: (key) => kept.get(key) ?? null,
        setItem: (key, value) => kept.set(key, value),
      },
    };
  });
  afterEach(() => delete global.window);
  const shown = () => showsQuestionFirst(questionFirstArm());

  it("is off for everyone who hasn't picked it", () => {
    expect(shown()).toBe(false);
    rememberQuestionFirst("?question_first=yes&utm_source=x");
    expect(shown()).toBe(false);
  });

  it("stays on after the link, until switched off", () => {
    rememberQuestionFirst("?question_first=new");
    rememberQuestionFirst("");
    expect(shown()).toBe(true);
    rememberQuestionFirst("?question_first=control");
    expect(shown()).toBe(false);
  });

  it("shows a state of the free questions by link, and starts over", () => {
    for (const state of ["free", "tomorrow", "pro"]) {
      rememberQuestionFirst(`?question_first=${state}`);
      expect(shown()).toBe(true);
      expect(freeState(freeUsed())).toBe(state);
    }
    rememberQuestionFirst("?question_first=new");
    expect(freeState(freeUsed())).toBe("pro");
    rememberQuestionFirst("?question_first=control");
    expect(freeUsed().total).toBe(0);
  });

  it("gives one free question a day, three in total", () => {
    const states = [];
    for (const day of ["2026-12-30", "2026-12-31", "2027-01-05"]) {
      const { total } = freeUsed();
      states.push(freeState(freeUsed(), day));
      keepFreeUsed({ total: total + 1, day });
      states.push(freeState(freeUsed(), day));
    }
    states.push(freeState(freeUsed(), "2027-01-06"));
    expect(states).toEqual([
      "free",
      "tomorrow",
      "free",
      "tomorrow",
      "free",
      "pro",
      "pro",
    ]);
  });

  it("starts at none for unreadable storage", () => {
    window.localStorage.setItem("whatsanalyze_free_questions", "{");
    expect(freeUsed()).toEqual({ total: 0, day: "" });
  });

  it("is off where storage is blocked", () => {
    global.window = {
      get localStorage() {
        throw new Error("blocked");
      },
    };
    rememberQuestionFirst("?question_first=new");
    expect(shown()).toBe(false);
  });
});

describe("what is free, in words", () => {
  const today = utcDay();
  it.each([
    [
      0,
      "",
      "One answer is free today, the next one tomorrow and the last one the day after.",
    ],
    [1, "", "One answer is free today, and one more tomorrow."],
    [2, "", "One answer is free today, your last free one."],
    // Turned away by the function: someone else on this connection asked.
    [0, today, "Your next free answer is tomorrow."],
    [1, today, "Your next free answer is tomorrow."],
    [2, today, "Your last free answer is tomorrow."],
    [
      FREE_TOTAL,
      "",
      "You've used your 3 free answers, the next one needs Pro.",
    ],
  ])("%i used, last on %j", (total, day, text) => {
    expect(freeNote({ total, day }, t, today)).toBe(text);
  });
});

describe("what a tap costs, in words", () => {
  const today = utcDay();
  it.each([
    [0, "", "Asking uses today's free answer. The next one is free tomorrow."],
    [2, "", "Asking uses your last free answer. After that you need Pro."],
    [1, today, "Your next free answer is tomorrow. With Pro you can ask now."],
    [3, "", "You've used your 3 free answers, the next one needs Pro."],
  ])("%i used, last on %j", (total, day, text) => {
    expect(askNote({ total, day }, t, today)).toBe(text);
  });
});

describe("the texts in every language", () => {
  it.each(Object.keys(messages))("has all of them in %s", (locale) => {
    const own = tIn(locale);
    for (const id of Object.keys(QUESTIONS)) {
      expect(questionText(id, own)).toBeTruthy();
      if (QUESTIONS[id].named)
        expect(questionText(id, own, { name: "Leo" })).toContain("Leo");
    }
    for (const { id } of RELATIONSHIPS)
      expect(own(`questionFirst.who_${id}`)).toBeTruthy();
  });
});

describe("the other person's name", () => {
  it.each([
    ["Leo", "Leo"],
    ["Leo Baumann 🌻", "Leo"],
    ["~\u202fLeo", "Leo"],
    ["\u200e❤️Zoë❤️", "Zoë"],
    ["Dr. Anna Weber", "Dr. Anna Weber"],
    ["My Love ❤️", "My Love"],
    ["Jean-Luc O'Neill", "Jean-Luc"],
    ["佐藤美咲", "佐藤美咲"],
    ["+49 170 1234567", ""],
    ["🌻", ""],
    ["Instagram User", ""],
    ["", ""],
  ])("%j is called %j", (saved, called) => {
    expect(callName(saved)).toBe(called);
  });

  it("goes into each question that speaks of them", () => {
    const named = Object.fromEntries(
      Object.keys(QUESTIONS).map((id) => [
        id,
        questionText(id, t, { name: "Leo" }),
      ]),
    );
    expect(named).toEqual({
      1: "Which of my messages made Leo happiest?",
      2: "Is Leo into me?",
      4: "Is Leo losing interest?",
      6: "How can I surprise Leo?",
      7: "How can Leo and I talk better?",
      8: "What do Leo and I keep fighting about, and how do we stop?",
      11: "What can I learn from this, and do differently?",
      12: "How do I get Leo back?",
      13: "Should I text Leo again?",
      14: "When did it start going wrong?",
      15: "What makes my friendship with Leo special?",
      16: "Is my friendship with Leo one-sided?",
      17: "Is Leo annoyed with me?",
      18: "How can I get closer to Leo?",
      19: "Where do Leo and I misunderstand each other?",
      21: "What does Leo really think of me?",
      22: "Is there anything I should be worried about?",
      23: "What would be a nice present for Leo?",
      25: "How can I communicate better?",
      31: "Who keeps the group alive?",
      32: "What is my role in the group?",
      33: "Who gets along best here?",
      34: "Is the group slowly going quiet?",
    });
    expect(questionText(OWN, t, { own: "Are they ok?", name: "Leo" })).toBe(
      "Are they ok?",
    );
  });
});

describe("the questions", () => {
  it("offers the questions per relationship", () => {
    const offered = Object.fromEntries(
      RELATIONSHIPS.map(({ id, questions }) => [id, questions.map(Number)]),
    );
    expect(offered).toEqual({
      crush: [1, 2, 4, 25],
      partner: [6, 7, 8, 23],
      ex: [11, 14, 13, 12],
      friend: [15, 16, 17],
      family: [19, 18],
      other: [21, 19, 22],
      group: [31, 32, 33, 34],
    });
    expect([...new Set(Object.values(offered).flat())].sort()).toEqual(
      Object.keys(QUESTIONS).map(Number).sort(),
    );
  });

  it("has a graphic for each, messages over time where no other fits", () => {
    const by = (chart) =>
      Object.keys(QUESTIONS)
        .filter((id) => chartFor(id) === chart)
        .map(Number);
    expect(by("messages")).toEqual([
      1, 6, 8, 11, 12, 14, 15, 19, 22, 23, 25, 32, 33, 34,
    ]);
    expect(by("starts")).toEqual([2, 7, 13, 16, 18]);
    expect(by("replies")).toEqual([4, 17, 21]);
    expect(by("people")).toEqual([31]);
    expect(chartFor(OWN)).toBe("messages");
  });

  it("keeps only what fits for a group", () => {
    expect([...Object.keys(QUESTIONS), OWN].filter(fitsGroup)).toEqual([
      "31",
      "32",
      "33",
      "34",
      OWN,
    ]);
  });

  it("takes up to three, in the order picked", () => {
    let picked = ["1", "2", OWN].reduce(togglePick, []);
    expect(picked).toEqual(["1", "2", OWN]);
    expect(togglePick(picked, "4")).toEqual(picked);
    picked = togglePick(picked, "1");
    expect(togglePick(picked, "4")).toEqual(["2", OWN, "4"]);
  });

  it("asks with what was typed, and not before", () => {
    expect(questionText("2", t)).toBe("Are they into me?");
    expect(questionText(OWN, t, { own: "  Why? " })).toBe("Why?");
    expect(questionText(OWN, t, { own: "  " })).toBe("");
    // No longer offered, but kept with chats: shown as it was asked then.
    expect(questionText("20", t, { name: "Leo" })).toBe("");
  });

  it("asks the sample chat only what it has a reading for", () => {
    expect(questionTarget("2")).toBe("custom");
    expect(questionTarget("2", true)).toBe("into");
    expect(questionTarget("6", true)).toBe("custom");
    const ready = AI_QUESTIONS.map((q) => q.id);
    for (const { sample } of Object.values(QUESTIONS))
      if (sample) expect(ready).toContain(sample);
  });
});
