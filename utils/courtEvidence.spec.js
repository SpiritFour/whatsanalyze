/**
 * @jest-environment node
 */
import { webcrypto } from "crypto";
import {
  SYSTEM_SPEAKER,
  buildCanonicalTranscript,
  buildMonthlyCounts,
  buildRoster,
  buildTranscript,
  exhibitLabel,
  formatExactTimestamp,
  formatFileSize,
  formatHash,
  isDeletedMessage,
  isSystemMessage,
  normalizeMessageText,
  sha256Hex,
  timePrecision,
} from "~/utils/courtEvidence";
import { importChatText } from "~/utils/messengers";
import { revive, toStored } from "~/utils/library/months";

// Browsers and web workers have Web Crypto as a global, jest's node
// environment does not.
if (!globalThis.crypto) globalThis.crypto = webcrypto;

const message = (author, text, date, attachment) => ({
  author,
  message: text,
  date: new Date(date),
  ...(attachment ? { attachment: { fileName: attachment } } : {}),
});

const chat = [
  message(
    "System",
    "Messages are end-to-end encrypted.",
    "2023-04-01T10:00:00",
  ),
  message("Alice", "Hi Bob", "2023-04-01T10:01:02"),
  message(
    "Bob",
    "IMG-0001.jpg (file attached)",
    "2023-04-01T10:02:03",
    "IMG-0001.jpg",
  ),
  message("Alice", "This message was deleted", "2023-04-02T22:15:59"),
  message(
    "Carol Unknown",
    "Carol joined using this group's invite link",
    "2023-04-03T08:00:00",
  ),
  message(
    "Bob",
    "VID-0002.mp4 (file attached)",
    "2023-04-03T09:30:00",
    "VID-0002.mp4",
  ),
];
const participants = ["Alice", "Bob"];

describe("timestamps", () => {
  it("prints seconds, so entries can be compared to other records", () => {
    expect(formatExactTimestamp(new Date("2023-04-01T10:01:02"))).toBe(
      "2023-04-01 10:01:02",
    );
  });

  it("accepts the ISO strings the web worker receives", () => {
    const iso = new Date("2023-04-01T10:01:02").toISOString();
    expect(formatExactTimestamp(iso)).toBe("2023-04-01 10:01:02");
  });

  it("stays empty for unusable dates instead of printing 'Invalid date'", () => {
    expect(formatExactTimestamp("not a date")).toBe("");
  });
});

describe("message classification", () => {
  it("treats authors that are not participants as system notices", () => {
    expect(isSystemMessage(chat[0], participants)).toBe(true);
    expect(isSystemMessage(chat[4], participants)).toBe(true);
    expect(isSystemMessage(chat[1], participants)).toBe(false);
  });

  it("recognises deletion notices in every language we ship", () => {
    expect(isDeletedMessage({ message: "This message was deleted" })).toBe(
      true,
    );
    expect(
      isDeletedMessage({ message: "Diese Nachricht wurde gelöscht" }),
    ).toBe(true);
    expect(isDeletedMessage({ message: "Ce message a été supprimé" })).toBe(
      true,
    );
    expect(isDeletedMessage({ message: "Deleted my account" })).toBe(false);
  });

  it("drops WhatsApp's control characters but keeps the wording", () => {
    expect(normalizeMessageText("last message\n")).toBe("last message");
    expect(normalizeMessageText("‎Guten Tag\r\nwie geht's?")).toBe(
      "Guten Tag\nwie geht's?",
    );
  });
});

