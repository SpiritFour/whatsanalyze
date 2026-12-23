import { ref } from "vue";
import { storeToRefs } from "pinia";
import { sendFile } from "~/assets/workers";
import { analyticsWrapped } from "~/composables/useAnalytics";
import { useStatsStore } from "~/stores/wrapped/stats";
import { SAMPLE_CHAT_URL } from "~/utils/ai/sample";
import { rememberWrappedChat } from "~/utils/wrapped/picture";
import type { AiCardKind } from "~/utils/wrapped/aiCards";
import { loadSampleSlides, openSampleAt } from "~/utils/wrapped/aiSampleSlides";

/**
 * The sample chat's story (Emma and Leo, made up from start to finish), for
 * the upload box and for the results page with no chat. It is nobody's
 * upload: it is not saved on the device, and it does not spend the day's
 * free analysis.
 */
export function useWrappedSample() {
  const statsStore = useStatsStore();
  const { result, isLoading, isSample } = storeToRefs(statsStore);
  const sampleFailed = ref(false);
  const { t, locale } = useI18n();
  // The AI cards aren't for everyone yet (nuxt.config.js).
  const { wrappedAi } = useRuntimeConfig().public;

  /**
   * Puts the story in the store. False if it didn't open. `card`: the AI's
   * card that was tapped, for the story to open on.
   */
  async function loadSample(
    from: "button" | "cards",
    card?: AiCardKind,
  ): Promise<boolean> {
    if (isLoading.value) return false;
    sampleFailed.value = false;
    statsStore.$reset();
    isLoading.value = true;
    analyticsWrapped.sampleOpened(from);
    rememberWrappedChat(null);
    try {
      const response = await fetch(SAMPLE_CHAT_URL);
      if (!response.ok) throw new Error(`sample_http_${response.status}`);
      const file = new File([await response.text()], "sample-chat.txt", {
        type: "text/plain",
      });
      const [story] = await Promise.all([
        sendFile(file),
        wrappedAi ? loadSampleSlides(locale.value, t) : null,
      ]);
      if (!story) throw new Error("sample_empty");
      // First, so the story never shows as the reader's own.
      isSample.value = true;
      openSampleAt(card);
      result.value = story;
      return true;
    } catch (err) {
      console.error("Failed to open the sample story:", err);
      sampleFailed.value = true;
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  return { loadSample, sampleFailed };
}
