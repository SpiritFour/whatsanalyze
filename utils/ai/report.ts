import type { AiLanguage, PlacedInsights } from "~/functions/src/ai/insights";
import type { PreviewLocked } from "~/functions/src/ai/preview";
import type { ImageCard } from "~/functions/src/ai/shareImagePrompt";

/**
 * A finished AI report: what the page shows and what a share link carries.
 * Real names are already back in, so this is only ever built in the
 * reader's browser and shared on their say-so.
 */
export interface ReadingQuote {
  author: string;
  text: string;
  /** When it was sent, in ms. */
  t: number;
}

export type BalanceKey =
  "starts" | "messages" | "questions" | "sorry" | "laughs";

/** What the charts draw (utils/ai/chartFacts.js). */
export interface ChartFacts {
  /** First and last message, in ms. */
  from: number;
  to: number;
  /** Long enough for a line over time. */
  timeline: boolean;
  mood: { from: string; laugh: number; warm: number; sorry: number }[] | null;
  /**
   * Enough lately to say what changed. Missing on readings made before it was
   * decided here: those show it.
   */
  changed?: boolean;
  /** Too few messages lately: every number is the whole chat's. */
  quiet?: boolean;
  /** Laughs a month. */
  laughs: { earlier: number; recent: number } | null;
  /** The first person's share, in percent. */
  balance:
    | { key: BalanceKey; now: number; before: number | null; whole: boolean }[]
    | null;
  score: {
    total: number;
    warmth: { score: number; pct: number };
    repair: { score: number; n: number; total: number } | null;
    balance: { score: number; row: BalanceKey } | null;
  } | null;
  /** Where each person stands, 0-100. */
  scales: {
    reply: Record<string, number | null>;
    emoji: Record<string, number>;
  } | null;
}

export interface ReadingFacts {
  people: string[];
  recentFrom: number;
  starts: {
    earlier: Record<string, number> | null;
    recent: Record<string, number> | null;
  };
  reply: Record<string, { earlier: number | null; recent: number | null }>;
  weekly: {
    /** What it counts by; a week on readings from before it could vary. */
    step?: "week" | "month" | "quarter";
    earlier: number | null;
    recent: number;
    series: number[];
  };
  /** Missing on readings from before the charts. */
  charts?: ChartFacts;
}

export interface AiReport {
  kind: "ai";
  version: 1;
  insights: PlacedInsights;
  /** The question as the reader asked it, if they asked one. */
  question: string;
  /**
   * What was asked, as the page knew it: the preset's id ("custom" for a
   * question of the reader's own, null for none), and whether the AI was
   * told who the reader is and wrote to them as "you". Whether a reading can
   * be sent to the other person rests on this (utils/ai/sendReading.js).
   * Missing on readings kept from before it was recorded.
   */
  asked?: { preset: string | null; toReader: boolean } | null;
  /**
   * The share picture (Pro), as a JPEG data URL, once the reader made one
   * and shared the reading with it (components/ai/AiShareReading.vue).
   */
  image?: string | null;
  /**
   * What the share picture is drawn from: roles in placeholders, never names
   * (utils/ai/shareImage.ts). Kept with the reading so it still works after
   * a reload. Left out of share links.
   */
  imageCard?: ImageCard | null;
  /**
   * The language it is written in (AI_LANGUAGES): the page draws it in that
   * language's direction and script whatever the page's own locale. Missing
   * on readings kept from before it was recorded.
   */
  language?: AiLanguage | null;
  /** Set on a reading sent to the other person in the chat: by whom. */
  sentBy?: { from: string } | null;
  ranOn: "local" | "cloud";
  /** Set on a free cloud preview: what the full report would add. */
  locked?: PreviewLocked | null;
  /**
   * The messages the reading cites, by ID, as the chat has them
   * (utils/ai/ask/citations.js readingQuotes): a saved reading and a share
   * link show them without the chat. Missing before readings cited.
   */
  quotes?: Record<string, ReadingQuote> | null;
  /** The messages around the story's moments (citations.js momentMessages). */
  moments?: Record<string, { at: number; messages: ReadingQuote[] }> | null;
  /** The numbers its badges and charts draw, names in (utils/ai/readingFacts.js). */
  facts?: ReadingFacts | null;
  coverage: {
    total: number;
    from: string;
    to: string;
    read: number;
    parts: number;
  } | null;
}

export const isAiReport = (value: any): value is AiReport =>
  value?.kind === "ai" &&
  value?.version === 1 &&
  typeof value?.insights?.summary === "string" &&
  Array.isArray(value?.insights?.people);
