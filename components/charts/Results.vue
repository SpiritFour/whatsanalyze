<template>
  <div v-if="chat" class="wa-scope">
    <!-- A share link has the statistics only. -->
    <ChartsResultsTabs
      v-if="hasAi"
      :model-value="tab"
      prefix="results"
      @update:model-value="openTab"
    />

    <!-- Where the card's and the lenses' questions open, over the results -->
    <AiFlow
      v-if="hasAi"
      :chat-data="chatData"
      :me="chat.me"
      @own-chat="$emit('own-chat')"
    />

    <div
      v-if="aiMounted"
      v-show="tab === 'ai'"
      id="results-panel-ai"
      role="tabpanel"
      aria-labelledby="results-tab-ai"
    >
      <AiChatAnalyzer
        :key="chatKey"
        embedded
        inline
        :ask="ask"
        :chat="chatData"
        :reader="chat.me"
        @busy="aiBusy = $event"
        @close="showStatistics"
        @own-chat="$emit(sample ? 'own-chat' : 'another-chat')"
      />
    </div>

    <div
      v-show="tab === 'statistics'"
      id="results-panel-statistics"
      :role="hasAi ? 'tabpanel' : undefined"
      :aria-labelledby="hasAi ? 'results-tab-statistics' : undefined"
    >
      <div
        id="download-graphs"
        class="mx-auto flex max-w-[1080px] flex-col gap-6 md:gap-8"
      >
        <!-- Above the title: their question and its graphic fit on a phone's
           first screen. -->
        <AiMyQuestionsCard
          v-if="myQuestions"
          :questions="myQuestions"
          :chat="chat"
          :chat-data="chatData"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
          @own-chat="$emit('own-chat')"
        />
        <!-- Wraps because on a narrow phone the title and the download button
           do not fit on one line, and without this the button is pushed off
           the right edge of the screen. -->
        <div
          v-if="!preview"
          class="flex flex-wrap items-center justify-between gap-4"
        >
          <div class="text-4xl font-bold">
            {{
              $t(
                sample
                  ? "homeLanding.sampleResultsTitle"
                  : "homeLanding.resultsTitle",
              )
            }}
          </div>

          <div
            class="flex flex-wrap items-center gap-3"
            data-html2canvas-ignore
          >
            <DownloadPopup
              :chat="chat"
              is-simple
              remove-height-in-html2-canvas
            />
          </div>
        </div>

        <!-- Right under the title: this card is the way to the AI from here,
           and under every chart it was easy to miss. -->
        <!-- Not lazy: arriving a moment after the charts, it pushed them down. -->
        <AiAskAiCard
          v-if="hasAi && !questionFirst.on.value"
          :chat-data="chatData"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
        />
        <ChartsCard
          :title="$t('chatTimeline')"
          :subtitle="$t('messagesPerDay')"
        >
          <Share
            id="chat-timeline"
            :title="$t('messagesPerDay')"
            :subtitle="$t('chatTimeline')"
          >
            <div class="h-[280px] md:h-[360px]">
              <ChartsLineChart :chartdata="chat" />
            </div>
          </Share>
        </ChartsCard>

        <!-- "Question first", but none was picked: after the first graphic. -->
        <AiAskAiCard
          v-if="hasAi && questionFirst.on.value && !myQuestions"
          :chat-data="chatData"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
        />

        <ChartsTextStats :chat="chat" />

        <HighlightsSection :chat="chat" :exclude="['overview']" />

        <!-- The situation pages' answers, worked out from this chat. -->
        <LazyChartsResultsLenses
          v-if="!shared && chat?.chatObject"
          :chat-data="chatData"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
        />

        <ChartsCard title="Fun Facts">
          <Share id="fun-facts" title="Fun Facts">
            <!-- No html2canvas-ignore here: the fun facts belong in the
               downloaded summary image like every other card. -->
            <ChartsFunFacts :chartdata="chat" />
          </Share>
        </ChartsCard>

        <!-- Regrouping participants recounts every message, and a shared
           analysis has none to recount. -->
        <GroupOthers
          v-if="!shared"
          :chat-object="chat"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
        />

        <div class="grid gap-6 md:grid-cols-2 md:gap-8">
          <ChartsCard
            :title="$t('person')"
            :subtitle="`${$t('messagesPer')} ${$t('person')}`"
          >
            <Share
              id="messages-per-person"
              :title="`${$t('messagesPer')} ${$t('person')}`"
            >
              <div class="mx-auto max-w-[360px]">
                <ChartsDonughtChart
                  :chartdata="chat"
                  :center-label="$t('messages')"
                />
              </div>
            </Share>
          </ChartsCard>

          <ChartsCard
            :title="$t('timeOfDay')"
            :subtitle="`${$t('messagesPer')} ${$t('hour')}`"
          >
            <Share
              id="messages-per-time-of-day"
              :title="`${$t('messagesPer')} ${$t('hour')}`"
            >
              <div class="h-[300px]">
                <ChartsBarChart :chartdata="chat" data-grouping="hourly" />
              </div>
            </Share>
          </ChartsCard>
        </div>

        <div class="grid gap-6 md:grid-cols-2 md:gap-8">
          <ChartsCard
            :title="$t('month')"
            :subtitle="`${$t('messagesPer')} ${$t('month')}`"
          >
            <Share
              id="radar-month"
              :title="`${$t('messagesPer')} ${$t('month')}`"
            >
              <div class="mx-auto max-w-[420px]">
                <ChartsRadarChart :chartdata="chat" data-grouping="weekly" />
              </div>
            </Share>
          </ChartsCard>

          <ChartsCard
            :title="$t('weekday')"
            :subtitle="`${$t('messagesPer')} ${$t('weekday')}`"
          >
            <Share
              id="radar-day"
              :title="`${$t('messagesPer')} ${$t('weekday')}`"
            >
              <div class="mx-auto max-w-[420px]">
                <ChartsRadarChart :chartdata="chat" data-grouping="daily" />
              </div>
            </Share>
          </ChartsCard>
        </div>

        <ChartsCard :title="$t('wordCloud')">
          <Share id="wordcloud" :title="$t('wordCloud')">
            <ChartsWordCloud :chartdata="chat" class="h-[320px]" />
          </Share>
        </ChartsCard>

        <ChartsCard title="Emojis">
          <Share id="emojicloud" title="Emojis">
            <ChartsEmojiCloud :chartdata="chat" class="h-[260px]" />
          </Share>
        </ChartsCard>

        <DownloadPopup
          v-if="!preview"
          :chat="chat"
          :hide-pdf-link="shared"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
          :is-valid-subscription="isValidSubscription"
        >
          <!-- Off when this analysis arrived through a link: the reader is
             looking at someone else's results and has no business passing
             them on. -->
          <template v-if="!shared" #secondary>
            <div
              class="border-0 border-t border-solid border-[rgba(29,29,31,0.08)] pt-6"
            >
              <p class="m-0 text-base font-bold text-wa-ink">
                {{ $t("shareLinkCtaTitle") }}
              </p>
              <p class="m-0 mb-5 mt-1 text-sm text-wa-ink-muted">
                {{ $t("shareLinkCtaSubtitle") }}
              </p>
              <ShareLinkButton :chat="chat" />
            </div>
          </template>
        </DownloadPopup>

        <!-- The chat itself and the PDF built from it. A share link carries the
           charts only, so there is nothing here to show. -->
        <ChatVisualization
          v-if="!shared"
          data-html2canvas-ignore
          remove-height-in-html2-canvas
          :chat="chat"
          :attachments="attachments"
          :source="source"
          :results="this"
          :is-valid-subscription="isValidSubscription"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { defineAsyncComponent } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useAiFlow } from "~/composables/useAiFlow";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import { nextPaint } from "~/utils/nextPaint";
