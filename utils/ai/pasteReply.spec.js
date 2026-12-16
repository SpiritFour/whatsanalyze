import { pasteReplyRequest } from "./pasteReply";

describe("pasteReplyRequest", () => {
  it("anonymizes the message and the draft like a chat", () => {
    const { digest, history } = pasteReplyRequest(
      "Call me at +49 170 1234567 or them@example.com, see https://x.y/z",
      "Sure, mail me at me@example.com",
      1000,
    );
    expect(digest.participants).toEqual([{ alias: "Person A", messages: 1 }]);
    expect(digest.transcript).toMatch(
      /Person A: Call me at \[phone\] or \[email\], see \[link\]$/,
    );
    expect(history).toEqual([
      { role: "user", content: "Sure, mail me at [email]" },
    ]);
  });

  it("asks for a reply when there is no draft", () => {
    const { history } = pasteReplyRequest("Still on for Saturday?", "  ", 1000);
    expect(history[0].content).toMatch(/No draft yet/);
  });

  it("sends a long message whole, up to the cap", () => {
    const long = "word ".repeat(150).trim();
    expect(pasteReplyRequest(long, "", 1000).digest.transcript).toMatch(
      new RegExp(`Person A: ${long}$`),
    );
  });

  it("has nothing to send without a message", () => {
    expect(pasteReplyRequest("  ", "hi", 1000)).toBeNull();
  });
});
