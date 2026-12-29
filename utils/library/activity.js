import { hashText } from "./identity";

/**
 * "Everything so far": what a saved chat has gathered, as one list for the
 * hub (pages/chats.vue), newest first. Built from what is stored already: the
 * chat record's uploads and Wrapped years, and its artifacts.
 *
 * A new kind of artifact gets its line here, in `fromArtifact`; a tool that
 * records what it made (recordActivity) only needs its name in `TOOLS`.
 */

/** A reading's key as coach conversations and share pictures carry it (`ref`). */
const readingRef = (artifact) =>
  hashText(artifact.data?.report?.insights?.summary);

/** The tools that record what they made (recordActivity in ./artifacts). */
const TOOLS = [
  "pdf",
  "court",
  "visa",
  "voice",
  "wrapped",
  "reply",
  "texting-first",
  "losing-interest",
];
const dateOrNull = (value) => (Number.isFinite(value) ? value : null);

function fromArtifact(artifact, readingByRef) {
  const base = { id: artifact.id, at: artifact.createdAt ?? null };
  const data = artifact.data ?? {};
  switch (artifact.kind) {
    case "ai-reading":
      if (!data.report) return null;
      return {
        ...base,
        kind: "reading",
        readingId: artifact.id,
        question: data.report.question || null,
        ranOn:
          data.report.ranOn === "local"
            ? "local"
            : data.report.locked
              ? "preview"
              : "cloud",
      };
    case "coach": {
      const asked = (Array.isArray(data.turns) ? data.turns : [])
        .map((turn) => turn?.shown)
        .filter((shown) => typeof shown === "string" && shown);
      if (!asked.length) return null;
      return {
        ...base,
        // A conversation goes on: its place is where it was last added to.
        at: artifact.updatedAt ?? base.at,
        kind: "coach",
        readingId: readingByRef.get(artifact.ref) ?? null,
        question: asked[0],
        questions: asked.length,
      };
    }
    case "share-picture":
      return {
        ...base,
        kind: "picture",
        readingId: readingByRef.get(artifact.ref) ?? null,
        caption: typeof data.caption === "string" ? data.caption : null,
      };
    case "activity":
      if (!TOOLS.includes(data.tool)) return null;
      return {
        ...base,
        // Made again, it is the same line: its place is the last time.
        at: artifact.updatedAt ?? base.at,
        kind: data.tool,
        full: data.version === "full",
        firstDate: dateOrNull(data.firstDate),
        lastDate: dateOrNull(data.lastDate),
        year: dateOrNull(data.year),
      };
    default:
      return null;
  }
}

/** A saved chat's record and artifacts, as the hub's list of what was done. */
export function chatActivity(chat, artifacts = []) {
  const readingByRef = new Map(
    artifacts
      .filter((artifact) => artifact?.kind === "ai-reading")
      .map((artifact) => [readingRef(artifact), artifact.id]),
  );
  const made = artifacts
    .map((artifact) => fromArtifact(artifact, readingByRef))
    .filter(Boolean);
  const dated = new Set(
    made.filter((item) => item.kind === "wrapped").map((item) => item.year),
  );
  const items = [
    ...(chat.sources ?? []).map((source, index) => ({
      id: `upload-${index}`,
      kind: "upload",
      at: source.importedAt ?? null,
      first: index === 0,
      messages: source.messages ?? 0,
      firstDate: source.firstDate ?? null,
      lastDate: source.lastDate ?? null,
    })),
    ...made,
    // A year unwrapped before Wrapped recorded when: no date, so it sorts last.
    ...(chat.wrappedYears ?? [])
      .filter((year) => !dated.has(year))
      .map((year) => ({
        id: `wrapped-${year}`,
        kind: "wrapped",
        at: null,
        year,
      })),
  ];
  return items.sort((a, b) => (b.at ?? 0) - (a.at ?? 0));
}

/** How many of each kind, for a chat's chips. */
export function activityCounts(items) {
  const counts = { readings: 0, questions: 0, pictures: 0, pdfs: 0 };
  for (const item of items) {
    if (item.kind === "reading") counts.readings += 1;
    if (item.kind === "coach") counts.questions += item.questions;
    if (item.kind === "picture") counts.pictures += 1;
    if (["pdf", "court", "visa"].includes(item.kind)) counts.pdfs += 1;
  }
  return counts;
}

/**
 * Items (newest first) in runs of one local day each. Items without a date
 * come last, under `day: null`.
 */
export function groupByDay(items) {
  const groups = [];
  for (const item of items) {
    const day =
      item.at === null ? null : new Date(item.at).setHours(0, 0, 0, 0);
    const last = groups.at(-1);
    if (last && last.day === day) last.items.push(item);
    else groups.push({ day, items: [item] });
  }
  return groups;
}