import { SAMPLE_CHAT_NAME } from "~/utils/ai/sample";

export default {
  components: {
    // The AI page itself, only fetched once its tab is opened.
    AiChatAnalyzer: defineAsyncComponent(
      () => import("~/pages/tools/ai-chat-analyzer.vue"),
    ),
  },
  provide() {
    return { chartsToLookAt: this.preview };
  },
  props: {
    chat: { type: Object, default: null },
    attachments: { type: Array, default: () => [] },
    source: { type: Object, default: null },
    sourceName: { type: String, default: undefined },
    messenger: { type: String, default: undefined },
    sample: { type: Boolean, default: false },
    isValidSubscription: { type: Boolean, default: false },
    /**
     * This analysis came from a share link: charts only, with no messages
     * behind them. Everything that needs the chat itself is left out.
     */
    shared: { type: Boolean, default: false },
    /**
     * The sample on the home page, with `shared`: its charts to look at, with
     * nothing to download or share.
     */
    preview: { type: Boolean, default: false },
    /** The question the AI tab opens with; without one, the statistics do. */
    ask: { type: String, default: undefined },
  },
  /**
   * "rendered": the charts for this chat are on screen. A long chat takes
   * seconds to lay out, and the page shows a placeholder until this.
   * "own-chat": the sample makes way for the visitor's own. "another-chat":
   * the next one, after a reading of their own in the AI tab.
   */
  emits: ["rendered", "own-chat", "another-chat"],
  setup() {
    return { aiFlow: useAiFlow(), questionFirst: useQuestionFirst() };
  },
  data() {
    return {
      tab: this.ask && !this.shared ? "ai" : "statistics",
      /** The AI tab was opened for this chat. */
      aiOpened: !!this.ask && !this.shared,
      /** A reading is being made in the AI tab. */
      aiBusy: false,
      /** Another chat starts the AI tab afresh. */
      chatKey: 0,
    };
  },
  computed: {
    hasAi() {
      return !this.shared && !!this.chat?.chatObject;
    },
    /**
     * Kept while the statistics are shown, so nothing typed or running is
     * lost. A question answered in the flow over the results ends it: opened
     * again, the tab has that reading too.
     */
    aiMounted() {
      return (
        this.hasAi && this.aiOpened && (!this.aiFlow.ask.value || this.aiBusy)
      );
    },
    /**
     * What the reader asked before uploading this chat, in place of the
     * ready-made questions.
     */
    myQuestions() {
      if (!this.hasAi) return null;
      return this.questionFirst.forChat(this.chat.chatObject);
    },
    chatData() {
      return {
        messages: this.chat.chatObject,
        attachments: this.attachments,
        source: this.source ?? undefined,
        sourceName: this.sample ? SAMPLE_CHAT_NAME : this.sourceName,
        messenger: this.messenger,
        sample: this.sample,
      };
    },
  },
  watch: {
    chat() {
      this.chatKey += 1;
      this.aiBusy = false;
      this.tab = this.ask ? "ai" : "statistics";
      this.aiOpened = !!this.ask;
      this.announceRendered();
    },
  },
  mounted() {
    this.announceRendered();
  },
  methods: {
    openTab(id) {
      if (this.tab === id) return;
      this.tab = id;
      if (id === "ai") this.aiOpened = true;
      analyticsTools.ctaClick("results", `tab_${id}`);
    },
    /** From the end of a reading to the charts, at their top. */
    showStatistics() {
      this.openTab("statistics");
      this.$nextTick(() =>
        document
          .getElementById("results")
          ?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    },
    announceRendered() {
      this.$nextTick(async () => {
        await nextPaint();
        this.$emit("rendered");
      });
    },
  },
};
</script>
