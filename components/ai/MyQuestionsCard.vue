<!--
  "Question first" (utils/questionFirst.js): what the visitor asked before
  uploading, on the results in place of AskAiCard. One graphic for the first
  question, worked out on the device, then the button that sends the chat.
-->
<template>
  <section class="my-question" data-testid="my-question">
    <p class="my-question__label">Your question</p>
    <h3 class="my-question__title">{{ first.shown }}</h3>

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

    <template v-if="needsOwnChat(first)">
      <p class="my-question__text">
        This one needs your own chat: the sample's answers were written in
        advance.
      </p>
      <button
        type="button"
        class="my-question__button"
        data-testid="my-question-own-chat"
        @click="ownChat"
      >
        Choose my chat file
      </button>
    </template>
    <p v-else class="my-question__text">
      {{
        chart
          ? "This alone doesn't answer your question. The AI also reads what you two wrote."
          : "The AI reads what you two wrote to answer this."
      }}
    </p>
    <NuxtLink
      v-if="!needsOwnChat(first) && canOpen(first)"
      :to="aiFlow.to(target(first))"
      class="my-question__button"
      data-testid="my-question-ask"
      @click="ask(first)"
    >
      {{ buttonText }}
    </NuxtLink>
    <NuxtLink
      v-else-if="!needsOwnChat(first)"
      :to="subscribeLink"
      class="my-question__button"
      data-testid="my-question-pro"
      @click="toPro(first)"
    >
      Get my answer now with Pro
    </NuxtLink>
    <p v-if="sends" class="my-question__sent">
      {{
        chatData.sample
          ? t("toolsAi.sampleNote")
          : `Asking sends text from the chat to the AI (Anthropic or OpenAI). ${AI_PRIVACY}`
      }}
    </p>

    <div v-if="others.length" class="my-question__others">
      <p class="my-question__label">Also on your list</p>
      <ul>
        <li v-for="question in others" :key="question.id">
          <button v-if="needsOwnChat(question)" type="button" @click="ownChat">
            <span>{{ question.shown }}</span>
            <strong>Needs your chat</strong>
          </button>
          <NuxtLink
            v-else-if="canOpen(question)"
            :to="aiFlow.to(target(question))"
            @click="ask(question)"
          >
            <span>{{ question.shown }}</span>
            <strong>{{ openText(question) }}</strong>
          </NuxtLink>
          <NuxtLink v-else :to="subscribeLink" @click="toPro(question)">
            <span>{{ question.shown }}</span>
            <strong>{{ free === "pro" ? "With Pro" : "Free tomorrow" }}</strong>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <!-- What the sample can answer instead -->
    <div
      v-if="needsOwnChat(first)"
      class="my-question__others"
      data-testid="my-question-sample"
    >
      <p class="my-question__label">The sample can answer</p>
      <ul>
        <li v-for="id in sampleQuestions" :key="id">
          <NuxtLink :to="aiFlow.to(id)" @click="handOver">
            <span>{{ t(`toolsAi.ask_${id}`) }}</span>
            <strong>See answer</strong>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <p
      v-if="showsFree"
      class="my-question__free"
      data-testid="my-question-free"
    >
      {{ questionFirst.freeNote.value }}
      <template v-if="free === 'tomorrow'">With Pro you can ask now.</template>
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, watch } from "vue";
import { storeToRefs } from "pinia";
import { analyticsTools } from "~/composables/useAnalytics";
import { useAiFlow } from "~/composables/useAiFlow";
import type { SharedChatState } from "~/composables/useChatTool";
import { chatPeople, findPerson } from "~/composables/useWhoAreYou";
import {
  useQuestionFirst,
  type ShownQuestion,
} from "~/composables/useQuestionFirst";
import { useSubscriptionStore } from "~/stores/subscription";
import { SAMPLE_READER } from "~/utils/ai/sample";
import { chatTrend } from "~/utils/chatTrends";
import { formatDuration } from "~/utils/inactivity";
import {
  AI_PRIVACY,
  callName,
  chartFor,
  questionTarget,
} from "~/utils/questionFirst";

const props = defineProps<{
  questions: ShownQuestion[];
  /** The chart maths' own class (utils/transformChatData.js), untyped. */
  chat: any;
  chatData: SharedChatState;
}>();

const emit = defineEmits<{ ownChat: [] }>();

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

/** The other person's name, once we know which of the two the reader is. */
const other = computed(() => {
  const people = chatPeople(props.chatData.messages);
  const me = props.chatData.sample ? SAMPLE_READER : props.chat.me;
  const reader = findPerson(people, me);
  if (!reader || people.length !== 2) return "";
  return callName(people.find((person) => person !== reader));
});
watch(
  [other, () => props.chatData.messages],
  () => questionFirst.show(props.chatData.messages, other.value),
  { immediate: true },
);

const free = questionFirst.free;
/** The sample's readings are made already, and cost no free question. */
const limited = computed(
  () => !isSubscriptionValid.value && !props.chatData.sample,
);
const canOpen = (question: ShownQuestion) =>
  question.answered || !limited.value || free.value === "free";
/** Some question here goes to the AI when tapped; an answered one just opens. */
const sends = computed(() =>
  props.questions.some((q) => !q.answered && !needsOwnChat(q) && canOpen(q)),
);
/** The sample has readings for a few ready-made questions, and no others. */
const needsOwnChat = (question: ShownQuestion) =>
  !!props.chatData.sample && target(question) === "custom";
/** Two of those, about any two people. */
const sampleQuestions = computed(() =>
  ["better", "effort"].filter(
    (id) => !props.questions.some((q) => target(q) === id),
  ),
);
function ownChat() {
  analyticsTools.ctaClick("ai_sample", "hero_dropzone");
  emit("ownChat");
}
const showsFree = computed(
  () => limited.value && props.questions.some((q) => !q.answered),
);
function openText(question: ShownQuestion) {
  if (question.answered) return "See answer";
  if (isSubscriptionValid.value || props.chatData.sample) return "Ask";
  // One a day is free: with several open, this one or another.
  return props.questions.filter((q) => !q.answered).length > 1
    ? "Ask this one today"
    : "Ask for free";
}

const target = (question: ShownQuestion) =>
  questionTarget(question.id, props.chatData.sample);

/** Hand the chat over in memory too: sessionStorage drops large chats. */
function ask(question: ShownQuestion) {
  questionFirst.ask(question.id);
  handOver();
}
function handOver() {
  sharedChat.value = props.chatData;
  aiFlow.tapped.value = true;
  analyticsTools.ctaClick("results", "ai");
}

/** After subscribing, the AI page answers this one, about this chat. */
function toPro(question: ShownQuestion) {
  questionFirst.ask(question.id);
  sharedChat.value = props.chatData;
  analyticsTools.ctaClick("results", "subscribe");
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
  &__free,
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
    width: 100%;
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

  &__free,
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

    a,
    button {
      display: flex;
      width: 100%;
      text-align: left;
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
