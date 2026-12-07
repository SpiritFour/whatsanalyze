/**
 * The chat text inside a WhatsApp export zip, read without loading the
 * archive. An export with its media runs to gigabytes, and reading all of it
 * into one ArrayBuffer (what JSZip needs) fails at once on phones: the story
 * never opened for exactly the chats with the most to tell. Here only the
 * archive's directory and the chat's own entry are read, as slices of the
 * file, and the entry is inflated as a stream.
 *
 * Returns null where that can't be done (no DecompressionStream, an entry
 * stored in some other way); callers then fall back to JSZip.
 */

import { pickChatFile } from "~/utils/messengers";

const EOCD = 0x06054b50;
const ZIP64_LOCATOR = 0x07064b50;
const ZIP64_EOCD = 0x06064b50;
const CENTRAL_ENTRY = 0x02014b50;
const LOCAL_ENTRY = 0x04034b50;
const MAX_U16 = 0xffff;
const MAX_U32 = 0xffffffff;

interface Entry {
  name: string;
  method: number;
  compressedSize: number;
  localOffset: number;
}

const bytesOf = async (blob: Blob, start: number, end: number) =>
  new DataView(await blob.slice(start, end).arrayBuffer());

const u64 = (view: DataView, at: number) =>
  view.getUint32(at, true) + view.getUint32(at + 4, true) * 2 ** 32;

/** The end-of-directory record: within the last 64 KiB, after the comment. */
async function findDirectory(file: Blob) {
  const tailStart = Math.max(0, file.size - (MAX_U16 + 22));
  const tail = await bytesOf(file, tailStart, file.size);
  let at = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--) {
    if (tail.getUint32(i, true) === EOCD) {
      at = i;
      break;
    }
  }
  if (at < 0) return null;

  let count = tail.getUint16(at + 10, true);
  let size = tail.getUint32(at + 12, true);
  let offset = tail.getUint32(at + 16, true);

  // Past 4 GB or 65535 files the real numbers sit in a Zip64 record.
  if (count === MAX_U16 || size === MAX_U32 || offset === MAX_U32) {
    const locatorAt = at - 20;
    if (locatorAt < 0 || tail.getUint32(locatorAt, true) !== ZIP64_LOCATOR) {
      return null;
    }
    const recordOffset = u64(tail, locatorAt + 8);
    const record = await bytesOf(file, recordOffset, recordOffset + 56);
    if (record.getUint32(0, true) !== ZIP64_EOCD) return null;
    count = u64(record, 32);
    size = u64(record, 40);
    offset = u64(record, 48);
  }
  return { count, size, offset };
}

async function listEntries(file: Blob): Promise<Entry[] | null> {
  const directory = await findDirectory(file);
  if (!directory) return null;
  const view = await bytesOf(
    file,
    directory.offset,
    directory.offset + directory.size,
  );
  const decoder = new TextDecoder();
  const entries: Entry[] = [];
  let at = 0;
  for (let n = 0; n < directory.count; n++) {
    if (at + 46 > view.byteLength) break;
    if (view.getUint32(at, true) !== CENTRAL_ENTRY) return null;
    const method = view.getUint16(at + 10, true);
    let compressedSize = view.getUint32(at + 20, true);
    const uncompressedSize = view.getUint32(at + 24, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    let localOffset = view.getUint32(at + 42, true);
    const name = decoder.decode(
      new Uint8Array(view.buffer, view.byteOffset + at + 46, nameLength),
    );

    // Zip64 sizes and offsets, in this order, for each field that overflowed.
    let extra = at + 46 + nameLength;
    const extraEnd = extra + extraLength;
    while (extra + 4 <= extraEnd) {
      const id = view.getUint16(extra, true);
      const length = view.getUint16(extra + 2, true);
      if (id === 0x0001) {
        let field = extra + 4;
        if (uncompressedSize === MAX_U32) field += 8;
        if (compressedSize === MAX_U32) {
          compressedSize = u64(view, field);
          field += 8;
        }
        if (localOffset === MAX_U32) localOffset = u64(view, field);
      }
      extra += 4 + length;
    }

    entries.push({ name, method, compressedSize, localOffset });
    at = extraEnd + commentLength;
  }
  return entries;
}

/** The export's chat, picked as everywhere else (utils/messengers). */
function pickChat(entries: Entry[]): Entry | undefined {
  const name = pickChatFile(entries.map((e) => e.name));
  return entries.find((e) => e.name === name);
}

/** The names of the files in a zip, read from its directory alone. */
export async function listZipEntryNames(file: Blob): Promise<string[] | null> {
  const entries = await listEntries(file);
  return entries ? entries.map((e) => e.name) : null;
}

/** Read the directory once and attach readers that only slice their own entry. */
export async function openZipEntries(file: Blob) {
  const entries = await listEntries(file);
  return (
    entries?.map((entry) => {
      const read = async () => {
        if (entry.method !== 0 && entry.method !== 8)
          throw new Error("unsupported_zip_compression");
        const local = await bytesOf(
          file,
          entry.localOffset,
          entry.localOffset + 30,
        );
        if (
          local.byteLength !== 30 ||
          local.getUint32(0, true) !== LOCAL_ENTRY ||
          local.getUint16(6, true) & 1
        )
          throw new Error("unreadable_zip_entry");
        const start =
          entry.localOffset +
          30 +
          local.getUint16(26, true) +
          local.getUint16(28, true);
        const end = start + entry.compressedSize;
        if (end > file.size) throw new Error("unreadable_zip_entry");
        const data = file.slice(start, end);
        if (entry.method === 0) return new Uint8Array(await data.arrayBuffer());
        let decoder: DecompressionStream | undefined;
        try {
          decoder = new DecompressionStream("deflate-raw");
        } catch {
          const { inflateRaw } = await import("pako");
          return inflateRaw(new Uint8Array(await data.arrayBuffer()));
        }
        return new Uint8Array(
          await new Response(data.stream().pipeThrough(decoder)).arrayBuffer(),
        );
      };
      return {
        name: entry.name,
        read,
        async text() {
          return new TextDecoder().decode(await read());
        },
      };
    }) ?? null
  );
}

export async function readZipChatText(file: Blob): Promise<string | null> {
  if (typeof DecompressionStream === "undefined") return null;
  const entries = await listEntries(file);
  if (!entries) return null;
  const chat = pickChat(entries);
  if (!chat) throw new Error("No chat export found in the ZIP.");
  if (chat.method !== 0 && chat.method !== 8) return null;

  const local = await bytesOf(file, chat.localOffset, chat.localOffset + 30);
  if (local.getUint32(0, true) !== LOCAL_ENTRY) return null;
  const dataStart =
    chat.localOffset +
    30 +
    local.getUint16(26, true) +
    local.getUint16(28, true);
  const data = file.slice(dataStart, dataStart + chat.compressedSize);

  const stream =
    chat.method === 8
      ? data.stream().pipeThrough(new DecompressionStream("deflate-raw"))
      : data.stream();
  return await new Response(stream).text();
}
