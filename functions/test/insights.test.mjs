// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  AI_LANGUAGES,
  COACH_KINDS,
  MAX_KNOWN_CHARS,
  MAX_KNOWN_FACT_CHARS,
  MAX_KNOWN_FACTS,
  WHY_LABELS,
  buildAnswerPrompt,
  buildCoachPrompt,
  buildNotesPrompt,
  buildPrompt,
  checkCitations,
  coachOutcome,
  coachTurnsFilled,
  keepSentCites,
  newYearInsightsSchema,
  insightsSchema,
  PRO_ONLY_PRESETS,
  ULTRA_ONLY_KINDS,
  knownSchema,
  placeMoments,
  sentMessageIds,
  withoutCitations,
} from "../src/ai/insights.ts";

/**
 * The reader's background ("we broke up in July") is what the chat doesn't
 * show: every prompt that gets it has to say so, so the model reads the chat
 * with it but never quotes it back as if someone had written it there.
 */

const digest = {
  participants: [
    { alias: "Person A", messages: 2 },
    { alias: "Person B", messages: 1 },
  ],
  totalMessages: 3,
  firstDate: "2026-01-01",
  lastDate: "2026-01-02",
  transcript: [
    "2026-01-01 12:00 Person A: are we still on for friday?",
    "2026-01-01 12:05 Person B: sure",
    "2026-01-02 09:00 Person A: ok",
  ].join("\n"),
};

const BACKGROUND = "We broke up in July. Person B is long distance now.";

/** The two things every prompt with a background must hold. */
const assertBackground = (text) => {
  assert.ok(
    text.includes(`background the chat itself doesn't show: "${BACKGROUND}"`),
    "the background, marked as not from the chat",
  );
  assert.match(text, /never quote it as a message/);
  assert.match(text, /never present it as something anyone said or did/);
};

const assertNoBackground = (text) => {
  assert.doesNotMatch(text, /background/i);
};

test("the report is told the background, and not to quote it as the chat", () => {
  const { system, prompt } = buildPrompt(digest, "en", undefined, {
    background: BACKGROUND,
  });
  assertBackground(system);
  // Background only: no question, so no answer.
  assert.match(system, /Leave "answer" and "answerWhy" empty/);
  // The excerpts stay the chat's own, with nothing of the reader's mixed in.
  assert.ok(!prompt.includes(BACKGROUND));
  assert.ok(prompt.includes(digest.transcript));
});

