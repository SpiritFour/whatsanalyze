<!--
  "Question first" (utils/questionFirst.js): what the visitor asked before
  uploading, on the results in place of AskAiCard. One graphic for the first
  question, worked out on the device, then the button that sends the chat.
-->
<template>
  <section class="my-question" data-testid="my-question">
    <p class="my-question__label">Your question</p>
    <h3 class="my-question__title">{{ first.text }}</h3>

    <figure
      v-if="chart"
      class="my-question__figure"
      data-testid="my-question-chart"
      :data-chart="chart"
    >
      <figcaption class="my-question__caption">
        <strong>{{ CAPTIONS[chart].title }}</strong>
        <span v-if="headline">{{ headline }}</span>
      </figcaption>
      <div class="my-question__chart">
        <ChartsLineChart v-if="chart === 'messages'" :chartdata="chat" />
        <ChartsTrendChart
          v-else-if="trend"
          :trend="trend"
          :duration="chart === 'replies'"
          :colors="chat.personColorMap"
        />
      </div>
      <p class="my-question__note">{{ CAPTIONS[chart].note }}</p>
    </figure>

    <p class="my-question__text">
      {{
        chart
          ? "This alone doesn't answer your question. The AI also reads what you two wrote."
          : "The AI reads what you two wrote to answer this."
      }}
    </p>
    <NuxtLink
      :to="aiFlow.to(target(first))"
      class="my-question__button"
      data-testid="my-question-ask"
      @click="ask(first)"
    >
      {{ buttonText }}
    </NuxtLink>
    <p class="my-question__sent">
      {{
        chatData.sample
          ? t("toolsAi.sampleNote")
          : `Tapping sends the chat to the AI (Anthropic or OpenAI). ${t("toolsAi.cloudConsent")}`
      }}
    </p>

    <div v-if="others.length" class="my-question__others">
      <p class="my-question__label">Also on your list</p>
      <ul>
        <li v-for="question in others" :key="question.id">
          <NuxtLink
            v-if="isSubscriptionValid"
            :to="aiFlow.to(target(question))"
            @click="ask(question)"
          >
            <span>{{ question.text }}</span>
            <strong>{{ question.answered ? "See answer" : "Ask" }}</strong>
          </NuxtLink>
          <NuxtLink
            v-else
            :to="subscribeLink"
            @click="analyticsTools.ctaClick('results', 'subscribe')"
          >
            <span>{{ question.text }}</span>
            <strong>With Pro</strong>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { analyticsTools } from "~/composables/useAnalytics";
import { useAiFlow } from "~/composables/useAiFlow";
import type { SharedChatState } from "~/composables/useChatTool";
import {
  useQuestionFirst,
  type AskedQuestion,
} from "~/composables/useQuestionFirst";
import { useSubscriptionStore } from "~/stores/subscription";
import { chatTrend } from "~/utils/chatTrends";
import { formatDuration } from "~/utils/inactivity";
import { chartFor, questionTarget } from "~/utils/questionFirst";

const props = defineProps<{
  questions: AskedQuestion[];
  /** The chart maths' own class (utils/transformChatData.js), untyped. */
  chat: any;
  chatData: SharedChatState;
}>();

type Chart = "messages" | "starts" | "replies";
const CAPTIONS: Record<Chart, { title: string; note: string }> = {
  messages: {
    title: "Your messages over time",
    note: "Messages per day, counted on your device.",
  },
  starts: {
    title: "Who texts first",
    note: "Conversations each of you started, after at least 6 quiet hours. Counted on your device. The first and last point can cover less time than the others.",
  },
  replies: {
    title: "How fast you each reply",
    note: "Typical time to reply, up to 24 hours. Worked out on your device.",
  },
};

const { t } = useI18n();
const questionFirst = useQuestionFirst();
const aiFlow = useAiFlow();
const sharedChat = useSharedChat();
const { isSubscriptionValid } = storeToRefs(useSubscriptionStore());
// A new subscriber goes on where the free answer becomes the full one.
const subscribeLink = useSubscribeLink(
  useLocalePath()("/tools/ai-chat-analyzer"),
);

const first = computed(() => props.questions[0]);
const others = computed(() => props.questions.slice(1));

const wanted = computed(() => chartFor(first.value.id) as Chart | null);
const trend = computed(() =>
  wanted.value === "starts" || wanted.value === "replies"
    ? chatTrend(props.chatData.messages, wanted.value)
    : null,
);
/** None for a chat too short to have a trend: then only the button. */
const chart = computed(() =>
  wanted.value === "messages" || trend.value ? wanted.value : null,
);

/** The graphic in one line: totals, without judging them. */
const headline = computed(() => {
  if (!trend.value) return "";
  const { people } = trend.value;
  if (chart.value === "starts") {
    const all = people.reduce((sum, p) => sum + (p.total ?? 0), 0);
    const most = people.reduce((a, b) => (b.total! > a.total! ? b : a));
    return `${most.name.trim()} started ${most.total} of ${all} conversations.`;
  }
  return people
    .filter((p) => p.total)
    .map((p) => `${p.name.trim()}: usually ${formatDuration(p.total!)}`)
    .join(" · ");
});

const buttonText = computed(() => {
  if (first.value.answered) return "See my answer";
  return isSubscriptionValid.value ? "Get my answer" : "Get my free answer";
});

const target = (question: AskedQuestion) =>
  questionTarget(question.id, props.chatData.sample);

/** Hand the chat over in memory too: sessionStorage drops large chats. */
function ask(question: AskedQuestion) {
  questionFirst.ask(question.id);
  sharedChat.value = props.chatData;
  aiFlow.tapped.value = true;
  analyticsTools.ctaClick("results", "ai");
}
</script>

<style scoped lang="scss">
.my-question {
  padding: 1.5rem;
  border-radius: 20px;
  background: #fff;
  border: 1px solid rgba(33, 166, 141, 0.35);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  text-align: left;

  &__label,
  &__note,
  &__sent {
    margin: 0;
    font-size: 0.85rem;
    color: #4a5568;
  }

  &__title {
    margin: 0.1rem 0 1rem;
    font-size: 1.35rem;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

  &__figure {
    margin: 0 0 1rem;
  }

  &__caption {
    display: flex;
    flex-direction: column;
    margin-bottom: 0.6rem;
  }

  &__chart {
    position: relative;
    height: 220px;
  }

  &__note {
    margin-top: 0.5rem;
  }

  &__text {
    margin: 0 0 1rem;
  }

  &__button {
    display: block;
    padding: 0.85em 1.5em;
    border-radius: 999px;
    background: #147a67;
    color: #fff;
    font-weight: 700;
    text-align: center;
    text-decoration: none;

    &:hover,
    &:focus-visible {
      background: #0f6353;
    }
  }

  &__sent {
    margin-top: 0.7rem;
  }

  &__others {
    margin-top: 1.25rem;

    ul {
      margin: 0.3rem 0 0;
      padding: 0;
      list-style: none;
    }

    a {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      min-height: 44px;
      padding: 0.5rem 0;
      border-top: 1px solid rgba(29, 29, 31, 0.1);
      color: #1d1d1f;
      text-decoration: none;
      overflow-wrap: anywhere;
    }

    strong {
      flex: none;
      color: #147a67;
      font-size: 0.9rem;
    }
  }
}
</style>
