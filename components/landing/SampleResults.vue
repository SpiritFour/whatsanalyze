<template>
  <!-- The results as a visitor gets them, on the sample chat: the same two
       tabs, each cut short with a button for the rest. The AI tab is open
       first; the statistics load once theirs is. -->
  <div class="sample-results">
    <ChartsResultsTabs
      :model-value="tab"
      prefix="sample"
      @update:model-value="openTab"
    />
    <div
      v-show="tab === 'ai'"
      id="sample-panel-ai"
      role="tabpanel"
      aria-labelledby="sample-tab-ai"
    >
      <h2 class="sample-results__title">{{ t("aiExamples.title") }}</h2>
      <p class="sample-results__text">
        <u>{{ t("aiExamples.where") }}</u
        ><br />
        {{ t("aiExamples.text") }}
      </p>
      <AiExamples
        @own-chat="emit('ownChat', $event)"
        @picked="emit('picked', $event)"
      />
    </div>
    <div
      v-show="tab === 'statistics'"
      id="sample-panel-statistics"
      role="tabpanel"
      aria-labelledby="sample-tab-statistics"
    >
      <h2 class="sample-results__title">{{ t("homeLanding.previewTitle") }}</h2>
      <p class="sample-results__text">
        <u>{{ t("homeLanding.previewFree") }}</u
        ><br />
        {{ t("homeLanding.previewText") }}
      </p>
      <div class="sample-results__charts">
        <AiCutPreview
          name="sample-charts"
          :label="t('aiExamples.openCharts')"
          :ready="drawn"
          data-testid="sample-charts"
          :aria-busy="!drawn && !failed"
          @open="track('example_open')"
        >
          <template #head>
            <p class="sample-results__chat">
              <span class="mono-label">{{ t("aiExamples.sample") }}</span>
              <strong>Emma & Leo</strong>
            </p>
          </template>
          <p v-if="failed" role="alert">
            {{ t("toolDropzone.sampleFailed") }}
          </p>
          <LazyChartsResults
            v-if="chat"
            :chat="chat"
            shared
            preview
            @rendered="drawn = true"
          />
          <div
            v-if="!drawn && !failed"
            class="sample-results__loading"
            aria-hidden="true"
          >
            <span v-for="n in 4" :key="n"></span>
          </div>
        </AiCutPreview>
        <p class="sample-results__note">
          <u>{{ t("homeLanding.previewFree") }}</u
          ><br />
          {{ t("homeLanding.previewText") }}
        </p>
        <button
          type="button"
          class="sample-results__own"
          data-testid="sample-charts-own"
          @click="ownChat"
        >
          {{ t("toolsAi.sampleOwnChat") }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { markRaw, ref, shallowRef } from "vue";
import type { ResultsTab } from "~/components/charts/ResultsTabs.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { SAMPLE_CHAT_URL } from "~/utils/ai/sample";

const emit = defineEmits<{
  /** Their own chat, with this question; without one, for its statistics. */
  ownChat: [question?: string];
  /** Another tab is open, or another example picked in the AI's. */
  tab: [tab: ResultsTab];
  picked: [question: string];
}>();
const { t } = useI18n();

const tab = ref<ResultsTab>("ai");
const chat = shallowRef<object | null>(null);
/** The charts are on screen. */
const drawn = ref(false);
const failed = ref(false);
let loading = false;

const track = (type: "example_open" | "own_chat") =>
  analyticsTools.ctaClick("ai_examples", type, null, "statistics");

function openTab(id: ResultsTab) {
  tab.value = id;
  emit("tab", id);
  analyticsTools.ctaClick(
    "ai_examples",
    id === "ai" ? "tab_ai" : "tab_statistics",
  );
  if (id === "statistics") void load();
}

/** The sample, parsed and counted as an upload is, only once it is asked for. */
async function load() {
  if (chat.value || loading) return;
  loading = true;
  failed.value = false;
  try {
    const [response, { parseChatFile }, { Chat }] = await Promise.all([
      fetch(SAMPLE_CHAT_URL),
      import("~/composables/useChatTool"),
      import("~/utils/transformChatData"),
    ]);
    if (!response.ok) throw new Error(`sample_http_${response.status}`);
    const { messages } = await parseChatFile(await response.text());
    chat.value = markRaw(new Chat(messages));
  } catch (error) {
    // Opening the tab again tries again.
    console.error("Could not show the sample's statistics:", error);
    failed.value = true;
  } finally {
    loading = false;
  }
}

function ownChat() {
  track("own_chat");
  emit("ownChat");
}
</script>

<style scoped lang="scss">
.sample-results {
  &__title {
    font-size: clamp(1.6rem, 3.5vw, 2.4rem);
    font-weight: 700;
    line-height: 1.15;
    text-wrap: balance;
  }

  &__text {
    max-width: 44rem;
    margin: 0.5rem auto 0;
    font-size: clamp(1.05rem, 2vw, 1.2rem);
    line-height: 1.55;
    color: var(--landing-muted);
  }

  &__charts {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    gap: 1.25rem;
    margin-top: 2rem;
  }

  &__chat {
    display: grid;
    gap: 0.2rem;
    margin-bottom: 1rem;
    font-size: 1.1rem;

    @media (max-width: 599px) {
      padding-inline: 0.5rem;
    }

    .mono-label {
      font-size: 0.74rem;
      color: rgba(29, 29, 31, 0.68);
    }
  }

  &__loading {
    display: grid;
    gap: 1rem;

    span {
      height: 150px;
      border-radius: 16px;
      background: rgba(29, 29, 31, 0.06);
    }
  }

  u {
    text-underline-offset: 0.2em;
  }

  // As under the AI tab's reading (AiExamples).
  &__note {
    max-width: 44rem;
    font-size: 0.92rem;
    line-height: 1.5;
    color: rgba(29, 29, 31, 0.68);
  }

  &__own {
    min-height: 48px;
    padding: 0.8rem 2rem;
    border-radius: 100px;
    background: $c-blue-accent-dark;
    color: #fff;
    font-size: 1.05rem;
    font-weight: 600;
    cursor: pointer;
  }
}
</style>