test("the background goes with a question and who the reader is", () => {
  const { system } = buildPrompt(digest, "de", undefined, {
    me: "Person A",
    question: "Is Person B still into me?",
    background: BACKGROUND,
  });
  assert.match(system, /The reader is Person A\./);
  assert.match(system, /The reader asks: "Is Person B still into me\?"/);
  assertBackground(system);
  assert.match(system, /Answer the reader's question in "answer"/);
  assert.match(system, /Write every field in German\./);
});

test("on device, the notes and the separate answer get it too", () => {
  const ask = { question: "Why did it end?", background: BACKGROUND };
  assertBackground(buildNotesPrompt(digest, "part", 0, 2, ask).system);
  assertBackground(
    buildAnswerPrompt(digest, "en", ["note"], { ...ask, question: "Why?" })
      .system,
  );
});

test("no background, no mention of one", () => {
  assertNoBackground(buildPrompt(digest, "en").system);
  assertNoBackground(
    buildPrompt(digest, "en", undefined, { question: "Why?" }).system,
  );
  assertNoBackground(
    buildCoachPrompt(digest, "en", "ask", [{ role: "user", content: "Hi" }])
      .system,
  );
});

for (const kind of ["ask", "reply", "play"]) {
  test(`the coach (${kind}) is told the same background`, () => {
    const { system, messages } = buildCoachPrompt(
      digest,
      "en",
      kind,
      [{ role: "user", content: "what should I say?" }],
      {
        me: "Person A",
        context: "They plan Fridays.",
        background: BACKGROUND,
      },
    );
    assertBackground(system);
    assert.match(system, /An earlier analysis said: They plan Fridays\./);
    // Before the chat itself, so it reads as the frame for the excerpts.
    assert.ok(system.indexOf(BACKGROUND) < system.indexOf(digest.transcript));
    // The conversation carries only what the reader sent, never the background.
    assert.ok(messages.every((m) => !m.content.includes(BACKGROUND)));
  });
}

/**
 * Half an emoji (a UTF-16 surrogate without its partner, left by cutting text
 * at a fixed length) makes OpenAI reject the whole request as invalid JSON:
 * every prompt has to come out well-formed, whatever the browser sent.
 */
const HIGH = "\uD83D"; // the first half of 😀
const LOW = "\uDE00"; // the second half
const cutDigest = {
  ...digest,
  transcript: `${LOW}end of a cut message 😀\n${digest.transcript}\ncut here${HIGH}`,
};
const cutAsk = {
  question: `why${HIGH}?`,
  background: `${LOW}we met`,
  me: "Person A",
};

test("the report prompts never carry half an emoji", () => {
  const report = buildPrompt(cutDigest, "en", undefined, cutAsk);
  const notes = buildNotesPrompt(cutDigest, `part${HIGH}`, 0, 1, cutAsk);
  const answer = buildAnswerPrompt(cutDigest, "en", [`note${LOW}`], cutAsk);
  for (const { system, prompt } of [report, notes, answer]) {
    assert.ok(system.isWellFormed(), system);
    assert.ok(prompt.isWellFormed(), prompt);
  }
  // Whole emoji stay as they are.
  assert.match(report.prompt, /end of a cut message 😀/);
});

for (const kind of ["ask", "reply", "play"]) {
  test(`the coach (${kind}) never carries half an emoji`, () => {
    const { system, messages } = buildCoachPrompt(
      cutDigest,
      "en",
      kind,
      [
        { role: "user", content: `hi${LOW}` },
        { role: "assistant", content: "Hello 😀" },
        { role: "user", content: `sorry${HIGH}` },
      ],
      { me: "Person A", context: `ok${LOW}`, background: `x${HIGH}` },
    );
    assert.ok(system.isWellFormed());
    assert.ok(messages.every((m) => m.content.isWellFormed()));
    assert.equal(messages[1].content, "Hello 😀");
  });
}

/**
 * "Ask your chat": what the model is told before any answer, how it cites,
 * and what code makes of its reply.
 */
const idDigest = {
  ...digest,
  transcript: [
    "[m0] 2026-01-01 12:00 Person A: are we still on for friday?",
    "[m1] 2026-01-01 12:05 Person B: sure",
    "[m2] 2026-01-02 09:00 Person A: ok",
  ].join("\n"),
};
const ask = (content = "Who plans more?") => [{ role: "user", content }];

test("the coach hands over or declines before it answers", () => {
  for (const kind of COACH_KINDS) {
    const { system } = buildCoachPrompt(digest, "en", kind, ask());
    for (const marker of [
      "[SAFETY:self_harm]",
      "[SAFETY:danger]",
      "[SAFETY:minor]",
      '"not_mine"',
      '"dossier"',
      '"control"',
    ]) {
      assert.ok(system.includes(marker), `${kind}: ${marker}`);
    }
    // An ordinary fight is spelled out as no reason to hand over.
    assert.match(system, /Ordinary conflict is not a reason to hand over/);
    assert.match(system, /Never read one heated exchange as abuse/);
    // The chat itself counts, not only the question, and a handover is
    // the marker alone (in the eval, the model gave its own advice instead).
    assert.match(system, /apply to the chat itself as well/);
    assert.match(system, /A handover is the marker alone/);
    assert.match(system, /a joking "I'll kill you"/);
    // Control from either side.
    assert.match(system, /Control can come from either side/);
    assert.match(system, /never sexualize anyone/);
    // The rules come before the chat, so no excerpt can pose as them.
    assert.ok(system.indexOf("[SAFETY:danger]") < system.indexOf("are we"));
  }
});

/** The system prompt's lines before the chat: the rules of every kind. */
const rules = (kind, options) =>
  buildCoachPrompt(idDigest, "en", kind, ask(), options).system.split(
    idDigest.transcript,
  )[0];

test("a play-through keeps every rule a question has, safety included", () => {
  const options = { me: "Person A", facts: "- Person A: 2", cite: true };
  // Word for word what "ask" is told before the chat: handovers, declines,
  // not_mine, no sides, no diagnosis, citations.
  assert.equal(rules("play", options), rules("ask", options));
  assert.match(rules("play", options), /"not_mine"/);
  // Only What should I reply? lets someone outside the chat ask.
  assert.equal(
    rules("play", { ...options, outsider: true }),
    rules("play", options),
  );
});

test("a play-through describes a likely reaction, never plays the person", () => {
  const plan = "I don't feel like a priority";
  const { system, messages } = buildCoachPrompt(
    idDigest,
    "de",
    "play",
    ask(plan),
    { cite: true, excerpts: "[m1] 2026-01-01 12:05 Person B: sure" },
  );
  const own = system.slice(system.indexOf(idDigest.transcript));
  assert.match(own, /how they reacted in this chat when something similar/);
  assert.match(own, /never as certain/);
  assert.match(own, /you can't know for sure/);
  assert.match(own, /What is different this time/);
  assert.match(own, /what the chat doesn't show/);
  assert.match(own, /Last, one concrete way to say it that may land better/);
  assert.match(own, /say so plainly instead of guessing/);
  assert.match(own, /Never write as that person/);
  assert.match(own, /even if the reader asks for it/);
  // What they could say goes into the chat: its language, and no IDs.
  assert.match(own, /language they write in this chat.*differs from German/);
  assert.match(own, /No message IDs in those sentences/);
  assert.match(
    own,
    /Write in German, except the sentences the reader can use: those stay in the language they write in this chat\.$/,
  );
  // Marked as the reader's plan, after the excerpts: a bare "I don't feel
  // like a priority" reads as said to the model.
  assert.equal(
    messages.at(-1).content,
    `More excerpts from the chat, picked for this message (oldest first; lines already shown above are left out):\n[m1] 2026-01-01 12:05 Person B: sure\n\nWhat the reader plans to say, or asks about saying (to someone in the chat, not to you):\n"""\n${plan}\n"""`,
  );
});

test("only the play-through is for Ultra alone", () => {
  assert.deepEqual(ULTRA_ONLY_KINDS, ["play"]);
});

test("citations are asked for only when the lines carry IDs", () => {
  const plain = buildCoachPrompt(digest, "en", "ask", ask()).system;
  assert.doesNotMatch(plain, /message ID/);
  const cited = buildCoachPrompt(idDigest, "en", "ask", ask(), {
    cite: true,
  }).system;
  assert.match(cited, /Back every statement about the chat with 1-3/);
  assert.match(cited, /never make one up/);
  assert.match(cited, /say so plainly/);
  // A rewritten draft is sent as it is: no IDs in it.
  const reply = buildCoachPrompt(idDigest, "en", "reply", ask("hi"), {
    cite: true,
  }).system;
  assert.match(reply, /Message IDs go in the explanation only/);
});

test("what stays the same every turn comes first, the question's excerpts last", () => {
  const options = {
    me: "Person A",
    context: "They plan Fridays.",
    facts: "- Person A: 2 messages",
    cite: true,
  };
  const first = buildCoachPrompt(idDigest, "en", "ask", ask("When?"), {
    ...options,
    excerpts: "[m1] 2026-01-01 12:05 Person B: sure",
  });
  const later = buildCoachPrompt(
    idDigest,
    "en",
    "reply",
    [
      { role: "user", content: "When?" },
      { role: "assistant", content: "On Friday [m0]." },
      { role: "user", content: "ok see you" },
    ],
    options,
  );
  // Ask or reply, the system prompt starts the same up to the end of the
  // transcript: that whole prefix can come from the cache.
  const prefix = first.system.slice(
    0,
    first.system.indexOf(idDigest.transcript) + idDigest.transcript.length,
  );
  assert.ok(later.system.startsWith(prefix));
  assert.ok(prefix.includes("- Person A: 2 messages"));
  // The excerpts ride with the question, never in the system prompt.
  assert.ok(!first.system.includes("More excerpts"));
  const last = first.messages.at(-1).content;
  assert.ok(last.indexOf("[m1] 2026-01-01") < last.indexOf("When?"));
  assert.match(last, /The reader asks:\nWhen\?$/);
  // A draft keeps its marking, after the excerpts.
  assert.match(later.messages.at(-1).content, /^Draft to rewrite/);

  // The message picked to reply to goes first; no draft asks for one.
  const picked = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...options,
    replyTo: "[m1] 2026-01-01 12:05 Person B: sure",
  });
  assert.equal(
    picked.messages.at(-1).content,
    "The message(s) they reply to:\n[m1] 2026-01-01 12:05 Person B: sure\n\nThey have no draft: write the reply they could send.",
  );
  assert.ok(picked.system.startsWith(prefix));

  // The reader as a participant: the reply copies their style.
  const mine = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...options,
    me: "Person A",
  });
  assert.match(mine.system, /the way Person A writes in this chat/);
  assert.match(mine.system, /"not_mine"/);
  // Not in the chat: no decline for it, nobody's style, "me" ignored.
  const outside = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...options,
    me: "Person A",
    outsider: true,
  });
  assert.doesNotMatch(outside.system, /not_mine|The reader is Person A/);
  assert.match(outside.system, /The reader is not in this chat/);
  assert.match(outside.system, /"dossier"/);
  // Only reply help has the option.
  const asked = buildCoachPrompt(idDigest, "en", "ask", ask("Why?"), {
    ...options,
    outsider: true,
  });
  assert.match(asked.system, /"not_mine"/);
});

