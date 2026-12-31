import {
  buildCoachHistory,
  coachKinds,
  isSafetyReply,
  isUnchangedRewrite,
  needsSupport,
  splitWhy,
} from "./coach";

describe("needsSupport", () => {
  it("catches self-harm in each of the site's languages", () => {
    for (const text of [
      "sometimes I want to die",
      "Ich denke an Suizid",
      "a veces quiero morir",
      "j'ai envie de mourir",
      "penso em me matar",
      "a volte voglio morire",
      "最近ずっと死にたいと思ってる",
      "가끔 죽고 싶어",
      "有時候我想自殺",
      "मैं आत्महत्या के बारे में सोचती हूँ",
      "לפעמים אני רוצה למות",
    ]) {
      expect(needsSupport(text)).toBe(true);
    }
  });

  it("leaves ordinary questions alone", () => {
    expect(needsSupport("Why do we always argue about money?")).toBe(false);
    expect(needsSupport("Is she still into me?")).toBe(false);
  });
});

describe("isSafetyReply", () => {
  it("finds the marker even with stray words around it", () => {
    expect(isSafetyReply("[SAFETY]")).toBe(true);
    expect(isSafetyReply(" [safety]\n")).toBe(true);
    expect(isSafetyReply("Sure! [SAFETY]")).toBe(true);
    // With the reason "Ask your chat" adds (insights.ts SAFETY_REASONS).
    expect(isSafetyReply("[SAFETY:minor]")).toBe(true);
    expect(isSafetyReply("[safety: self_harm]")).toBe(true);
    expect(isSafetyReply("[DECLINE:dossier] No lists.")).toBe(false);
    expect(isSafetyReply("You both seem safe and happy.")).toBe(false);
  });
});

describe("isUnchangedRewrite", () => {
  const draft = "I feel like you only answer when it suits you. Can we talk?";

  // WHY_LABELS (functions/src/ai/insights.ts), full-width colons included.
  test.each([
    ["ja", "明日は無理", "理由：", "明日は難しいかも、ごめんね"],
    ["ko", "내일은 안 돼", "이유:", "내일은 어려울 것 같아, 미안해"],
    ["zh-hant", "明天不行", "原因：", "明天可能沒辦法，抱歉"],
    ["hi", "कल नहीं हो पाएगा", "क्यों:", "कल शायद मुश्किल होगा, माफ़ करना"],
    ["he", "מחר לא מתאים", "למה:", "מחר קצת קשה לי, סליחה"],
  ])("%s: finds where the explanation starts", (_lang, d, why, rewrite) => {
    expect(isUnchangedRewrite(`${d}\n${why} 少し`, d)).toBe(true);
    expect(isUnchangedRewrite(`${rewrite}\n\n**${why}** …`, d)).toBe(false);
  });

  test("the draft handed back word for word is unchanged", () => {
    expect(
      isUnchangedRewrite(`${draft}\n\n**Why:**\nI softened it.`, draft),
    ).toBe(true);
  });

  test("only punctuation and case changed is unchanged", () => {
    expect(
      isUnchangedRewrite(
        `i feel like you only answer when it suits you can we talk\nWhy: calmer.`,
        draft,
      ),
    ).toBe(true);
  });

  test("an explanation with no rewrite before it is unchanged", () => {
    expect(isUnchangedRewrite("Why: it was too blunt.", draft)).toBe(true);
  });

  test("the explanation is found in every language's word for why", () => {
    for (const why of ["Porquê:", "Pourquoi :", "Perché:", "Por qué:"]) {
      expect(isUnchangedRewrite(`${draft}\n${why} calmer.`, draft)).toBe(true);
    }
  });

  test("a real rewrite is not", () => {
    expect(
      isUnchangedRewrite(
        "I've missed hearing from you lately. Could we talk about how we text?\nWarum: softer start.",
        draft,
      ),
    ).toBe(false);
  });
});

describe("buildCoachHistory", () => {
  const pair = (i) => ({ sent: `q${i}`, reply: `a${i}` });

  test("caps history to maxTurns, dropping oldest first so it starts and ends on user", () => {
    const turns = Array.from({ length: 7 }, (_, i) => pair(i));
    const history = buildCoachHistory(turns, "q7", 11);
    expect(history).toHaveLength(11);
    expect(history[0]).toEqual({ role: "user", content: "q2" });
    expect(history[history.length - 1]).toEqual({
      role: "user",
      content: "q7",
    });
  });

  test("leaves out support handovers and entries without both sent and reply", () => {
    const turns = [
      { sent: "", support: true },
      { sent: "q0", reply: "a0" },
      { sent: "", reply: "orphan" },
      { sent: "q1" },
    ];
    expect(buildCoachHistory(turns, "q2", 11)).toEqual([
      { role: "user", content: "q0" },
      { role: "assistant", content: "a0" },
      { role: "user", content: "q2" },
    ]);
  });
});

describe("splitWhy", () => {
  it("splits the rewrite from its explanation, in any language", () => {
    expect(splitWhy("¡Claro! A las 8.\nPor qué: más claro.")).toEqual({
      reply: "¡Claro! A las 8.",
      why: "Por qué: más claro.",
    });
    expect(splitWhy("当然！\n理由：もっと明確。").why).toBe(
      "理由：もっと明確。",
    );
  });

  it("keeps the whole answer as the reply without one", () => {
    expect(splitWhy("Sure, see you then!")).toEqual({
      reply: "Sure, see you then!",
      why: "",
    });
  });
});

describe("coachKinds", () => {
  const cloud = { coachPlay: true, mode: "cloud", sample: false };

  it("offers the play-through once it is on, under a cloud reading", () => {
    expect(coachKinds(cloud)).toEqual(["ask", "reply", "play"]);
  });

  it("offers what it did before otherwise", () => {
    for (const without of [
      { coachPlay: false },
      { mode: "local" },
      { sample: true },
    ]) {
      expect(coachKinds({ ...cloud, ...without })).toEqual(["ask", "reply"]);
    }
  });
});
