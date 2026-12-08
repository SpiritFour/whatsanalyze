import fs from "node:fs";
import { parseString } from "whatsapp-chat-parser";
import { markSystemMessages } from "../systemMessages";
import {
  buildDigest,
  readerText,
  restoreNames,
  sample,
  splitParts,
  tidyInsights,
} from "./digest";

const at = (minute) => new Date(2026, 0, 1, 12, minute);
const msg = (author, message, minute = 0, extra = {}) => ({
  author,
  message,
  date: at(minute),
  ...extra,
});

describe("buildDigest", () => {
  test("renames participants by message count and maps them back", () => {
    const { digest, names } = buildDigest(
      [
        msg("Bob", "hi", 1),
        msg("Anna Schmidt", "hey Bob", 2),
        msg("Anna Schmidt", "how are you", 3),
      ],
      10_000,
    );
    expect(digest.participants).toEqual([
      { alias: "Person A", messages: 2 },
      { alias: "Person B", messages: 1 },
    ]);
    expect(names).toEqual({ "Person A": "Anna Schmidt", "Person B": "Bob" });
    expect(digest.transcript).toContain("Person A: hey Person B");
    expect(digest.transcript).not.toMatch(/Anna|Bob/);
  });

  test("replaces first names too, but only as whole words", () => {
    const { digest } = buildDigest(
      [
        msg("Anna Schmidt", "x", 1),
        msg("Tom", "Anna, pass the banana. Anna Schmidt!", 2),
      ],
      10_000,
    );
    expect(digest.transcript).toContain(
      "Person B: Person A, pass the banana. Person A!",
    );
  });

  test("catches a full name run together inside a word", () => {
    const { digest } = buildDigest(
      [
        msg("Jane Doe", "x", 1),
        msg("Al", "user janeDoe92, pw JANEDOEStreet", 2),
      ],
      10_000,
    );
    expect(digest.transcript).toContain("user Person A92, pw Person AStreet");
  });

  test("blanks IBANs", () => {
    const { digest } = buildDigest(
      [msg("Al", "DE89 3704 0044 0532 0130 00 and DE89370400440532013000")],
      10_000,
    );
    expect(digest.transcript).toContain("[iban] and [iban]");
  });

  test("blanks links, emails and phone numbers but keeps dates", () => {
    const { digest } = buildDigest(
      [
        msg(
          "Al",
          "see https://x.com/a, mail me@x.org, call +49 151 2345 6789 on 12.10.2026",
        ),
      ],
      10_000,
    );
    expect(digest.transcript).toContain(
      "see [link] mail [email], call [phone] on 12.10.2026",
    );
  });

  test("leaves out system notices and media placeholders", () => {
    const { digest } = buildDigest(
      [
        msg("System", "Messages are end-to-end encrypted"),
        msg("Al", "<Media omitted>", 1),
        msg("Al", "photo", 2, { attachment: { fileName: "a.jpg" } }),
        msg("Al", "real text", 3),
      ],
      10_000,
    );
    expect(digest.transcript).toBe("2026-01-01 12:03 Person A: real text");
  });

  test("anonymizes other text the same way", () => {
    const { anonymize } = buildDigest(
      [msg("Anna Schmidt", "x", 1), msg("Tom", "y", 2)],
      10_000,
    );
    expect(anonymize("Is Anna into Tom? Ask anna@x.org")).toBe(
      "Is Person A into Person B? Ask [email]",
    );
  });

  test("throws when nobody said anything", () => {
    expect(() => buildDigest([msg("System", "x")], 100)).toThrow("no_messages");
  });

  test("lists at most 50 participants, the cloud's limit, most active first", () => {
    const members = Array.from(
      { length: 60 },
      (_, i) => `Member${String(i + 1).padStart(2, "0")}`,
    );
    const { digest } = buildDigest(
      [
        msg("Member60", "first!", 0),
        ...members.map((m, i) => msg(m, "hi", i + 1)),
      ],
      100_000,
    );
    expect(digest.participants).toHaveLength(50);
    expect(digest.participants[0]).toEqual({ alias: "Person A", messages: 2 });
    // Everyone still speaks in the transcript, past the 50th too.
    expect(digest.transcript).toContain("Person BH: hi");
  });

  test("the sample chat comes out within budget with no real names", async () => {
    const text = fs.readFileSync("tests/fixtures/chat_example.txt", "utf8");
    const messages = markSystemMessages(await parseString(text)).map((m) => ({
      ...m,
      author: typeof m.author === "string" ? m.author.trim() : m.author,
    }));
    const { digest, names } = buildDigest(messages, 3_000);
    expect(digest.transcript.length).toBeLessThanOrEqual(3_000);
    for (const real of Object.values(names)) {
      expect(digest.transcript).not.toContain(real);
    }
  });
});