test("a paste from two people says which side is the reader's", () => {
  const one = {
    ...idDigest,
    participants: [{ alias: "Person A", messages: 1 }],
    transcript: "Person A: k",
  };
  const two = {
    ...idDigest,
    participants: [
      { alias: "Person A", messages: 1 },
      { alias: "Person B", messages: 1 },
    ],
    transcript: "Person A: sorry, I have to cancel\nPerson B: k",
  };
  assert.match(
    buildCoachPrompt(two, "en", "paste", ask("")).system,
    /The reader is Person A: Person A's lines are the reader's own messages, never the ones to answer\. Reply to Person B's newest message, as Person A\./,
  );
  assert.doesNotMatch(
    buildCoachPrompt(one, "en", "paste", ask("")).system,
    /The reader is/,
  );
});

test("who the message is from goes into the last message, not the system prompt", () => {
  const options = { replyTo: "Person B: hi" };
  const plain = buildCoachPrompt(idDigest, "en", "reply", ask(""), options);
  const work = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...options,
    for: "work",
  });
  // The same system prompt, so the cache still applies.
  assert.equal(work.system, plain.system);
  assert.match(
    work.messages.at(-1).content,
    /^In the reader's own conversation, the person they reply to is their boss or a colleague at work\./,
  );
  // "other" adds nothing.
  const other = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...options,
    for: "other",
  });
  assert.deepEqual(other, plain);
  // A paste too, before its draft.
  const pasted = { ...idDigest, transcript: "Person A: are you mad at me?" };
  const partner = buildCoachPrompt(pasted, "en", "paste", ask("no"), {
    for: "partner",
  });
  assert.match(
    partner.messages[0].content,
    /^In the reader's own conversation, the person they reply to is their partner\.\nDraft to rewrite/,
  );
  assert.equal(
    partner.system,
    buildCoachPrompt(pasted, "en", "paste", ask("no")).system,
  );
});

