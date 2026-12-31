import {
  askChat,
  buildIndex,
  classifyQuestion,
  namedDates,
  pickExcerpts,
  prepareChat,
  search,
  terms,
} from "./search";
import { sentIds } from "./citations";
import { idLines, sample } from "../digest";

const HOUR = 3_600_000;
const DAY = 24 * HOUR;
const start = new Date(2025, 0, 6, 9, 0).getTime();

/**
 * A made-up chat of 13 conversations, a week apart, in placeholders like
 * buildDigest's `messages`: small talk, one about Lisbon flights, one about
 * a fight over the dishes, and the newest about a dentist.
 */
function chat() {
  const messages = [];
  const talk = (day, lines) => {
    lines.forEach(([a, x], k) =>
      messages.push({ t: start + day * 7 * DAY + k * 60_000, a, x }),
    );
  };
  for (let week = 0; week < 13; week++) {
    if (week === 4) {
      talk(week, [
        ["Person A", "Lisbon in July?? flights are 89€"],
        ["Person B", "yes!! book it"],
        ["Person A", "booked, you owe me 104€"],
        ["Person B", "sending it tonight"],
      ]);
    } else if (week === 8) {
      talk(week, [
        ["Person B", "you never do the dishes"],
        ["Person A", "that's not fair, I did them yesterday"],
        ["Person B", "whatever"],
        ["Person A", "sorry, I'll do them now"],
      ]);
    } else if (week === 12) {
      talk(week, [
        ["Person A", "dentist at 4, can you pick me up?"],
        ["Person B", "sure"],
      ]);
    } else {
      talk(week, [
        ["Person A", `good morning ${week}`],
        ["Person B", "morning! coffee later?"],
        ["Person A", "yes please"],
      ]);
    }
  }
  return messages;
}

describe("the index", () => {
  it("counts words without common ones, placeholders or blanked numbers", () => {
    expect(terms("Did Person A mention the Café in Lisboa? [phone]")).toEqual([
      "mentio",
      "cafe",
      "lisboa",
    ]);
  });

  it("finds the messages a word is in, best first", () => {
    const messages = chat();
    const index = buildIndex(messages);
    const hits = search(index, terms("Lisbon flights"));
    expect(messages[hits[0].i].x).toMatch(/Lisbon in July/);
    expect(hits).toHaveLength(1);
    expect(search(index, terms("pasta"))).toEqual([]);
  });
});

describe("namedDates", () => {
  it("reads days and months in the site's languages", () => {
    expect(namedDates("What happened on 12 March 2025?")).toEqual([
      { year: 2025, month: 2, day: 12 },
    ]);
    expect(namedDates("Was war im Juli?")).toEqual([
      { year: null, month: 6, day: null },
    ]);
    expect(namedDates("¿Qué pasó el 3 de febrero?")).toEqual([
      { year: null, month: 1, day: 3 },
    ]);
    expect(namedDates("et le 2025-03-01 ?")).toEqual([
      { year: 2025, month: 2, day: 1 },
    ]);
    expect(namedDates("Cosa è successo il 14.02.?")).toEqual([
      { year: null, month: 1, day: 14 },
    ]);
    expect(namedDates("O que aconteceu em 2024?")).toEqual([
      { year: 2024, month: null, day: null },
    ]);
  });

  it("leaves words that only look like months", () => {
    expect(namedDates("May I ask who tries harder?")).toEqual([]);
    expect(namedDates("Is she into me?")).toEqual([]);
  });
});

describe("classifyQuestion", () => {
  const index = buildIndex(chat());

  it.each([
    "Is Person B into me?",
    "Who puts more effort into this chat?",
    "How could we communicate better?",
    "Steht die andere Person auf mich?",
  ])("global: %s", (question) => {
    expect(classifyQuestion(question, index).scope).toBe("global");
  });

  it.each([
    ["When did we book Lisbon?", ["asks", "named"]],
    ["What did Person B say about the dishes?", ["asks", "named"]],
    ["Was war am 3. März?", ["date"]],
    ["Lisbon?", ["named"]],
    ["¿Cuándo fuimos al dentista?", ["asks"]],
  ])("specific: %s", (question, why) => {
    const plan = classifyQuestion(question, index);
    expect(plan.scope).toBe("specific");
    expect(plan.why).toEqual(expect.arrayContaining(why));
  });

  it("names the people a question is about", () => {
    expect(
      classifyQuestion("What did Person B say about the dishes?", index).people,
    ).toEqual(["Person B"]);
  });
});

