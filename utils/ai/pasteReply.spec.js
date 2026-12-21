import { guessReplyTo, pasteReplyRequest } from "./pasteReply";

describe("pasteReplyRequest", () => {
  it("anonymizes the message and the draft like a chat", () => {
    const { digest, history } = pasteReplyRequest(
      "Call me at +49 170 1234567 or them@example.com, see https://x.y/z",
      "Sure, mail me at me@example.com",
      1000,
    );
    expect(digest.participants).toEqual([{ alias: "Person A", messages: 1 }]);
    expect(digest.transcript).toBe(
      "Person A: Call me at [phone] or [email], see [link]",
    );
    expect(history).toEqual([
      { role: "user", content: "Sure, mail me at [email]" },
    ]);
  });

  it("sends no made-up draft when there is none", () => {
    const { history } = pasteReplyRequest("Still on for Saturday?", "  ", 1000);
    expect(history).toEqual([{ role: "user", content: "" }]);
  });

  it("sends a long message whole", () => {
    const long = "word ".repeat(150).trim();
    expect(pasteReplyRequest(long, "", 1000).digest.transcript).toBe(
      `Person A: ${long}`,
    );
  });

  it("takes WhatsApp's headers off and renames the senders everywhere", () => {
    const { digest, names, history } = pasteReplyRequest(
      [
        "[17.12.26, 09:14:05] Anna Schmidt: Are you coming, Max?",
        "17/12/2026, 9:15 am - Max Weber: maybe",
        "[17/12, 9:16 am] Anna Schmidt: Anna needs to know",
        "by tonight",
      ].join("\n"),
      "Tell Anna yes",
      1000,
    );
    expect(digest.transcript).toBe(
      [
        "Person A: Are you coming, Person B?",
        "Person B: maybe",
        "Person A: Person A needs to know by tonight",
      ].join("\n"),
    );
    expect(names).toEqual({
      "Person A": "Anna Schmidt",
      "Person B": "Max Weber",
    });
    expect(history[0].content).toBe("Tell Person A yes");
    expect(JSON.stringify({ digest, history })).not.toMatch(/Anna|Max/);
  });

  it("has nothing to send without a message", () => {
    expect(pasteReplyRequest("  ", "hi", 1000)).toBeNull();
  });
});

describe("guessReplyTo", () => {
  const chat = [
    { author: "Anna", message: "Are you coming on Saturday?" },
    { author: "Ben", message: "Yes!" },
    { author: "Anna", message: "Are you coming on Saturday?" },
    { author: "Anna", message: "Bring snacks pls" },
    { author: "Ben", message: "ok" },
  ];
  const ben = (i) => chat[i].author === "Ben";
  const nobody = () => false;

  it("picks the newest message the paste matches, loosely", () => {
    expect(guessReplyTo(chat, "  are you coming on saturday ", ben)).toBe(2);
    expect(guessReplyTo(chat, "Are you comming on Saturday??", ben)).toBe(2);
    expect(guessReplyTo(chat, "coming on Saturday", ben)).toBe(2);
    expect(
      guessReplyTo(chat, "[17.12.26, 09:14:05] Anna: Bring snacks pls", ben),
    ).toBe(3);
  });

  it("else the newest message not mine", () => {
    expect(guessReplyTo(chat, "", ben)).toBe(3);
    expect(guessReplyTo(chat, "something else entirely", ben)).toBe(3);
    expect(guessReplyTo(chat, "", nobody)).toBe(4);
    expect(guessReplyTo(chat, "", () => true)).toBe(-1);
  });

  it("without a fallback, only a match", () => {
    expect(guessReplyTo(chat, "", ben, false)).toBe(-1);
    expect(guessReplyTo(chat, "something else entirely", ben, false)).toBe(-1);
    expect(guessReplyTo(chat, "bring snacks", ben, false)).toBe(3);
  });

  it("doesn't take a short message for a match", () => {
    const anna = (i) => chat[i].author === "Anna";
    expect(guessReplyTo(chat, "Yes! See you then", anna)).toBe(4);
    expect(guessReplyTo(chat, "Yes!", anna)).toBe(1);
  });

  it("stays fast on a big chat with no match, and looks back only so far", () => {
    // Same-length lines that never match: each one reaches the edit distance.
    const big = Array.from({ length: 100_000 }, (_, i) => ({
      author: "Anna",
      message: `${"abcdefghij".repeat(25)} ${i}`.split("").reverse().join(""),
    }));
    const started = Date.now();
    expect(guessReplyTo(big, "zyxwvutsrq".repeat(25), nobody, false)).toBe(-1);
    expect(Date.now() - started).toBeLessThan(5_000);
    big[0].message = "Are you coming on Saturday?";
    expect(guessReplyTo(big, "Are you comming on Saturday?", nobody)).toBe(
      big.length - 1,
    );
  });
});
