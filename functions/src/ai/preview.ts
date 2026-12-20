import type { Badge, ChatInsights } from "./insights";

/**
 * The free cloud preview for visitors without a subscription: the verdict
 * (summary, vibe, the answer to their question) plus a taste of each section,
 * enough to feel real. The rest is cut here, on the server, so it never
 * reaches the browser; only how much was cut, and the cut cards' titles and
 * quote counts, go back, so the page can show that many locked cards.
 *
 * Kept free of Firebase imports so it can be tested on its own
 * (preview.test.ts).
 */

/** How many of each section the preview keeps. */
export const PREVIEW_KEEP = {
  people: 1,
  dynamics: 2,
  topics: 1,
  highlights: 1,
};

/**
 * What a locked card may say without its body: its title and how many
 * messages it quotes. The page shows these or blurred filler, by the
 * visitor's group in the preview test (utils/ai/previewTest.js).
 */
export interface PreviewTeasers {
  people: { name: string; role: string }[];
  dynamics: { title: string; quotes: number }[];
  topics: { title: string; quotes: number }[];
  highlights: number[];
  /** The answer's reasons: how many, and how many messages they quote. */
  why: { points: number; quotes: number } | null;
  /** The reading has "What to do with this". */
  steps: boolean;
}

export interface PreviewLocked {
  people: number;
  topics: number;
  dynamics: number;
  highlights: number;
  /** Missing on previews from before they were sent. */
  teasers?: PreviewTeasers;
}

const NO_STEPS: ChatInsights["nextSteps"] = {
  try: "",
  ask: "",
  watch: "",
  watchBadge: "none",
};

/**
 * The free preview: the kept cards without their quotes or badges, and the
 * answer without its reasons. The proof and the next steps are the full
 * reading's, but for one sample, so a preview shows what proof looks like:
 * the kept dynamic whose badge changed most (`notable`, counted by the page,
 * biggest change first), else the first kept dynamic's first quote.
 */
export function toPreview(
  insights: ChatInsights,
  notable: Badge[] = [],
): {
  insights: ChatInsights;
  locked: PreviewLocked;
} {
  const { people, dynamics, topics, highlights } = PREVIEW_KEEP;
  const quotes = (entry: { cites?: string[] }) => entry.cites?.length ?? 0;
  const uncited = <T extends { cites?: string[] }>(list: T[]) =>
    list.map((entry) => ({ ...entry, cites: [] }));
  const teaser = (entry: { title: string; cites?: string[] }) => ({
    title: entry.title,
    quotes: quotes(entry),
  });
  const kept = insights.dynamics.slice(0, dynamics);
  // A client's `notable` only picks which kept badge shows: nothing more.
  const rank = (d: { badge?: Badge }) =>
    d.badge && d.badge !== "none" && notable.includes(d.badge)
      ? notable.indexOf(d.badge)
      : Infinity;
  const best = Math.min(...kept.map(rank));
  const badged = best < Infinity ? kept.findIndex((d) => rank(d) === best) : -1;
  const quoted = badged < 0 ? kept.findIndex((d) => quotes(d) > 0) : -1;
  const why = insights.answerWhy ?? [];
  const steps = insights.nextSteps;
  return {
    insights: {
      ...insights,
      answerWhy: [],
      people: insights.people.slice(0, people),
      // No badges either: the numbers are the full reading's proof too.
      dynamics: kept.map((d, i) => ({
        ...d,
        badge: i === badged ? d.badge : ("none" as const),
        cites: i === quoted ? d.cites!.slice(0, 1) : [],
      })),
      topics: uncited(insights.topics.slice(0, topics)),
      highlights: insights.highlights.slice(0, highlights),
      highlightCites: insights.highlights.slice(0, highlights).map(() => []),
      nextSteps: NO_STEPS,
    },
    locked: {
      people: Math.max(0, insights.people.length - people),
      dynamics: Math.max(0, insights.dynamics.length - dynamics),
      topics: Math.max(0, insights.topics.length - topics),
      highlights: Math.max(0, insights.highlights.length - highlights),
      teasers: {
        people: insights.people
          .slice(people)
          .map((p) => ({ name: p.name, role: p.role })),
        dynamics: insights.dynamics.slice(dynamics).map(teaser),
        topics: insights.topics.slice(topics).map(teaser),
        highlights: insights.highlights
          .slice(highlights)
          .map(
            (_, i) => insights.highlightCites?.[highlights + i]?.length ?? 0,
          ),
        why: why.length
          ? {
              points: why.length,
              quotes: new Set(why.flatMap((w) => w.cites ?? [])).size,
            }
          : null,
        steps: !!(steps?.try || steps?.ask || steps?.watch),
      },
    },
  };
}

/**
 * The visitor's IP: the last X-Forwarded-For hop, the one Google's front end
 * appends (earlier hops are whatever the caller sent, so they'd let anyone
 * reset the per-IP cap), else the socket's. Only ever stored hashed.
 */
export function clientIp(
  forwardedFor: string | string[] | undefined,
  fallback: string | undefined,
): string {
  const header = Array.isArray(forwardedFor)
    ? forwardedFor[forwardedFor.length - 1]
    : forwardedFor;
  return header?.split(",").pop()?.trim() || fallback || "unknown";
}

/**
 * A free coach reply reads what a free preview reads (`max`), no more. The page
 * already sends that much; this holds for a client that doesn't. The
 * question's own excerpts are kept first, up to half of it, then as much
 * of the newest of the sample as still fits.
 */
export function capToPreview(
  transcript: string,
  excerpts: string | undefined,
  max: number,
): { transcript: string; excerpts?: string } {
  const kept = (excerpts ?? "").slice(0, Math.floor(max / 2));
  return {
    transcript: transcript.slice(-(max - kept.length)),
    excerpts: kept || undefined,
  };
}
