<!--
  The situation pages' answers, on the analyzer's results: "Always texting
  first?" (/tools/always-texting-first) and "Are they losing interest?"
  (/tools/losing-interest). Those pages bring a few visits a day; the
  results are where people already have a chat open.

  Worked out on the device from the chat on screen, and only once a lens is
  opened: analyzeInactivity() walks every message. Each lens ends in the
  question its situation page asks the AI, with the chat handed over like
  AskAiCard does.
-->
<template>
  <section class="lenses" aria-labelledby="lenses-title">
    <div class="lenses__head">
      <v-icon size="26" color="#21a68d">mdi-chart-timeline-variant</v-icon>
      <div>
        <h3 id="lenses-title" class="lenses__title">
          {{ t("resultsLenses.title") }}
        </h3>
        <p class="lenses__text">{{ t("resultsLenses.text") }}</p>
      </div>
    </div>

    <div class="lenses__chips">
      <button
        v-for="lens in LENSES"
        :key="lens.id"
        type="button"
        class="lenses__chip"
        :class="{ 'lenses__chip--on': open === lens.id }"
        :aria-pressed="open === lens.id"
        :aria-controls="`lens-${lens.id}`"
        @click="toggle(lens.id)"
      >
        {{ t(lens.label) }}
      </button>
    </div>

    <div v-if="open && analysis" :id="`lens-${open}`" class="lenses__body">
      <template v-if="open === 'texting_first'">
        <p v-if="fewConversations" class="lenses__few" role="status">
          {{
            t("situationTextingFirst.resultsFew", {
              count:
                analysis.conversationInitiations.total.toLocaleString(locale),
            })
          }}
        </p>
        <TextingFirstNumbers
          :people="people"
          :total-starts="analysis.conversationInitiations.total"
        />
        <p class="lenses__how">{{ t("situationTextingFirst.resultsHow") }}</p>
      </template>
      <template v-else>
        <LosingInterestResult :analysis="analysis" />
        <p class="lenses__how">
          {{ t("situationLosingInterest.resultText") }}
        </p>
      </template>

      <NuxtLink :to="aiPath" class="lenses__ai" @click="handOver">
        <v-icon size="18">mdi-creation-outline</v-icon>
        {{ t(current.aiLabel) }}
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, shallowRef } from "vue";
import TextingFirstNumbers, {
  type TextingFirstPerson,
} from "~/components/situations/always-texting-first/TextingFirstNumbers.vue";
import LosingInterestResult from "~/components/situations/losing-interest/LosingInterestResult.vue";
import {
  analyzeInactivity,
  type ChatInactivityAnalysis,
} from "~/composables/useChatTool";
import { analyticsTools } from "~/composables/useAnalytics";
import { SAMPLE_CHAT_NAME } from "~/utils/ai/sample";

const props = defineProps<{
  messages: unknown[];
  attachments?: unknown[];
  sample?: boolean;
}>();

type LensId = "texting_first" | "losing_interest";

// `ask`: the question each situation page hands to the AI.
const LENSES: { id: LensId; label: string; aiLabel: string; ask: string }[] = [
  {
    id: "texting_first",
    label: "situationTextingFirst.navLabel",
    aiLabel: "situationTextingFirst.nextButton",
    ask: "effort",
  },
  {
    id: "losing_interest",
    label: "situationLosingInterest.navLabel",
    aiLabel: "situationLosingInterest.resultAiButton",
    ask: "worried",
  },
];

const { t, locale } = useI18n();
const localePath = useLocalePath();
const sharedChat = useSharedChat();

const open = ref<LensId | null>(null);
// Kept out of deep reactivity: it holds every gap and person of the chat.
const analysis = shallowRef<ChatInactivityAnalysis | null>(null);

const current = computed(
  () => LENSES.find((lens) => lens.id === open.value) ?? LENSES[0],
);

function toggle(id: LensId) {
  if (open.value === id) {
    open.value = null;
    return;
  }
  analysis.value ??= analyzeInactivity(
    props.messages,
  ) as ChatInactivityAnalysis | null;
  open.value = id;
  analyticsTools.ctaClick(`lens_${id}`, "other");
}

/** Fewer conversations than this, and the share can tip on a single one. */
const FEW_CONVERSATIONS = 10;
const fewConversations = computed(
  () =>
    !!analysis.value &&
    analysis.value.conversationInitiations.total < FEW_CONVERSATIONS,
);

/** Whoever started the most first, as on /tools/always-texting-first. */
const people = computed<TextingFirstPerson[]>(() =>
  [...(analysis.value?.participants ?? [])]
    .sort(
      (a, b) =>
        b.conversationStartersCount - a.conversationStartersCount ||
        b.messageCount - a.messageCount,
    )
    .map((p) => ({
      name: p.name,
      startsCount: p.conversationStartersCount,
      startsPct: p.conversationStartersPct,
      avgReplyMs: p.avgResponseTimeMs,
      sinceLastMs: p.timeSinceLastMs,
      messageCount: p.messageCount,
    })),
);

// "results" is the source the AI page counts runs from the analyzer under.
const aiPath = computed(() =>
  localePath({
    path: "/tools/ai-chat-analyzer",
    query: { ask: current.value.ask, source: "results" },
  }),
);

/** Hand the chat over in memory too: sessionStorage drops large chats. */
function handOver() {
  sharedChat.value = {
    messages: props.messages,
    attachments: props.attachments ?? [],
    ...(props.sample && { sample: true, sourceName: SAMPLE_CHAT_NAME }),
  } as typeof sharedChat.value;
  analyticsTools.ctaClick(`lens_${current.value.id}`, "ai");
}
</script>

<style scoped lang="scss">
.lenses {
  // The results section centres its text; numbers and notes read better
  // from the left, under the person cards.
  text-align: left;
  padding: 1.5rem;
  border-radius: 20px;
  background: #fff;
  border: 1px solid rgba(29, 29, 31, 0.12);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);

  &__head {
    display: flex;
    gap: 0.75rem;
    align-items: flex-start;
  }

  &__title {
    font-size: 1.15rem;
    margin: 0 0 0.25rem;
  }

  &__text {
    margin: 0;
    color: #4a5568;
  }

  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }

  &__chip {
    border: 1px solid rgba(29, 29, 31, 0.18);
    border-radius: 100px;
    padding: 0.45rem 0.9rem;
    font: inherit;
    font-size: 0.9rem;
    color: #1d1d1f;
    background: #fff;
    cursor: pointer;
    overflow-wrap: anywhere;

    &:hover,
    &:focus-visible,
    &--on {
      background: #1d1d1f;
      color: #fff;
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1.25rem;
  }

  &__few,
  &__how {
    margin: 0;
    font-size: 0.875rem;
    color: #4a5568;
  }

  &__ai {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.6rem 1.1rem;
    border-radius: 100px;
    background: #21a68d;
    color: #fff;
    font-weight: 600;
    text-decoration: none;

    &:hover,
    &:focus-visible {
      background: #1b8a75;
    }
  }
}
</style>
