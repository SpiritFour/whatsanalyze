import {
  checkedReply,
  citationSegments,
  messageId,
  messageIndex,
  sentIds,
  withoutCitations,
} from "./citations";
import { buildDigest, idLines, sample } from "../digest";

const sent = new Set(["m0", "m1", "m2", "m3", "m40"]);

describe("message IDs", () => {
  it("are the message's index, both ways", () => {
    expect(messageId(412)).toBe("m412");
    expect(messageIndex("m412")).toBe(412);
    expect(messageIndex("mom")).toBe(-1);
    expect(messageIndex("[m4]")).toBe(-1);
  });

  it("start every line of the coach's transcript, and are what was sent", () => {
    const chat = [
      { date: new Date(2026, 0, 1, 12, 0), author: "Anna", message: "hi" },
      { date: new Date(2026, 0, 1, 12, 5), author: "Ben", message: "hey" },
      {
        date: new Date(2026, 0, 2, 9, 0),
        author: "Anna",
        message: "<Media omitted>",
      },
      { date: new Date(2026, 0, 2, 9, 1), author: "Anna", message: "friday?" },
    ];
    const { messages } = buildDigest(chat, 10_000);
    const lines = idLines(messages);
    expect(lines).toEqual([
      "[m0] 2026-01-01 12:00 Person A: hi",
      "[m1] 2026-01-01 12:05 Person B: hey",
      // The media placeholder is no message: the next one is m2.
      "[m2] 2026-01-02 09:01 Person A: friday?",
    ]);
    const transcript = sample(lines, 10_000);
    expect([...sentIds(transcript, undefined)]).toEqual(["m0", "m1", "m2"]);
    // An ID quoted inside a message is not a line's ID.
    expect([...sentIds("[m5] … Person A: see [m9] and\n[m7] ok")]).toEqual([
      "m5",
      "m7",
    ]);
  });
});

describe("citationSegments", () => {
  it("keeps what was sent, at most 3 in a row, and drops the rest", () => {
    const { segments, cited, dropped } = citationSegments(
      "You plan [m0, m1][m2] [m3]. B agrees(m40) quickly [m999]. Ok [M1].",
      sent,
    );
    expect(segments).toEqual([
      { text: "You plan" },
      { cite: ["m0", "m1", "m2"] },
      { text: ". B agrees" },
      { cite: ["m40"] },
      { text: " quickly. Ok" },
      { cite: ["m1"] },
      { text: "." },
    ]);
    expect(cited).toEqual(["m0", "m1", "m2", "m40"]);
    // m3 over the cap of 3, m999 never sent.
    expect(dropped).toBe(2);
  });

  it("leaves parentheses that aren't citations, and the words around a dropped one", () => {
    expect(withoutCitations("It was 50 (m2) big [m7] and fine")).toBe(
      "It was 50 (m2) big and fine",
    );
    expect(withoutCitations("Yes [m0][m1].")).toBe("Yes.");
    // French puts a space before "?": a citation must not change that.
    expect(withoutCitations("Pourquoi ? [m0] Parce que.")).toBe(
      "Pourquoi ? Parce que.",
    );
  });

  it("writes the checked reply back the way the next turn's history sends it", () => {
    expect(checkedReply("You plan [m0, m9]. Fine (m40)", sent)).toBe(
      "You plan [m0]. Fine [m40]",
    );
    expect(checkedReply("[m9] Nothing sent.", sent)).toBe("Nothing sent.");
  });

  it("an answer without citations is one text", () => {
    expect(citationSegments("Just text.", sent)).toEqual({
      segments: [{ text: "Just text." }],
      cited: [],
      dropped: 0,
    });
  });
});
