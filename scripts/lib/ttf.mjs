/**
 * Just enough TrueType to cut a font into pieces: read its tables and
 * character map, and write a smaller font with only some of its characters,
 * or the same font with more entries in its character map.
 *
 * Used by scripts/build-pdf-script-fonts.mjs. TrueType outlines (`glyf`)
 * only, which is what jsPDF can embed; the Basic Multilingual Plane only,
 * which is what jsPDF can address (it reads text by UTF-16 code unit).
 */

const pad4 = (length) => (length + 3) & ~3;

/** The sfnt's tables by tag, and what the rest of this file needs of them. */
export function readFont(buffer) {
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.length);
  const count = view.getUint16(4);
  const tables = new Map();
  for (let i = 0; i < count; i++) {
    const record = 12 + i * 16;
    const tag = buffer.toString("latin1", record, record + 4);
    const offset = view.getUint32(record + 8);
    const length = view.getUint32(record + 12);
    tables.set(tag, buffer.subarray(offset, offset + length));
  }
  if (!tables.has("glyf")) throw new Error("not a TrueType-outline font");
  const head = tables.get("head");
  const maxp = tables.get("maxp");
  const hhea = tables.get("hhea");
  return {
    tables,
    numGlyphs: maxp.readUInt16BE(4),
    longLoca: head.readInt16BE(50) === 1,
    numberOfHMetrics: hhea.readUInt16BE(34),
    cmap: readCmap(tables.get("cmap")),
  };
}

/** Unicode code point → glyph id, from the best Unicode subtable. */
function readCmap(cmap) {
  const count = cmap.readUInt16BE(2);
  let best = null;
  for (let i = 0; i < count; i++) {
    const platform = cmap.readUInt16BE(4 + i * 8);
    const encoding = cmap.readUInt16BE(6 + i * 8);
    const offset = cmap.readUInt32BE(8 + i * 8);
    const format = cmap.readUInt16BE(offset);
    const unicode =
      platform === 0 || (platform === 3 && (encoding === 1 || encoding === 10));
    if (!unicode || (format !== 4 && format !== 12)) continue;
    if (!best || format === 12) best = { offset, format };
  }
  if (!best) throw new Error("no Unicode cmap");
  const map = new Map();
  const at = best.offset;
  if (best.format === 12) {
    const groups = cmap.readUInt32BE(at + 12);
    for (let g = 0; g < groups; g++) {
      const start = cmap.readUInt32BE(at + 16 + g * 12);
      const end = cmap.readUInt32BE(at + 20 + g * 12);
      const glyph = cmap.readUInt32BE(at + 24 + g * 12);
      for (let c = start; c <= end; c++) map.set(c, glyph + (c - start));
    }
  } else {
    const segments = cmap.readUInt16BE(at + 6) / 2;
    const ends = at + 14;
    const starts = ends + segments * 2 + 2;
    const deltas = starts + segments * 2;
    const offsets = deltas + segments * 2;
    for (let s = 0; s < segments; s++) {
      const end = cmap.readUInt16BE(ends + s * 2);
      const start = cmap.readUInt16BE(starts + s * 2);
      const delta = cmap.readInt16BE(deltas + s * 2);
      const rangeOffset = cmap.readUInt16BE(offsets + s * 2);
      for (let c = start; c <= end && c !== 0xffff; c++) {
        let glyph;
        if (rangeOffset === 0) glyph = (c + delta) & 0xffff;
        else {
          const index = offsets + s * 2 + rangeOffset + (c - start) * 2;
          glyph = cmap.readUInt16BE(index);
          if (glyph) glyph = (glyph + delta) & 0xffff;
        }
        if (glyph) map.set(c, glyph);
      }
    }
  }
  return map;
}

/**
 * A format 4 cmap (Windows Unicode BMP, also listed as Unicode) for a
 * code point → glyph map. Runs of consecutive code points with consecutive
 * glyphs share one segment.
 */
