import { defineStore } from "pinia";
import type { ParserResult } from "~/utils/wrapped/parsing";

interface StatsStoreData {
  result: ParserResult | undefined;
  isLoading: boolean;
  /** The story of the made-up sample chat, not of the visitor's own. */
  isSample: boolean;
  /**
   * Which person in the chat the reader is, so the story can say "you":
   * a name from the chat, or null when they skipped or weren't asked.
   */
  me: string | null;
  /** The reader answered "Which one is you?" for this story (or skipped it). */
  meAnswered: boolean;
}

export const useStatsStore = defineStore("stats", {
  state: (): StatsStoreData => ({
    result: undefined,
    isLoading: false,
    isSample: false,
    me: null,
    meAnswered: false,
  }),
  getters: {
    getResult(state: StatsStoreData) {
      return state.result;
    },
    getAuthors(state: StatsStoreData) {
      return Object.keys(state.result?.getMostUsedEmojis.authors ?? {});
    },
  },
  persist: {
    storage: piniaPluginPersistedstate.sessionStorage(),
  },
});
