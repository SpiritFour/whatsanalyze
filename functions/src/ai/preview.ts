import type { PlacedInsights } from "./insights";

/**
 * The free cloud preview for visitors without a subscription: the verdict
 * (summary, vibe, the answer to their question), what the charts need to be
 * drawn whole, and the first of the story's moments, the dynamics and the
 * topics (`tiers`). The rest of the AI's words are cut here, on the server, so
 * they never reach the browser; only some cut cards' titles, how many messages
 * they quote and when the story's moments happened go back.
 *
 * Kept free of Firebase imports so it can be tested on its own
 * (preview.test.ts).
 */

/** What a locked card may say without its body. */
export interface PreviewTeasers {
  /** `direct` and `planner`: where they stand on the texting scales. */
  people: { name: string; role: string; direct?: number; planner?: number }[];
  /** Fewer than are locked: the last ones don't even say their title. */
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

const NO_STEPS: PlacedInsights["nextSteps"] = {
  try: "",
  ask: "",
  watch: "",
  watchBadge: "none",
};

/**
 * How a list opens up: the first one or two whole, then titles only, the last
 * one or two not even that. The page locks the balance chart's rows with it.
 * Two: one whole, one title. One: its title.
 */
export function tiers<T>(list: T[]) {
  const whole = Math.min(2, Math.floor(list.length / 2));
  const hidden = Math.min(2, Math.floor(list.length / 2.5));
  return {
    whole: list.slice(0, whole),
    titled: list.slice(whole, list.length - hidden),
    hidden: list.slice(list.length - hidden),
  };
}

export function toPreview(insights: PlacedInsights): {
  insights: PlacedInsights;
  locked: PreviewLocked;
} {
  const teaser = (entry: { title: string; cites?: string[] }) => ({
    title: entry.title,
    quotes: entry.cites?.length ?? 0,
  });
  const moments = tiers(insights.timeline.moments);
  const dynamics = tiers(insights.dynamics);
  const topics = tiers(insights.topics);
  const why = insights.answerWhy ?? [];
  const steps = insights.nextSteps;
  return {
    // Named one by one, so a field added to the reading is cut by default.
    insights: {
      answer: insights.answer,
      answerShort: insights.answerShort,
      summary: insights.summary,
      vibe: insights.vibe,
      answerWhy: [],
      timeline: {
        periods: insights.timeline.periods.map((p) => ({ ...p, title: "" })),
        // Cut ones without their ID: the page has the chat, and could show
        // the message.
        moments: [
          ...moments.whole,
          ...moments.titled.map((m) => ({ ...m, cite: "" })),
          ...moments.hidden.map((m) => ({ ...m, cite: "", title: "" })),
        ],
      },
      captions: { mood: "", balance: "" },
      people: [],
      dynamics: dynamics.whole,
      topics: topics.whole,
      highlights: [],
      highlightCites: [],
      nextSteps: NO_STEPS,
    },
    locked: {
      people: insights.people.length,
      dynamics: dynamics.titled.length + dynamics.hidden.length,
      topics: topics.titled.length + topics.hidden.length,
      highlights: insights.highlights.length,
      teasers: {
        people: insights.people.map(({ name, role, direct, planner }) => ({
          name,
          role,
          direct,
          planner,
        })),
        dynamics: dynamics.titled.map(teaser),
        topics: topics.titled.map(teaser),
        highlights: insights.highlights.map(
          (_, i) => insights.highlightCites?.[i]?.length ?? 0,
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
