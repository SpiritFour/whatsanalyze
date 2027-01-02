<!--
  "Question first" (utils/questionFirst.js): what the visitor asked before
  uploading, on the results in place of AskAiCard. One graphic for the first
  question, worked out on the device, then the button that sends the chat.
-->
<template>
  <section class="my-question" data-testid="my-question">
    <p class="my-question__label">{{ t("hub.askLabel") }}</p>
    <h3 class="my-question__title">{{ first.shown }}</h3>

    <figure
      v-if="chart"
      class="my-question__figure"
      data-testid="my-question-chart"
      :data-chart="chart"
    >
      <figcaption class="my-question__caption">
        <strong>{{ t(`questionFirst.${chart}Title`) }}</strong>
        <span v-if="headline">{{ headline }}</span>
      </figcaption>
      <div class="my-question__chart">
        <ChartsLineChart v-if="chart === 'messages'" :chartdata="chat" />
        <ChartsTrendChart
          v-else-if="chart !== 'people' && trend"
          :trend="trend"
          :duration="chart === 'replies'"
          :colors="chat.personColorMap"
        />
        <ChartsDonughtChart
          v-else
          :chartdata="chat"
          :center-label="t('messages')"
        />
      </div>
      <p class="my-question__note">
        {{ t(`questionFirst.${chart}Note`) }}
      </p>
    </figure>

    <template v-if="needsOwnChat(first)">
      <p class="my-question__text">
        {{ t("questionFirst.needsOwnChat") }}
      </p>
      <button
        type="button"
        class="my-question__button"
        data-testid="my-question-own-chat"
        @click="ownChat"
      >
        {{ t("toolsAi.sampleYoursButton") }}
      </button>
    </template>
    <p v-else class="my-question__text">
      {{ t(chart ? "questionFirst.chartOnly" : "questionFirst.aiReads") }}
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
      {{ t("questionFirst.getPro") }}
    </NuxtLink>
    <p v-if="sends" class="my-question__sent">
      {{ chatData.sample ? t("toolsAi.sampleNote") : askPrivacy(t) }}
    </p>

    <div v-if="others.length" class="my-question__others">
      <p class="my-question__label">{{ t("questionFirst.alsoList") }}</p>
      <ul>
        <li v-for="question in others" :key="question.id">
          <button v-if="needsOwnChat(question)" type="button" @click="ownChat">
            <span>{{ question.shown }}</span>
            <strong>{{ t("questionFirst.needsYours") }}</strong>
          </button>
          <!-- A tap that uses a free answer says so first -->
          <template v-else-if="costsFree(question)">
            <button
              type="button"
              :aria-expanded="confirming === question.id"
              @click="
                confirming = confirming === question.id ? null : question.id
              "
            >
              <span>{{ question.shown }}</span>
              <strong>{{ t("questionFirst.freeToday") }}</strong>
            </button>
            <div
              v-if="confirming === question.id"
              class="my-question__confirm"
              data-testid="my-question-confirm"
            >
              <p>{{ questionFirst.askNote.value }}</p>
              <NuxtLink
                :to="aiFlow.to(target(question))"
                class="my-question__button"
                @click="ask(question)"
              >
                {{ t("questionFirst.askThis") }}
              </NuxtLink>
              <button
                type="button"
                class="my-question__cancel"
                @click="confirming = null"
              >
                {{ t("questionFirst.notNow") }}
              </button>
            </div>
          </template>
          <NuxtLink
            v-else-if="canOpen(question)"
            :to="aiFlow.to(target(question))"
            @click="ask(question)"
          >
            <span>{{ question.shown }}</span>
            <strong>{{
              t(question.answered ? "questionFirst.seeAnswer" : "hub.askButton")
            }}</strong>
          </NuxtLink>
          <NuxtLink v-else :to="subscribeLink" @click="toPro(question)">
            <span>{{ question.shown }}</span>
            <strong>{{
              t(
                free === "pro"
                  ? "questionFirst.withPro"
                  : "questionFirst.freeTomorrow",
              )
            }}</strong>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <NuxtLink
      v-if="!chatData.sample"
      :to="aiFlow.to('custom')"
      class="my-question__another"
      data-testid="my-question-another"
      @click="askAnother"
    >
      {{ t("toolsAi.askCustom") }}
    </NuxtLink>
    <!-- What the sample can answer instead -->
    <div
      v-if="needsOwnChat(first)"
      class="my-question__others"
      data-testid="my-question-sample"
    >
      <p class="my-question__label">{{ t("questionFirst.sampleCan") }}</p>
      <ul>
        <li v-for="id in sampleQuestions" :key="id">
          <NuxtLink :to="aiFlow.to(id)" @click="handOver">
            <span>{{ t(`toolsAi.ask_${id}`) }}</span>
            <strong>{{ t("questionFirst.seeAnswer") }}</strong>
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
      <template v-if="free === 'tomorrow'">{{
        t("questionFirst.nowWithPro")
      }}</template>
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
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
import { participantMessages } from "~/utils/utils";
import { formatDuration } from "~/utils/inactivity";
import {
  askPrivacy,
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

type Chart = "messages" | "starts" | "replies" | "people";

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

const wanted = computed(() => chartFor(first.value.id) as Chart);
const trend = computed(() =>
  wanted.value === "starts" || wanted.value === "replies"
    ? chatTrend(props.chatData.messages, wanted.value)
    : null,
);
/** A chat with too little for its own graphic gets the messages per day. */
const chart = computed<Chart | null>(() => {
  if (wanted.value === "people" || trend.value) return wanted.value;
  // All on one day: nothing over time to draw, then only the button.
  const days = new Set(
    participantMessages(props.chatData.messages).map((m) =>
      m.date.toDateString(),
    ),
  );
  return days.size > 1 ? "messages" : null;
});

/** The graphic in one line: totals, without judging them. */
const headline = computed(() => {
  if (!trend.value) return "";
  const { people } = trend.value;
  if (chart.value === "starts") {
    const all = people.reduce((sum, p) => sum + (p.total ?? 0), 0);
    const most = people.reduce((a, b) => (b.total! > a.total! ? b : a));
    return t("questionFirst.startsLine", {
      name: most.name.trim(),
      n: most.total,
      all,
    });
  }
  return people
    .filter((p) => p.total)
    .map((p) =>
      t("questionFirst.repliesLine", {
        name: p.name.trim(),
        time: formatDuration(p.total!),
      }),
    )
    .join(" · ");
});

const buttonText = computed(() => {
  if (first.value.answered) return t("questionFirst.seeMine");
  return t(limited.value ? "questionFirst.getFree" : "questionFirst.getMine");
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
/** Asking it uses today's free answer: one of the list asks back first. */
const costsFree = (question: ShownQuestion) =>
  limited.value && !question.answered && free.value === "free";
/** The one on the list that was tapped, and waits for the yes. */
const confirming = ref<string | null>(null);

const target = (question: ShownQuestion) =>
  questionTarget(question.id, props.chatData.sample);

/** Hand the chat over in memory too: sessionStorage drops large chats. */
function ask(question: ShownQuestion) {
  questionFirst.ask(question.id);
  handOver();
}
/** One that wasn't picked: typed in the AI flow. */
function askAnother() {
  questionFirst.ask("");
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
  text-align: start;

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

    // The ring keeps its shape, so it is narrower than the card.
    :deep(canvas) {
      margin-inline: auto;
    }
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

  &__another {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    margin-top: 0.5rem;
    color: #147a67;
    font-weight: 600;
  }

  &__free,
  &__sent {
    margin-top: 0.7rem;
  }

  &__confirm {
    padding: 0 0 1rem;

    p {
      margin: 0 0 0.7rem;
    }
  }

  &__cancel {
    display: block;
    min-height: 44px;
    margin: 0.3rem auto 0;
    padding: 0 1rem;
    color: #147a67;
    font-weight: 600;
  }

  &__others {
    margin-top: 1.25rem;

    ul {
      margin: 0.3rem 0 0;
      padding: 0;
      list-style: none;
    }

    > ul > li > a,
    > ul > li > button {
      display: flex;
      width: 100%;
      text-align: start;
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
      max-width: 45%;
      text-align: end;
      color: #147a67;
      font-size: 0.9rem;
    }
  }
}
</style>
