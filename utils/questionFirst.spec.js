import {
  OWN,
  QUESTIONS,
  RELATIONSHIPS,
  chartFor,
  questionFirstArm,
  questionTarget,
  questionText,
  rememberQuestionFirst,
  showsQuestionFirst,
  togglePick,
} from "./questionFirst";
import { AI_QUESTIONS } from "./ai/questions";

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

describe("the questions", () => {
  it("offers the brief's questions per relationship, none for a group", () => {
    const offered = Object.fromEntries(
      RELATIONSHIPS.map(({ id, questions }) => [id, questions.map(Number)]),
    );
    expect(offered).toEqual({
      crush: [1, 2, 4, 25],
      partner: [6, 7, 8, 23],
      ex: [11, 14, 13, 12],
      friend: [15, 16, 17],
      family: [19, 18],
      other: [20, 21, 22],
      group: [],
    });
    expect(Object.values(offered).flat().sort()).toEqual(
      Object.keys(QUESTIONS).map(Number).sort(),
    );
  });

  it("has the brief's graphic for each", () => {
    const by = (chart) =>
      Object.keys(QUESTIONS)
        .filter((id) => chartFor(id) === chart)
        .map(Number);
    expect(by("messages")).toEqual([11, 12, 14, 15, 22]);
    expect(by("starts")).toEqual([2, 7, 13, 16, 18]);
    expect(by("replies")).toEqual([4, 17, 21]);
    expect(by(null)).toEqual([1, 6, 8, 19, 20, 23, 25]);
    expect(chartFor(OWN)).toBeNull();
  });

  it("takes up to three, in the order picked", () => {
    let picked = ["1", "2", OWN].reduce(togglePick, []);
    expect(picked).toEqual(["1", "2", OWN]);
    expect(togglePick(picked, "4")).toEqual(picked);
    picked = togglePick(picked, "1");
    expect(togglePick(picked, "4")).toEqual(["2", OWN, "4"]);
  });

  it("asks with what was typed, and not before", () => {
    expect(questionText("2")).toBe("Are they into me?");
    expect(questionText(OWN, { own: "  Why? " })).toBe("Why?");
    expect(questionText(OWN, { own: "  " })).toBe("");
    expect(questionText("20", { topic: " " })).toBe("");
    expect(questionText("20", { topic: "my $& job? " })).toBe(
      "What do they think about my $& job?",
    );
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