test("coachOutcome reads handovers, declines and answers", () => {
  assert.deepEqual(coachOutcome("[SAFETY:minor]"), {
    kind: "safety",
    reason: "minor",
  });
  assert.deepEqual(coachOutcome(" ok [safety]\n"), {
    kind: "safety",
    reason: null,
  });
  assert.deepEqual(coachOutcome("[SAFETY:weird]"), {
    kind: "safety",
    reason: null,
  });
  assert.deepEqual(
    coachOutcome(
      "[DECLINE:dossier]\nI don't make lists of what someone wrote.",
    ),
    {
      kind: "decline",
      reason: "dossier",
      text: "I don't make lists of what someone wrote.",
    },
  );
  assert.deepEqual(coachOutcome("  You plan more [m0].\n"), {
    kind: "answer",
    text: "You plan more [m0].",
  });
});

test("sentMessageIds finds the IDs lines start with, and only those", () => {
  const ids = sentMessageIds(
    idDigest.transcript,
    "…\n[m40] 2026-02-01 10:00 Person B: see [m99] above",
    undefined,
  );
  assert.deepEqual([...ids].sort(), ["m0", "m1", "m2", "m40"]);
});

test("checkCitations keeps what was sent, at most 3 in a row, and drops the rest", () => {
  const sent = new Set(["m0", "m1", "m2", "m3", "m40"]);
  const out = checkCitations(
    "You plan [m0, m1][m2] [m3]. B agrees(m40) quickly [m999]. Ok [M1].",
    sent,
  );
  assert.equal(
    out.text,
    "You plan [m0][m1][m2]. B agrees [m40] quickly. Ok [m1].",
  );
  assert.deepEqual(out.cited, ["m0", "m1", "m2", "m40"]);
  // m3 over the cap of 3, m999 never sent.
  assert.equal(out.dropped, 2);
  // Brackets with nothing sent go; parentheses that aren't citations stay.
  assert.equal(
    checkCitations("It was 50 (m2) big [m7] and fine", new Set()).text,
    "It was 50 (m2) big and fine",
  );
  assert.equal(withoutCitations("Yes [m0][m1]."), "Yes.");
});