function writeCmap(map) {
  const entries = [...map]
    .filter(([c]) => c < 0xffff)
    .sort((a, b) => a[0] - b[0]);
  const segments = [];
  for (const [code, glyph] of entries) {
    const last = segments[segments.length - 1];
    if (
      last &&
      code === last.end + 1 &&
      glyph === last.glyph + (code - last.start)
    ) {
      last.end = code;
    } else {
      segments.push({ start: code, end: code, glyph });
    }
  }
  segments.push({ start: 0xffff, end: 0xffff, glyph: 0, last: true });
  const n = segments.length;
  const length = 16 + n * 8;
  const sub = Buffer.alloc(length);
  sub.writeUInt16BE(4, 0);
  sub.writeUInt16BE(length, 2);
  sub.writeUInt16BE(0, 4);
  sub.writeUInt16BE(n * 2, 6);
  const searchRange = 2 * 2 ** Math.floor(Math.log2(n));
  sub.writeUInt16BE(searchRange, 8);
  sub.writeUInt16BE(Math.log2(searchRange / 2), 10);
  sub.writeUInt16BE(n * 2 - searchRange, 12);
  segments.forEach((segment, i) => {
    sub.writeUInt16BE(segment.end, 14 + i * 2);
    sub.writeUInt16BE(segment.start, 16 + n * 2 + i * 2);
    const delta = segment.last ? 1 : (segment.glyph - segment.start) & 0xffff;
    sub.writeUInt16BE(delta, 16 + n * 4 + i * 2);
    sub.writeUInt16BE(0, 16 + n * 6 + i * 2);
  });
  if (length > 0xffff) throw new Error("cmap too long for format 4");

  const header = Buffer.alloc(4 + 2 * 8);
  header.writeUInt16BE(0, 0);
  header.writeUInt16BE(2, 2);
  // (0, 3) Unicode BMP and (3, 1) Windows Unicode BMP, one subtable.
  header.writeUInt16BE(0, 4);
  header.writeUInt16BE(3, 6);
  header.writeUInt32BE(header.length, 8);
  header.writeUInt16BE(3, 12);
  header.writeUInt16BE(1, 14);
  header.writeUInt32BE(header.length, 16);
  return Buffer.concat([header, sub]);
}

function checksum(buffer) {
  const padded = Buffer.alloc(pad4(buffer.length));
  buffer.copy(padded);
  let sum = 0;
  for (let i = 0; i < padded.length; i += 4) {
    sum = (sum + padded.readUInt32BE(i)) >>> 0;
  }
  return sum;
}

/** An sfnt from tables by tag, with checksums and head's adjustment. */
function writeFont(tables) {
  const tags = [...tables.keys()].sort();
  const count = tags.length;
  const searchRange = 16 * 2 ** Math.floor(Math.log2(count));
  const header = Buffer.alloc(12 + count * 16);
  header.writeUInt32BE(0x00010000, 0);
  header.writeUInt16BE(count, 4);
  header.writeUInt16BE(searchRange, 6);
  header.writeUInt16BE(Math.log2(searchRange / 16), 8);
  header.writeUInt16BE(count * 16 - searchRange, 10);

  const head = Buffer.from(tables.get("head"));
  head.writeUInt32BE(0, 8);
  tables.set("head", head);

  let offset = header.length;
  const bodies = [];
  tags.forEach((tag, i) => {
    const data = tables.get(tag);
    const record = 12 + i * 16;
    header.write(tag, record, 4, "latin1");
    header.writeUInt32BE(checksum(data), record + 4);
    header.writeUInt32BE(offset, record + 8);
    header.writeUInt32BE(data.length, record + 12);
    const padded = Buffer.alloc(pad4(data.length));
    data.copy(padded);
    bodies.push(padded);
    offset += padded.length;
  });
  const font = Buffer.concat([header, ...bodies]);
  const headOffset = header.readUInt32BE(12 + tags.indexOf("head") * 16 + 8);
  font.writeUInt32BE((0xb1b0afba - checksum(font)) >>> 0, headOffset + 8);
  return font;
}

/** Tables that don't depend on glyph ids, copied into a subset as they are. */
const KEPT = ["OS/2", "name", "cvt ", "fpgm", "prep", "gasp"];

/**
 * The font with only these code points: their glyphs, the glyphs those are
 * built from, and .notdef. Layout tables (GSUB, GPOS) are left out; the
 * scripts subset this way need no shaping.
 */
