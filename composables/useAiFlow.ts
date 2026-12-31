import { computed } from "vue";
import { ALL_QUESTIONS } from "~/utils/ai/questions";

/**
 * The AI flow over the analyzer's results (components/ai/AiFlow.vue): open
 * while the address has ?ai=<question>. A history entry of its own, so the
 * browser's back closes it and the results are still there, where they were.
 */
export const AI_FLOW_QUERY = "ai";

/** The questions it opens with: the AI page's presets, seasonal ones and a typed one. */
const ASKS = new Set<string>([...ALL_QUESTIONS.map((q) => q.id), "custom"]);

export function useAiFlow() {
  const route = useRoute();

  /** The question it is open with, or null while closed. */
  const ask = computed(() => {
    const value = route.query[AI_FLOW_QUERY];
    return typeof value === "string" && ASKS.has(value) ? value : null;
  });

  /** Where a link opens it: this page, its place and the question. */
  const to = (question: string) => ({
    query: { ...route.query, [AI_FLOW_QUERY]: question },
    hash: route.hash,
  });

  /**
   * A question was just tapped, for "question first" (utils/questionFirst.js):
   * there the tap itself sends it. Not so for a reload or the browser's
   * forward button, which open the same address.
   */
  const tapped = useState("ai_flow_tapped", () => false);

  return { ask, to, tapped };
}
