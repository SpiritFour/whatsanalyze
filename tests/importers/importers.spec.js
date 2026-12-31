/**
 * The importer's conformance suite: every export in tests/fixtures/importers,
 * in every shape it can reach the site, must come out as the chat its
 * expected.json describes.
 *
 * Shapes, the way people hand an export over:
 * - the chat file alone (main.jsonl, _chat.txt, "WhatsApp Chat with …txt"),
 *   which is what a .txt export or a picked main.jsonl is;
 * - a zip of the export's files, which is WhatsApp's export with media;
 * - a zip with the export in a folder, which is Signal's folder zipped up
 *   on a phone (cases that say `"folder": true` only);
 * - the loose files, which is the share target or a multi-file drop.
 *
 * What is checked is what people see: participants and message counts, and
 * Wrapped's own count of photos, voice notes, videos, deleted and edited
 * messages (utils/wrapped/moments.js), plus which media files the chat view
 * and the PDF will find. See tests/fixtures/importers/README.md to add a case.
 *
 * Runs in Berlin time (tests/jest.globalSetup.js), as the fixtures are written.
 */

import fs from "fs";
import path from "path";
import JSZip from "jszip";
import {
  findsAttachment,
  importChatText,
  importFiles,
  importZip,
  pickChatFile,
} from "../../utils/messengers";
import { messageAttachments } from "../../utils/messageAttachments";
import { SYSTEM_AUTHOR } from "../../utils/systemMessages";
import { getHighlights } from "../../utils/wrapped/highlights";
import { analyzeMessages } from "../../utils/messageCounter";

const ROOT = path.join(__dirname, "../fixtures/importers");

/** Every file under a directory, as paths relative to it. */
function listFiles(dir, prefix = "") {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix + entry.name;
    return entry.isDirectory()
      ? listFiles(path.join(dir, entry.name), `${relative}/`)
      : [relative];
  });
}

const cases = fs
  .readdirSync(ROOT, { withFileTypes: true })
  .filter((app) => app.isDirectory())
  .flatMap((app) =>
    fs
      .readdirSync(path.join(ROOT, app.name), { withFileTypes: true })
      .filter((entry) =>
        fs.existsSync(path.join(ROOT, app.name, entry.name, "expected.json")),
      )
      .map((entry) => {
        const dir = path.join(ROOT, app.name, entry.name);
        return {
          name: `${app.name}/${entry.name}`,
          exportDir: path.join(dir, "export"),
          expected: JSON.parse(
            fs.readFileSync(path.join(dir, "expected.json"), "utf8"),
          ),
        };
      }),
  );

/** Each way the export can be handed over: name → (pick) → imported chat. */
function shapesFor({ exportDir, expected }) {
  const files = listFiles(exportDir);
  const read = (name) => fs.readFileSync(path.join(exportDir, name));
  const chatFile = pickChatFile(files);

  const zipOf = async (folder) => {
    const zip = new JSZip();
    for (const name of files) zip.file(folder + name, read(name));
    // Round-trip through bytes, as an upload is.
    const bytes = await zip.generateAsync({ type: "uint8array" });
    return JSZip.loadAsync(bytes);
  };

  const shapes = {
    "the chat file alone": {
      withMedia: false,
      run: async (options) => ({
        ...(await importChatText(read(chatFile).toString("utf8"), options)),
        mediaNames: [],
      }),
    },
    "a zip": {
      withMedia: true,
      run: async (options) => {
        const imported = await importZip(await zipOf(""), options);
        return { ...imported, mediaNames: imported.media.map((f) => f.name) };
      },
    },
    "the loose files": {
      withMedia: true,
      run: async (options) => {
        // A drop hands over names without their folders.
        const loose = files.map((name) => ({
          name: path.basename(name),
          text: async () => read(name).toString("utf8"),
        }));
        const imported = await importFiles(loose, options);
        return { ...imported, mediaNames: imported.media.map((f) => f.name) };
      },
    },
  };
  if (expected.folder) {
    shapes["a zip with the export in a folder"] = {
      withMedia: true,
      run: async (options) => {
        const imported = await importZip(
          await zipOf("signal-export-2026-03-10/"),
          options,
        );
        return { ...imported, mediaNames: imported.media.map((f) => f.name) };
      },
    };
  }
  return shapes;
}