export function subsetFont(font, codePoints) {
  const { tables, longLoca, numberOfHMetrics } = font;
  const loca = tables.get("loca");
  const glyf = tables.get("glyf");
  const hmtx = tables.get("hmtx");
  const glyphRange = (gid) =>
    longLoca
      ? [loca.readUInt32BE(gid * 4), loca.readUInt32BE(gid * 4 + 4)]
      : [loca.readUInt16BE(gid * 2) * 2, loca.readUInt16BE(gid * 2 + 2) * 2];

  const order = [0];
  const newId = new Map([[0, 0]]);
  const add = (gid) => {
    if (newId.has(gid)) return;
    newId.set(gid, order.length);
    order.push(gid);
  };
  const map = new Map();
  for (const code of [...codePoints].sort((a, b) => a - b)) {
    const gid = font.cmap.get(code);
    if (gid === undefined || code > 0xfffe) continue;
    add(gid);
    map.set(code, gid);
  }
  // Composite glyphs: their components come along.
  const components = (gid) => {
    const [start, end] = glyphRange(gid);
    if (end <= start || glyf.readInt16BE(start) >= 0) return [];
    const found = [];
    let at = start + 10;
    for (;;) {
      const flags = glyf.readUInt16BE(at);
      found.push({ at: at + 2 - start, gid: glyf.readUInt16BE(at + 2) });
      at += 4 + (flags & 0x0001 ? 4 : 2);
      if (flags & 0x0008) at += 2;
      else if (flags & 0x0040) at += 4;
      else if (flags & 0x0080) at += 8;
      if (!(flags & 0x0020)) break;
    }
    return found;
  };
  for (let i = 0; i < order.length; i++) {
    for (const { gid } of components(order[i])) add(gid);
  }

  const glyphs = [];
  const newLoca = Buffer.alloc((order.length + 1) * 4);
  const newHmtx = Buffer.alloc(order.length * 4);
  let offset = 0;
  order.forEach((gid, index) => {
    const [start, end] = glyphRange(gid);
    const data = Buffer.from(glyf.subarray(start, end));
    for (const component of components(gid)) {
      data.writeUInt16BE(newId.get(component.gid), component.at);
    }
    newLoca.writeUInt32BE(offset, index * 4);
    const padded = Buffer.alloc(pad4(data.length));
    data.copy(padded);
    glyphs.push(padded);
    offset += padded.length;

    const metric = Math.min(gid, numberOfHMetrics - 1);
    const advance = hmtx.readUInt16BE(metric * 4);
    const lsb =
      gid < numberOfHMetrics
        ? hmtx.readInt16BE(gid * 4 + 2)
        : hmtx.readInt16BE(numberOfHMetrics * 4 + (gid - numberOfHMetrics) * 2);
    newHmtx.writeUInt16BE(advance, index * 4);
    newHmtx.writeInt16BE(lsb, index * 4 + 2);
  });
  newLoca.writeUInt32BE(offset, order.length * 4);

  const head = Buffer.from(tables.get("head"));
  head.writeInt16BE(1, 50);
  const maxp = Buffer.from(tables.get("maxp"));
  maxp.writeUInt16BE(order.length, 4);
  const hhea = Buffer.from(tables.get("hhea"));
  hhea.writeUInt16BE(order.length, 34);
  const post = Buffer.alloc(32);
  tables.get("post").copy(post, 0, 0, 32);
  post.writeUInt32BE(0x00030000, 0);

  const out = new Map();
  for (const tag of KEPT)
    if (tables.has(tag)) out.set(tag, Buffer.from(tables.get(tag)));
  const codes = [...map.keys()];
  const os2 = out.get("OS/2");
  if (os2 && codes.length) {
    os2.writeUInt16BE(Math.min(...codes), 64);
    os2.writeUInt16BE(Math.max(...codes), 66);
  }
  out.set("head", head);
  out.set("maxp", maxp);
  out.set("hhea", hhea);
  out.set("hmtx", newHmtx);
  out.set("loca", newLoca);
  out.set("glyf", Buffer.concat(glyphs));
  out.set("post", post);
  out.set(
    "cmap",
    writeCmap(new Map([...map].map(([code, gid]) => [code, newId.get(gid)]))),
  );
  return writeFont(out);
}

/**
 * The whole font, glyph ids and layout tables untouched, with a new character
 * map (Basic Multilingual Plane only): `keep` decides which of its own
 * entries stay, and with a `puaBase` every glyph is also reachable at
 * `puaBase` + its id. A shaper (HarfBuzz) turns text into glyph
 * ids; the PDF writer, which only knows characters, reaches each through its
 * private-use character.
 */
export function withGlyphCharacters(font, keep, puaBase = null) {
  if (puaBase !== null && puaBase + font.numGlyphs > 0xf8ff) {
    throw new Error("too many glyphs for the private use area");
  }
  for (const code of puaBase === null ? [] : font.cmap.keys()) {
    if (code >= puaBase && code < puaBase + font.numGlyphs) {
      throw new Error(`the font already maps U+${code.toString(16)}`);
    }
  }
  const map = new Map();
  for (const [code, gid] of font.cmap) {
    if (code <= 0xfffe && keep(code)) map.set(code, gid);
  }
  if (puaBase !== null) {
    for (let gid = 1; gid < font.numGlyphs; gid++) map.set(puaBase + gid, gid);
  }
  const out = new Map();
  for (const [tag, data] of font.tables) {
    // The font's digital signature no longer matches; nothing else changes.
    if (tag !== "DSIG") out.set(tag, Buffer.from(data));
  }
  out.set("cmap", writeCmap(map));
  return writeFont(out);
}