describe("readerText", () => {
  const { anonymize } = buildDigest(
    [msg("Anna Schmidt", "x", 1), msg("Tom", "y", 2)],
    10_000,
  );

  test("anonymizes what the reader adds like the chat", () => {
    expect(
      readerText(
        anonymize,
        "Anna is my sister.\nWe fell out in July, call her on +49 170 1234567",
        500,
      ),
    ).toBe("Person A is my sister. We fell out in July, call her on [phone]");
  });

  test("caps it after the names are replaced, not before", () => {
    // 60 characters typed; "Anna" comes out as the longer "Person A".
    const text = readerText(anonymize, "Anna ".repeat(12), 50);
    expect(text).toHaveLength(50);
    expect(text).toMatch(/^Person A Person A/);
    expect(text).not.toContain("Anna");
  });

  test("sends nothing for an empty box", () => {
    expect(readerText(anonymize, "   \n ", 500)).toBeUndefined();
    expect(readerText(anonymize, "", 500)).toBeUndefined();
    expect(readerText(anonymize, undefined, 500)).toBeUndefined();
  });
});

describe("sample", () => {
  const lines = Array.from({ length: 200 }, (_, i) => `line ${i}`);

  test("keeps everything that fits", () => {
    expect(sample(lines.slice(0, 5), 1_000)).toBe(lines.slice(0, 5).join("\n"));
  });

  test("spreads windows across the chat and always ends on the latest", () => {
    const out = sample(lines, 600);
    expect(out.length).toBeLessThanOrEqual(600);
    expect(out).toContain("line 0\n");
    expect(out.endsWith("line 199")).toBe(true);
    expect(out).toContain("\n…\n");
  });

  test("never exceeds maxChars across many chunks joined by the ellipsis separator", () => {
    // Regression: counting +2 instead of "\n…\n".length (3) per chunk let large
    // chats overflow CLOUD_TRANSCRIPT_CHARS (400_000) and fail cloud validation.
    let seed = 42;
    const rand = () =>
      (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let trial = 0; trial < 20; trial++) {
      const chat = Array.from({ length: 15_000 }, () => {
        const len =
          rand() < 0.7
            ? 5 + Math.floor(rand() * 35)
            : 40 + Math.floor(rand() * 180);
        return `2026-01-01 12:00 Person A: ${"x".repeat(len)}`;
      });
      expect(sample(chat, 400_000).length).toBeLessThanOrEqual(400_000);
    }
  });
});

/**
 * An emoji is two UTF-16 units. Cut between them, half an emoji is left over,
 * and OpenAI turns the whole request down as invalid JSON.
 */
describe("cutting text never splits an emoji", () => {
  const emoji = "😀";

  test("a long message cut where an emoji sits drops the emoji whole", () => {
    // 279 letters, then an emoji across the 280-unit cut.
    const { digest } = buildDigest(
      [msg("Anna", `${"a".repeat(279)}${emoji}${"b".repeat(50)}`, 1)],
      10_000,
    );
    expect(digest.transcript.isWellFormed()).toBe(true);
    expect(digest.transcript).toContain(`: ${"a".repeat(279)}…`);
  });

  test("an emoji that fits before the cut stays", () => {
    const { digest } = buildDigest(
      [msg("Anna", `${"a".repeat(278)}${emoji}${"b".repeat(50)}`, 1)],
      10_000,
    );
    expect(digest.transcript).toContain(`${"a".repeat(278)}${emoji}…`);
  });

  test("what the reader adds is capped the same way", () => {
    const { anonymize } = buildDigest([msg("Anna", "x", 1)], 10_000);
    const text = readerText(anonymize, `${"a".repeat(49)}${emoji}`, 50);
    expect(text.isWellFormed()).toBe(true);
    expect(text).toBe("a".repeat(49));
  });

  test("a window bigger than the budget is cut from the start safely", () => {
    // 101 units: the last 100 would start in the middle of the emoji.
    const out = sample([`${emoji}${"x".repeat(99)}`], 100);
    expect(out.isWellFormed()).toBe(true);
    expect(out).toBe("x".repeat(99));
  });
});