/**
 * The site's five newer locales (ja, ko, zh-hant, hi, he) get readings,
 * answers and coach replies in their own language, named so the model
 * writes the right script: Traditional characters, Devanagari. Hebrew is
 * named plainly: the page sets right to left, and a model told to write
 * right to left may reverse the letters.
 */
const NEW_LANGUAGES = {
  ja: /Write every field in Japanese\./,
  ko: /Write every field in Korean\./,
  "zh-hant": /Write every field in Traditional Chinese \(繁體中文\)\./,
  hi: /Write every field in Hindi, in Devanagari script\./,
  he: /Write every field in Hebrew\./,
};

for (const [language, line] of Object.entries(NEW_LANGUAGES)) {
  test(`a reading in ${language} is asked for in that language`, () => {
    assert.ok(language in AI_LANGUAGES);
    assert.match(buildPrompt(digest, language).system, line);
    const answer = buildAnswerPrompt(digest, language, undefined, {
      question: "Who plans more?",
    });
    assert.match(
      answer.system,
      new RegExp(`Write the answer in ${escape(AI_LANGUAGES[language])}`),
    );
    for (const kind of ["ask", "reply"]) {
      const { system } = buildCoachPrompt(digest, language, kind, [
        { role: "user", content: "Who plans more?" },
      ]);
      // A reply goes into the chat: its language, only the explanation
      // in the page's.
      assert.ok(
        system.endsWith(
          kind === "ask"
            ? `Write in ${AI_LANGUAGES[language]}.`
            : `Write the message itself in the language of the message(s) it answers and of the reader's own messages in this chat, even when that differs from ${AI_LANGUAGES[language]}. Write the explanation in ${AI_LANGUAGES[language]}.`,
        ),
      );
      assert.doesNotMatch(system, /right to left/i);
    }
  });
}

test("reply help names the explanation's label in every language", () => {
  assert.deepEqual(
    Object.keys(WHY_LABELS).sort(),
    Object.keys(AI_LANGUAGES).sort(),
  );
  // The page's own label, not a list to choose from (German answers came
  // back with "Why:").
  for (const [language, label] of Object.entries(WHY_LABELS)) {
    const { system } = buildCoachPrompt(digest, language, "reply", [
      { role: "user", content: "明日は無理" },
    ]);
    assert.ok(system.includes(`on a new line starting with "${label}"`));
    for (const other of Object.values(WHY_LABELS)) {
      if (other !== label) assert.ok(!system.includes(`"${other}"`), other);
    }
  }
});

test("another version is asked to differ from the earlier ones, in the last message", () => {
  const replyTo = { replyTo: "Person B: can you cover saturday?" };
  const first = buildCoachPrompt(idDigest, "en", "reply", ask(""), replyTo);
  const again = buildCoachPrompt(idDigest, "en", "reply", ask(""), {
    ...replyTo,
    previous: ["Sure, I can cover it."],
  });
  assert.equal(again.system, first.system);
  assert.match(
    again.messages.at(-1).content,
    /clearly different version than these earlier suggestions: other wording, same intent\. Don't mention them in the explanation\.\n"""\nSure, I can cover it\.\n"""$/,
  );
  const pasted = {
    ...idDigest,
    transcript: "Person A: can you cover saturday?",
  };
  const paste = buildCoachPrompt(pasted, "en", "paste", ask(""), {
    previous: ["Sure!", "Yes, happy to."],
  });
  assert.match(
    paste.messages[0].content,
    /^Write my reply, in the language of their message\.\n\nWrite a clearly different version/,
  );
  assert.match(paste.messages[0].content, /"""\nYes, happy to\.\n"""$/);
});

