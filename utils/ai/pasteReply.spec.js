import { pasteReplyRequest } from "./pasteReply";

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