describe("buildTranscript", () => {
  const { rows, exhibits, stats } = buildTranscript(chat, participants);

  it("numbers every row, including system notices", () => {
    expect(rows.map((row) => row.lineNumber)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(rows[0].speaker).toBe(SYSTEM_SPEAKER);
    expect(rows[4].speaker).toBe(SYSTEM_SPEAKER);
    expect(rows[4].text).toBe("Carol joined using this group's invite link");
  });

  it("links each attachment to the exhibit listed in the annex", () => {
    expect(rows[2].exhibit).toBe("A-01");
    expect(rows[5].exhibit).toBe("A-02");
    expect(exhibits.map((exhibit) => exhibit.fileName)).toEqual([
      "IMG-0001.jpg",
      "VID-0002.mp4",
    ]);
    expect(exhibits[1]).toMatchObject({
      label: "A-02",
      lineNumber: 6,
      sender: "Bob",
      fileType: "MP4",
      timestamp: "2023-04-03 09:30:00",
    });
  });

  it("counts what the cover page has to declare", () => {
    expect(stats).toMatchObject({
      total: 6,
      media: 2,
      deleted: 1,
      system: 2,
      start: "2023-04-01 10:00:00",
      end: "2023-04-03 09:30:00",
    });
  });
});

describe("how precise the times are", () => {
  const minutes = [
    "3/14/26, 9:15 AM - Alice: Did you get my messages?",
    "3/14/26, 9:16 PM - Bob: Yes, all of them.",
  ].join("\n");
  // On the minute, as a message can be: the export still has the seconds.
  const seconds = [
    "[3/14/26, 9:15:00 AM] Alice: Did you get my messages?",
    "[3/14/26, 9:16:00 PM] Bob: Yes, all of them.",
  ].join("\n");
  const timesOf = (messages) =>
    buildTranscript(messages, participants).rows.map((row) => row.timestamp);

  it("never prints seconds the export doesn't have", async () => {
    const { messages } = await importChatText(minutes);
    const { rows, stats } = buildTranscript(messages, participants);
    expect(rows.map((row) => row.timestamp)).toEqual([
      "2026-03-14 09:15",
      "2026-03-14 21:16",
    ]);
    expect(stats).toMatchObject({
      timePrecision: "minutes",
      start: "2026-03-14 09:15",
      end: "2026-03-14 21:16",
    });
    expect(buildRoster(messages, participants)[0].first).toBe(
      "2026-03-14 09:15",
    );
  });

  it("prints the seconds of an export that has them, :00 included", async () => {
    const { messages } = await importChatText(seconds);
    expect(timesOf(messages)).toEqual([
      "2026-03-14 09:15:00",
      "2026-03-14 21:16:00",
    ]);
    expect(timePrecision(messages)).toBe("seconds");
  });

  it("prints each part of a chat made of two exports as its export has it", async () => {
    const messages = [
      ...(await importChatText(minutes)).messages,
      ...(await importChatText(seconds)).messages,
    ];
    expect(timesOf(messages)).toEqual([
      "2026-03-14 09:15",
      "2026-03-14 21:16",
      "2026-03-14 09:15:00",
      "2026-03-14 21:16:00",
    ]);
    expect(timePrecision(messages)).toBe("mixed");
  });

  it("still knows after the chat was saved and opened again", async () => {
    for (const text of [minutes, seconds]) {
      const { messages } = await importChatText(text);
      const opened = revive(JSON.parse(JSON.stringify(messages.map(toStored))));
      expect(timesOf(opened)).toEqual(timesOf(messages));
    }
  });

  it("goes by the dates of a chat saved without a note on them", () => {
    expect(timePrecision(chat)).toBe("seconds");
    expect(timePrecision([message("Alice", "Hi", "2023-04-01T10:01:00")])).toBe(
      "minutes",
    );
  });
});

describe("buildMonthlyCounts", () => {
  it("counts per month and person, keeping months without contact", () => {
    const { people, months } = buildMonthlyCounts(
      [
        message("System", "Messages are end-to-end encrypted.", "2023-01-01"),
        message("Alice", "Hi", "2023-01-05T10:00:00"),
        message("Bob", "Hey", "2023-01-31T23:59:59"),
        message("Alice", "Still there?", "2023-01-20T10:00:00"),
        message("Alice", "Back", "2023-03-02T08:00:00"),
      ],
      ["Alice", "Bob"],
    );

    expect(people).toEqual(["Alice", "Bob"]);
    expect(months).toEqual([
      { month: "2023-01", perPerson: [2, 1], total: 3 },
      { month: "2023-02", perPerson: [0, 0], total: 0 },
      { month: "2023-03", perPerson: [1, 0], total: 1 },
    ]);
  });

  it("lists the months of an excerpt's period, also those without a message", () => {
    const { months } = buildMonthlyCounts(
      [message("Alice", "Hi", "2023-02-05T10:00:00")],
      ["Alice"],
      { from: "2023-01-15", to: "2023-03-31" },
    );
    expect(months.map(({ month, total }) => [month, total])).toEqual([
      ["2023-01", 0],
      ["2023-02", 1],
      ["2023-03", 0],
    ]);
  });

  it("returns no months for a chat without participant messages", () => {
    expect(buildMonthlyCounts([], []).months).toEqual([]);
  });

  it("counts a contact called constructor, also in a month without a message", () => {
    const from = (month) => ({
      author: "constructor",
      message: "hi",
      date: new Date(2026, month, 5, 10),
    });
    const { months } = buildMonthlyCounts([from(0), from(2)], ["constructor"]);
    expect(months.map((m) => m.total)).toEqual([1, 0, 1]);
  });
});

describe("buildRoster", () => {
  it("lists participants by volume, with their first and last message", () => {
    const roster = buildRoster(chat, participants);
    expect(roster).toEqual([
      {
        name: "Alice",
        messages: 2,
        first: "2023-04-01 10:01:02",
        last: "2023-04-02 22:15:59",
      },
      {
        name: "Bob",
        messages: 2,
        first: "2023-04-01 10:02:03",
        last: "2023-04-03 09:30:00",
      },
    ]);
  });
});

describe("exhibitLabel", () => {
  it("rolls over to the next letter after 99 exhibits", () => {
    expect(exhibitLabel(0)).toBe("A-01");
    expect(exhibitLabel(98)).toBe("A-99");
    expect(exhibitLabel(99)).toBe("B-01");
    expect(exhibitLabel(26 * 99)).toBe("AA-01");
  });
});

describe("hashing", () => {
  it("matches the SHA-256 a recipient computes with shasum", async () => {
    expect(await sha256Hex("abc")).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("hashes raw bytes the same way as the shell does", async () => {
    expect(await sha256Hex(new TextEncoder().encode("abc"))).toBe(
      "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
    );
  });

  it("prints hashes in readable blocks", () => {
    expect(formatHash("a".repeat(64))).toEqual([
      "aaaaaaaa aaaaaaaa aaaaaaaa aaaaaaaa",
      "aaaaaaaa aaaaaaaa aaaaaaaa aaaaaaaa",
    ]);
    expect(formatHash(null)).toEqual(["—"]);
  });

  it("hashes a transcript that can be rebuilt from the printed page", () => {
    const { rows } = buildTranscript(chat.slice(1, 3), participants);
    expect(buildCanonicalTranscript(rows)).toBe(
      "1\t2023-04-01 10:01:02\tAlice\tHi Bob\n" +
        "2\t2023-04-01 10:02:03\tBob\tIMG-0001.jpg (file attached)",
    );
  });
});

describe("formatFileSize", () => {
  it("keeps the annex readable", () => {
    expect(formatFileSize(512)).toBe("512 B");
    expect(formatFileSize(2048)).toBe("2.0 KB");
    expect(formatFileSize(5 * 1024 * 1024)).toBe("5.0 MB");
    expect(formatFileSize(NaN)).toBe("—");
  });
});

it("indexes each album file under one transcript line", () => {
  const msg = {
    ...message(
      "Emma",
      "Look what I found",
      new Date("2026-03-01T12:00:00Z"),
      "photo.jpg",
    ),
    additionalAttachments: [
      {
        fileName: "video.mp4",
        label: "<attached: video.mp4>\nA video caption",
      },
    ],
  };
  const { rows, exhibits, stats } = buildTranscript([msg], ["Emma"]);
  expect(stats.total).toBe(1);
  expect(
    exhibits.map(({ fileName, lineNumber }) => [fileName, lineNumber]),
  ).toEqual([
    ["photo.jpg", 1],
    ["video.mp4", 1],
  ]);
  expect(rows[0].exhibit).toBe("A-01, A-02");
  expect(rows[0].text).toContain("A video caption");
});