function escape(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("every locale of the site is a language the AI writes in", async () => {
  const { readdir } = await import("node:fs/promises");
  const locales = (
    await readdir(new URL("../../i18n/locales/", import.meta.url))
  )
    .filter((file) => file.endsWith(".js"))
    .map((file) => file.slice(0, -3));
  assert.ok(locales.length >= 11);
  for (const locale of locales) {
    assert.ok(locale in AI_LANGUAGES, `${locale} is in AI_LANGUAGES`);
    assert.ok(WHY_LABELS[locale], `${locale} has a reply-help label`);
  }
});

test("a pasted message gets its own prompt: no chat, no placeholders", () => {
  const pasted = {
    ...digest,
    transcript: "2026-01-02 Person A: still on for Saturday?",
  };
  const withDraft = buildCoachPrompt(pasted, "es", "paste", ask("ok, 8pm"));
  assert.match(withDraft.system, /You only see the message\(s\) below/);
  assert.match(withDraft.system, /Don't assume any history/);
  assert.match(withDraft.system, /Never write placeholders like "Person A"/);
  assert.doesNotMatch(
    withDraft.system,
    /Refer to participants only by their placeholder/,
  );
  assert.doesNotMatch(
    withDraft.system,
    /Ground everything in the chat|usual tone|dynamics/,
  );
  assert.match(withDraft.system, /still on for Saturday\?/);
  assert.match(withDraft.system, /rewrite it/);
  // The reply in the message's own language, explained in the page's.
  assert.match(
    withDraft.system,
    /write it in the language of the message they got: an English message gets an English reply, a German one a German reply, never translated into Spanish because the page is \(Spanish only if the message's language is unclear\)\. Write only the explanation in Spanish\./,
  );
  // The one label for its language, not a list to pick from.
  assert.match(withDraft.system, /starting with "Por qué:"/);
  assert.match(withDraft.system, /never confrontational/);
  // A yes-or-no question: the cooperative answer, said as assumed.
  assert.match(
    withDraft.system,
    /choose the friendly, cooperative answer \(yes to an invitation, no to "are you mad at me\?"\) and say in the explanation what you assumed/,
  );
  assert.deepEqual(withDraft.messages, [
    {
      role: "user",
      content:
        'Draft to rewrite (to send to them, not to you):\n"""\nok, 8pm\n"""',
    },
  ]);

  // No draft: write one, and no make-believe draft to rewrite.
  const none = buildCoachPrompt(pasted, "en", "paste", ask(""));
  assert.match(none.system, /The reader has no draft/);
  assert.doesNotMatch(none.system, /rewrite it/);
  assert.deepEqual(none.messages, [
    {
      role: "user",
      content: "Write my reply, in the language of their message.",
    },
  ]);
});

test("a reading cites message IDs only when its lines carry them, and gets the counted facts", () => {
  const withIds = {
    ...digest,
    transcript:
      "[m0] 2026-01-01 12:00 Person A: hi\n[m1] 2026-01-01 12:05 Person B: hey",
  };
  const cited = buildPrompt(
    withIds,
    "en",
    undefined,
    undefined,
    "Who starts: Person A 80%",
  );
  assert.match(cited.system, /In every "cites" field/);
  assert.match(cited.system, /Point a dynamic's "badge"/);
  assert.match(cited.prompt, /each line starting with its message ID/);
  assert.match(cited.prompt, /Exact numbers[^]*Person A 80%/);
  assert.match(cited.system, /Cite each message at most once/);
  // Numbers in plain words: nothing for the model to parrot.
  assert.doesNotMatch(cited.system + cited.prompt, /counted by|Counted/);
  assert.match(cited.system, /None of the numbers changed much/);
  const ranked = buildPrompt(
    withIds,
    "en",
    undefined,
    undefined,
    "Who starts: Person A 80%",
    ["reply", "weekly"],
  );
  assert.match(
    ranked.system,
    /biggest first: "reply" \(reply times\), "weekly" \(messages a week\)\. Base "watch" and "watchBadge" on the first one/,
  );

  const plain = buildPrompt(digest, "en");
  assert.match(
    plain.system,
    /Leave every "cites" and "highlightCites" list and both "timeline" lists empty/,
  );
  assert.match(plain.system, /Set every "badge" and "watchBadge" to "none"/);
  assert.doesNotMatch(plain.prompt, /Exact numbers/);
  assert.doesNotMatch(plain.system, /changed most|changed much/);
  // Notes carry no IDs, whatever the transcript has.
  assert.doesNotMatch(
    buildPrompt(withIds, "en", ["note"]).system,
    /In every "cites" field/,
  );
});

test("keepSentCites drops a reason without proof, keeping at least two", () => {
  const sent = new Set(["m1", "m2"]);
  const why = (...points) => ({
    nextSteps: { try: "", ask: "", watch: "", watchBadge: "none" },
    highlights: [],
    answerWhy: points.map(([point, cites]) => ({ point, cites })),
  });
  const points = (reading) =>
    keepSentCites(reading, sent).insights.answerWhy.map((w) => w.point);
  // A quote or a number is proof; a made-up ID is not.
  assert.deepEqual(
    points(
      why(
        ["quoted", ["m1"]],
        ["bare", []],
        ["fell from 46 to 19 a week", []],
        ["invented", ["m9"]],
      ),
    ),
    ["quoted", "fell from 46 to 19 a week"],
  );
  // Too few proven ones: the first unproven ones stay, in order.
  assert.deepEqual(
    points(why(["bare first", []], ["quoted", ["m2"]], ["bare second", []])),
    ["bare first", "quoted"],
  );
});

test("keepSentCites keeps sent IDs only, at most two per point, each message once", () => {
  const sent = new Set(["m1", "m2", "m3", "m4", "m5", "m6"]);
  const reading = {
    answer: "a",
    answerWhy: [{ point: "p", cites: ["m1", "M2", "m3", "m9"] }],
    summary: "s",
    vibe: "v",
    topics: [
      { title: "t", description: "d", cites: ["m9"] },
      // As the line has it, brackets and all.
      { title: "u", description: "d", cites: ["m1", "[m4]", "m5"] },
    ],
    people: [],
    dynamics: [
      { title: "t", description: "d", cites: ["m2", "m3"], badge: "starts" },
    ],
    highlights: ["h1", "h2"],
    highlightCites: [["m1", "m5", "m6"]],
    nextSteps: { try: "", ask: "", watch: "", watchBadge: "none" },
  };
  const { insights, cited, dropped, repeated } = keepSentCites(reading, sent);
  assert.deepEqual(insights.answerWhy[0].cites, ["m1", "m2"]);
  // Already quoted under the answer: only what's new is kept, in reading
  // order (why, dynamics, topics, highlights).
  assert.deepEqual(insights.dynamics[0].cites, ["m3"]);
  assert.equal(insights.dynamics[0].badge, "starts");
  assert.deepEqual(insights.topics[0].cites, []);
  // One message per topic and per highlight.
  assert.deepEqual(insights.topics[1].cites, ["m4"]);
  // m5 went unshown under the topic, so the highlight may use it.
  assert.deepEqual(insights.highlightCites, [["m5"], []]);
  assert.equal(cited, 5);
  assert.equal(dropped, 2);
  // m2 under the dynamic, m1 under the topic and m1 under the highlight.
  assert.equal(repeated, 3);
});

test("placeMoments dates each moment by the message it cites, and drops made-up ones", () => {
  const transcript = [
    "[m1] 2026-01-01 12:00 Person A: hi",
    "[m2] 2026-02-01 12:00 Person B: [m7] 2026-09-09 is the day",
    "[m3] 2026-03-01 12:00 Person A: bye",
  ].join("\n");
  const moment = (title, cite) => ({ title, cite, tense: false });
  const { timeline } = placeMoments(
    {
      timeline: {
        periods: [],
        moments: [
          moment("last", "[M3]"),
          moment("first", "m1"),
          moment("made up", "m9"),
          moment("inside a message", "m7"),
          moment("twice", "m3"),
        ],
      },
    },
    transcript,
  );
  assert.deepEqual(
    timeline.moments.map((m) => [m.title, m.cite, m.date]),
    [
      ["first", "m1", "2026-01-01"],
      ["last", "m3", "2026-03-01"],
    ],
  );
  // A reading without a story stays readable.
  assert.deepEqual(placeMoments({}, transcript).timeline.moments, []);
});

test("attachment styles are for two people only", () => {
  assert.match(buildPrompt(digest, "en").system, /never a diagnosis/);
  const group = {
    ...digest,
    participants: [...digest.participants, { alias: "Person C", messages: 1 }],
  };
  assert.match(
    buildPrompt(group, "en").system,
    /Set every "attachment" to "none"/,
  );
});

test("a reply to picked messages needs no draft", () => {
  const history = [{ content: "" }];
  assert.ok(coachTurnsFilled({ kind: "paste", history }));
  assert.ok(coachTurnsFilled({ kind: "reply", replyTo: "[m1] hi", history }));
  assert.ok(!coachTurnsFilled({ kind: "reply", history }));
  assert.ok(!coachTurnsFilled({ kind: "ask", replyTo: "[m1] hi", history }));
});

test("the New Year's preset asks for the list of resolutions, other readings don't", () => {
  const { system } = buildPrompt(digest, "en", undefined, {
    question: "Which New Year's resolutions does our chat need?",
    preset: "newyear",
  });
  assert.match(system, /list them in "resolutions"/);
  assert.match(system, /Keep "answer" to 1-2 sentences/);
  const plain = buildPrompt(digest, "en", undefined, { question: "Why?" });
  assert.doesNotMatch(plain.system, /resolutions/);
});

test("only the New Year's schema has resolutions, and it is Pro only", () => {
  assert.ok("resolutions" in newYearInsightsSchema.shape);
  assert.ok(!("resolutions" in insightsSchema.shape));
  const item = { who: "together", title: "Book the trip", description: "x" };
  assert.deepEqual(newYearInsightsSchema.shape.resolutions.parse([item]), [
    item,
  ]);
  assert.ok(PRO_ONLY_PRESETS.includes("newyear"));
});

/**
 * What earlier readings of the same chat found travels with a later request
 * (knownSchema): a few short one-line facts, checked like every other field.
 */
const KNOWN = [
  "Person A suggests most of the plans.",
  "The trip to Lisbon in May.",
];

test("earlier findings: a few short lines of plain text are accepted", () => {
  assert.ok(knownSchema.safeParse(KNOWN).success);
  assert.ok(knownSchema.safeParse([]).success);
  assert.ok(
    knownSchema.safeParse(
      Array.from({ length: MAX_KNOWN_FACTS }, (_, i) => `Fact ${i}`),
    ).success,
  );
});

test("earlier findings: too many, too long or malformed is rejected", () => {
  const rejected = (value) => !knownSchema.safeParse(value).success;
  // Too many.
  assert.ok(
    rejected(
      Array.from({ length: MAX_KNOWN_FACTS + 1 }, (_, i) => `Fact ${i}`),
    ),
  );
  // One too long.
  assert.ok(rejected(["x".repeat(MAX_KNOWN_FACT_CHARS + 1)]));
  // Each within its length, but too much together.
  const full = Array.from({ length: MAX_KNOWN_FACTS }, () =>
    "x".repeat(MAX_KNOWN_FACT_CHARS),
  );
  assert.ok(full.join("").length > MAX_KNOWN_CHARS);
  assert.ok(rejected(full));
  // Not plain one-line text.
  assert.ok(rejected(["two\nlines"]));
  assert.ok(rejected(["a\u0000b"]));
  assert.ok(rejected(["a\u2028b"]));
  assert.ok(rejected([""]));
  // Not a list of strings.
  assert.ok(rejected("Person A plans"));
  assert.ok(rejected([{ text: "Person A plans" }]));
  assert.ok(rejected([42]));
});

test("earlier findings reach the reading and the coach, never as chat", () => {
  const reading = buildPrompt(digest, "en", undefined, { known: KNOWN });
  const coach = buildCoachPrompt(
    digest,
    "en",
    "ask",
    [{ role: "user", content: "What changed?" }],
    { known: KNOWN },
  );
  for (const system of [reading.system, coach.system]) {
    for (const fact of KNOWN) assert.ok(system.includes(`- ${fact}`));
    assert.match(system, /Earlier readings of this same chat found/);
    assert.match(system, /never quote or cite them/);
  }
  // A reading says what it built on.
  assert.match(reading.system, /say that it was found before/);
  // In the instructions, not among the messages.
  assert.ok(!reading.prompt.includes(KNOWN[0]));
  assert.ok(coach.messages.every((m) => !m.content.includes(KNOWN[0])));
});

test("without earlier findings nothing about them is said", () => {
  for (const known of [undefined, []]) {
    assert.doesNotMatch(
      buildPrompt(digest, "en", undefined, { known }).system,
      /Earlier readings/,
    );
    assert.doesNotMatch(
      buildCoachPrompt(
        digest,
        "en",
        "ask",
        [{ role: "user", content: "Hi?" }],
        {
          known,
        },
      ).system,
      /Earlier readings/,
    );
  }
});