describe("languages the search reads beyond the first six", () => {
  /** Made up: one booking per language, among small talk. */
  const messages = [
    ["Person A", "おはよう！今日も寒いね"],
    ["Person B", "京都の旅館、予約したよ"],
    ["Person A", "早安，今天好冷"],
    ["Person B", "花蓮的民宿訂好了"],
    ["Person A", "좋은 아침! 오늘 춥다"],
    ["Person B", "부산 숙소 예약했어"],
    ["Person A", "सुप्रभात, आज बहुत ठंड है"],
    ["Person B", "मैंने गोवा का होटल बुक कर दिया"],
    ["Person A", "בוקר טוב, קר היום"],
    ["Person B", "הזמנתי צימר בגליל"],
  ].map(([a, x], i) => ({ t: start + i * DAY, a, x }));
  const index = buildIndex(messages);

  it("cuts Chinese, Japanese and Korean into pairs of characters", () => {
    // Hiragana is mostly grammar; Korean's particles ride along in a pair.
    expect(terms("京都の旅館、予約したよ")).toEqual(["京都", "旅館", "予約"]);
    expect(terms("花蓮的民宿")).toEqual(["花蓮", "蓮的", "的民", "民宿"]);
    expect(terms("부산 숙소를")).toEqual(["부산", "숙소", "소를"]);
  });

  it("keeps Devanagari's vowel signs and drops Hebrew's vowel points", () => {
    expect(terms("गोवा का होटल")).toEqual(["गोवा", "होटल"]);
    expect(terms("צִימֶר בגליל")).toEqual(["צימר", "בגליל"]);
  });

  it.each([
    ["京都の旅館はいつ予約した？", "京都"],
    ["我們什麼時候訂花蓮的民宿？", "花蓮"],
    ["부산 숙소 언제 예약했어?", "부산"],
    ["गोवा का होटल कब बुक किया?", "गोवा"],
    ["מתי הזמנו צימר?", "צימר"],
  ])("asks when, and finds it: %s", (question, place) => {
    const plan = classifyQuestion(question, index);
    expect(plan.scope).toBe("specific");
    expect(plan.why).toContain("asks");
    expect(messages[search(index, plan.terms)[0].i].x).toContain(place);
  });

  it("reads their dates", () => {
    expect(namedDates("2025年3月12日に何があった？")).toEqual([
      { year: 2025, month: 2, day: 12 },
    ]);
    expect(namedDates("3월 12일에 뭐 했어?")).toEqual([
      { year: null, month: 2, day: 12 },
    ]);
    expect(namedDates("七夕是7月嗎？")).toEqual([
      { year: null, month: 6, day: null },
    ]);
    expect(namedDates("2024 में क्या हुआ?")).toEqual([
      { year: 2024, month: null, day: null },
    ]);
    expect(namedDates("מה קרה ב-2024?")).toEqual([
      { year: 2024, month: null, day: null },
    ]);
  });

  it("leaves a question about the whole chat global", () => {
    for (const question of [
      "もっと仲良くなるにはどうしたらいい？",
      "我們的關係怎麼樣？",
      "누가 더 노력해?",
      "हम में से कौन ज़्यादा कोशिश करता है?",
      "מי משקיע יותר?",
    ]) {
      expect(classifyQuestion(question, index).scope).toBe("global");
    }
  });
});

describe("pickExcerpts", () => {
  const messages = chat();
  const index = buildIndex(messages);

  it("grows a hit into its whole conversation, and always adds the newest", () => {
    const plan = classifyQuestion("When did we book Lisbon?", index);
    const { text, ids, conversations } = pickExcerpts(messages, plan, index, {
      maxChars: 10_000,
    });
    const lines = text.split("\n");
    // The Lisbon conversation, all four messages, oldest first…
    expect(lines.slice(0, 4).map((l) => l.replace(/^.*: /, ""))).toEqual([
      "Lisbon in July?? flights are 89€",
      "yes!! book it",
      "booked, you owe me 104€",
      "sending it tonight",
    ]);
    // …then a gap, then the newest conversation.
    expect(lines[4]).toBe("…");
    expect(lines.at(-1)).toMatch(/: sure$/);
    expect(conversations).toBe(2);
    // Every line carries the ID of the message it is.
    expect([...sentIds(text)]).toEqual(ids.map((i) => `m${i}`));
  });

  it("matches a named date, and weighs who a question names", () => {
    const week8 = new Date(start + 8 * 7 * DAY);
    const plan = classifyQuestion(
      `What happened on ${week8.getDate()}.${week8.getMonth() + 1}.?`,
      index,
    );
    const { text } = pickExcerpts(messages, plan, index, { maxChars: 10_000 });
    expect(text).toMatch(/you never do the dishes/);
  });

  it("stays inside the budget and never sends a line the sample has", () => {
    const plan = classifyQuestion("When did we book Lisbon?", index);
    const lisbon = messages.findIndex((m) => m.x.startsWith("Lisbon"));
    const tight = pickExcerpts(messages, plan, index, {
      maxChars: 200,
      sent: new Set([lisbon]),
    });
    expect(tight.text.length).toBeLessThanOrEqual(200);
    expect(tight.ids).not.toContain(lisbon);
  });

  it("counts the gaps between excerpts too, at every budget", () => {
    // The server turns away a request even one character over.
    const plan = classifyQuestion("When did we have coffee?", index);
    const sent = new Set(messages.map((_, i) => i).filter((i) => i % 2));
    for (let maxChars = 40; maxChars < 1_500; maxChars++) {
      const { text } = pickExcerpts(messages, plan, index, { maxChars, sent });
      expect(text.length).toBeLessThanOrEqual(maxChars);
    }
  });
});

describe("askChat", () => {
  const messages = chat();
  const lines = idLines(messages);
  // A small sample, as a long chat would get.
  const transcript = sample(lines, 400);
  const inSample = [...sentIds(transcript)].map((id) => Number(id.slice(1)));
  const prepared = prepareChat(messages, inSample);

  it("a global question keeps the sample and adds nothing", () => {
    const answer = askChat(prepared, "Who tries harder?", 2_000);
    expect(answer).toMatchObject({ scope: "global", excerpts: "", ids: [] });
    expect(answer.read.messages).toBe(inSample.length);
  });

  it("a specific one adds its conversations, and counts what is read in all", () => {
    const answer = askChat(
      prepared,
      "What did we say about the dishes?",
      2_000,
    );
    expect(answer.scope).toBe("specific");
    expect(answer.excerpts).toMatch(/you never do the dishes/);
    expect(answer.read.messages).toBe(inSample.length + answer.ids.length);
    expect(answer.read.conversations).toBeGreaterThanOrEqual(2);
  });

  it("no budget left, no excerpts", () => {
    expect(askChat(prepared, "When did we book Lisbon?", 0).excerpts).toBe("");
  });
});