describe("restoreNames", () => {
  test("puts real names back everywhere, longest placeholder first", () => {
    const names = { "Person A": "Anna", "Person AA": "Zoe" };
    expect(
      restoreNames(
        {
          summary: "Person A and Person AA",
          people: [
            { name: "Person AA", role: "r", style: "Person A's friend" },
          ],
        },
        names,
      ),
    ).toEqual({
      summary: "Anna and Zoe",
      people: [{ name: "Zoe", role: "r", style: "Anna's friend" }],
    });
  });

  test("also undoes a placeholder the model translated", () => {
    expect(
      restoreNames(
        { summary: "Persona A y Personne B, Pessoa A, Person C" },
        { "Person A": "Ana", "Person B": "Luc" },
      ),
    ).toEqual({ summary: "Ana y Luc, Ana, Person C" });
  });

  test("puts names back in scripts that write no spaces, and in translations there", () => {
    const names = { "Person A": "美咲", "Person B": "健太" };
    expect(
      restoreNames(
        {
          summary: "Person Aさんは計画担当で、Person Bは返信が遅い。",
          vibe: "人物Aと人物Bの旅",
          people: [{ name: "Person A", role: "計画係", style: "パーソンB" }],
        },
        names,
      ),
    ).toEqual({
      summary: "美咲さんは計画担当で、健太は返信が遅い。",
      vibe: "美咲と健太の旅",
      people: [{ name: "美咲", role: "計画係", style: "健太" }],
    });
    expect(
      restoreNames(
        {
          summary: "사람 A는 Person B에게 먼저 연락해요.",
          vibe: "व्यक्ति A और Person B",
          answer: "אדם A מתכננת, Person B משלם.",
        },
        { "Person A": "Noa", "Person B": "Yoni" },
      ),
    ).toEqual({
      summary: "Noa는 Yoni에게 먼저 연락해요.",
      vibe: "Noa और Yoni",
      answer: "Noa מתכננת, Yoni משלם.",
    });
  });
});

describe("splitParts", () => {
  test("cuts on line boundaries, in order, within the limit", () => {
    const lines = Array.from({ length: 50 }, (_, i) => `line ${i}`);
    const parts = splitParts(lines.join("\n"), 60);
    expect(parts.join("\n")).toBe(lines.join("\n"));
    for (const part of parts) expect(part.length).toBeLessThanOrEqual(60);
  });

  test("a short transcript stays one part", () => {
    expect(splitParts("a\nb", 1_000)).toEqual(["a\nb"]);
  });
});

describe("tidyInsights", () => {
  test("drops blanks and repeats, and caps the lists", () => {
    const tidy = tidyInsights({
      answer: "  yes ",
      summary: "s",
      vibe: "v",
      topics: [
        { title: "Trip", description: "Lisbon" },
        { title: "Trip again", description: "lisbon " },
        { title: "", description: "" },
      ],
      people: [{ name: "Person A", role: "r", style: "s" }, { name: "" }],
      dynamics: [{ title: "x", description: "" }],
      highlights: ["a", "", "a", "b", "c", "d"],
    });
    expect(tidy.answer).toBe("yes");
    expect(tidy.topics).toEqual([{ title: "Trip", description: "Lisbon" }]);
    expect(tidy.people).toHaveLength(1);
    expect(tidy.dynamics).toEqual([]);
    expect(tidy.highlights).toEqual(["a", "b", "c"]);
  });
});