/** Wall-clock time, as the export shows it. */
const stamp = (date) => {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
};

/** What the site makes of an imported chat, in expected.json's terms. */
function summarize(imported, withMedia) {
  const { messages } = imported;
  const people = messages.filter((m) => m.author !== SYSTEM_AUTHOR);
  const byAuthor = {};
  for (const m of people) byAuthor[m.author] = (byAuthor[m.author] ?? 0) + 1;

  // Wrapped reads a chat with its notices authorless (assets/workers).
  const highlights = getHighlights(
    messages.map((m) =>
      m.author === SYSTEM_AUTHOR ? { ...m, author: null } : m,
    ),
  );
  const withAttachment = people.flatMap(messageAttachments);

  return {
    messenger: imported.messenger,
    ...(imported.title !== undefined ? { title: imported.title } : {}),
    ...(imported.isGroup !== undefined ? { isGroup: imported.isGroup } : {}),
    participants: Object.keys(byAuthor).sort(),
    messages: people.length,
    systemMessages: messages.length - people.length,
    byAuthor,
    first: stamp(messages[0].date),
    last: stamp(messages[messages.length - 1].date),
    stuff: highlights.stuff,
    attachments: withAttachment.length,
    attachmentsFound: withMedia
      ? withAttachment.filter((m) =>
          findsAttachment(m.fileName, imported.mediaNames),
        ).length
      : 0,
  };
}

describe.each(cases)("$name", (fixture) => {
  const { expected } = fixture;
  const chats = expected.chats.map((chat) => ({
    ...chat,
    name: chat.summary.title ?? "the only chat",
  }));

  describe.each(Object.entries(shapesFor(fixture)))("from %s", (_, shape) => {
    it.each(chats)(
      "imports $name with its messages and attachments intact",
      async ({ summary, samples = [] }) => {
        let offered = null;
        const imported = await shape.run({
          chooseChat: async (choices) => {
            offered = choices.map((chat) => chat.title);
            return choices.find((chat) => chat.title === summary.title) ?? null;
          },
        });

        expect(offered).toEqual(expected.offered ?? null);
        expect(summarize(imported, shape.withMedia)).toEqual({
          ...summary,
          messenger: expected.messenger,
          attachmentsFound: shape.withMedia ? summary.attachmentsFound : 0,
        });

        const { messages, mediaNames } = imported;
        if (expected.messenger === "signal" && shape.withMedia) {
          const referenced = messages
            .flatMap(messageAttachments)
            .map(({ fileName }) => fileName);
          expect(mediaNames).toHaveLength(summary.attachmentsFound);
          expect(
            mediaNames.filter(
              (name) =>
                !referenced.some((file) => findsAttachment(file, [name])),
            ),
          ).toEqual([]);
        }

        for (const sample of samples) {
          expect(messages).toContainEqual(expect.objectContaining(sample));
        }

        const times = messages.map((m) => m.date.getTime());
        expect(times.every(Number.isFinite)).toBe(true);
        expect(times).toEqual([...times].sort((a, b) => a - b));
        expect(messages.map((m) => m.absolute_id)).toEqual(
          messages.map((_, i) => i),
        );
        for (const m of messages) {
          expect(typeof m.author).toBe("string");
          expect(m.author).toBe(m.author.trim());
          expect(typeof m.message).toBe("string");
          expect(typeof m.hasSeconds).toBe("boolean");
        }
        expect(analyzeMessages(messages).totalMessages).toBe(summary.messages);
      },
    );
  });
});
