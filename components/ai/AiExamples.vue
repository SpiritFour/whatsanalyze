<template>
  <!-- What the AI makes of a chat, to try before there is one: the sample
       chat's readings (utils/ai/sample.ts), a question at a time, drawn by
       the component that draws a real one. Cut off at a fixed height, so
       switching questions moves nothing below. No AI is asked. -->
  <div class="ai-examples">
    <!-- On a phone a carousel: a question a swipe, its answer below, and dots
         for how many there are -->
    <div
      ref="chips"
      class="ai-examples__chips"
      role="group"
      :aria-label="t('aiExamples.pick')"
      @scroll.passive="swiped"
    >
      <button
        v-for="id in EXAMPLES"
        :key="id"
        type="button"
        class="ai-examples__chip"
        :aria-pressed="question === id"
        :data-testid="`ai-example-${id}`"
        @click="tapped(id, $event)"
      >
        {{ t(`toolsAi.ask_${id}`) }}
      </button>
    </div>
    <div class="ai-examples__dots" aria-hidden="true">
      <span
        v-for="id in EXAMPLES"
        :key="id"
        :class="{ on: question === id }"
      ></span>
    </div>

    <AiCutPreview
      name="ai-example"
      :label="t('aiExamples.open')"
      :ready="!!report && !failed"
      data-testid="ai-example"
      :aria-busy="!report && !failed"
      @open="
        analyticsTools.ctaClick('ai_examples', 'example_open', null, question)
      "
    >
      <template #head>
        <p class="ai-examples__asked">
          <span class="mono-label">
            {{
              needsMe
                ? t("aiExamples.asks", { name: SAMPLE_READER })
                : t("aiExamples.sample")
            }}
          </span>
          <strong>{{ t(`toolsAi.ask_${question}`) }}</strong>
        </p>
      </template>
      <p v-if="failed" class="ai-examples__failed" role="alert">
        {{ t("toolDropzone.sampleFailed") }}
      </p>
      <AiReport
        v-else-if="report"
        :key="question"
        :report="report"
        :me="needsMe ? SAMPLE_READER : null"
        sample
      >
        <template #coach="{ written }">
          <AiSampleAsk
            v-if="turns.length"
            :turns="turns"
            :written="written"
            @asked="
              analyticsTools.ctaClick(
                'ai_examples',
                'example',
                null,
                `ask_${$event}`,
              )
            "
          />
        </template>
      </AiReport>
      <div v-else class="ai-examples__loading" aria-hidden="true">
        <span v-for="n in 4" :key="n"></span>
      </div>
    </AiCutPreview>

    <p class="ai-examples__note">{{ t("aiExamples.note") }}</p>
    <button
      type="button"
      class="ai-examples__own"
      data-testid="ai-example-own"
      @click="ownChat"
    >
      {{ t("toolsAi.sampleOwnChat") }}
    </button>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
} from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { ignoreChunkError } from "~/plugins/chunk-error-reload.client";
import {
  SAMPLE_READER,
  loadSampleQuestions,
  loadSampleReport,
  type SampleCoachTurn,
} from "~/utils/ai/sample";
import { AI_QUESTIONS } from "~/utils/ai/questions";
import type { AiReport as AiReportData } from "~/utils/ai/report";

// The report and its charts load once an example is about to be seen.
// If that fails, the example says so and the page stays as it is.
const AiReport = defineAsyncComponent(() =>
  import("~/components/ai/AiReport.vue").catch((error) => {
    ignoreChunkError(error);
    failed.value = true;
    throw error;
  }),
);

const emit = defineEmits<{
  /** Their own chat, with this question. */
  ownChat: [question: string];
  /** Another example is on screen. */
  picked: [question: string];
}>();

/** In the order of the results' Ask AI card (AskAiCard), most asked first. */
const EXAMPLES = [
  "into",
  "effort",
  "worried",
  "better",
  "arguments",
  "gift",
] as const;

const { t, locale } = useI18n();
const question = ref<string>(EXAMPLES[0]);
const report = shallowRef<AiReportData | null>(null);
const failed = ref(false);
/** What was asked of the sample in advance, for "Ask your chat". */
const turns = shallowRef<SampleCoachTurn[]>([]);
const needsMe = computed(
  () => !!AI_QUESTIONS.find((q) => q.id === question.value)?.needsMe,
);

async function load() {
  const id = question.value;
  failed.value = false;
  const [found, asked] = await Promise.all([
    loadSampleReport(locale.value, id),
    loadSampleQuestions(locale.value),
  ]);
  // Another question was picked meanwhile.
  if (question.value !== id) return;
  report.value = found;
  turns.value = asked;
  failed.value = !found;
}
onMounted(load);

function pick(id: string) {
  if (id !== question.value) {
    analyticsTools.ctaClick("ai_examples", "example", null, id);
  } else if (!failed.value) return;
  question.value = id;
  emit("picked", id);
  void load();
}

const chips = ref<HTMLElement | null>(null);

function tapped(id: string, event: MouseEvent) {
  pick(id);
  if (isCarousel())
    (event.currentTarget as Element).scrollIntoView({
      inline: "start",
      block: "nearest",
    });
}

const isCarousel = () =>
  !!chips.value && chips.value.scrollWidth > chips.value.clientWidth + 4;

/** The carousel came to rest: the question in the middle is the one picked. */
let resting: ReturnType<typeof setTimeout> | undefined;
function swiped() {
  clearTimeout(resting);
  resting = setTimeout(() => {
    if (!isCarousel()) return;
    const middle = (el: Element) => {
      const box = el.getBoundingClientRect();
      return box.left + box.width / 2;
    };
    const center = middle(chips.value!);
    const away = [...chips.value!.children].map((chip) =>
      Math.abs(middle(chip) - center),
    );
    const id = EXAMPLES[away.indexOf(Math.min(...away))];
    if (id !== question.value) pick(id);
  }, 120);
}
onBeforeUnmount(() => clearTimeout(resting));

function ownChat() {
  analyticsTools.ctaClick("ai_examples", "own_chat", null, question.value);
  emit("ownChat", question.value);
}
</script>

<style scoped lang="scss">
.ai-examples {
  display: grid;
  justify-items: center;
  gap: 1.25rem;
  margin-top: 2rem;

  &__chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  &__chip {
    min-height: 40px;
    padding: 0.45rem 0.95rem;
    border: 1px solid rgba(29, 29, 31, 0.18);
    border-radius: 100px;
    background: #fff;
    color: #1d1d1f;
    font-size: 0.92rem;
    cursor: pointer;

    &[aria-pressed="true"] {
      border-color: #1d1d1f;
      background: #1d1d1f;
      color: #fff;
    }
  }

  &__asked {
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

  &__note {
    max-width: 44rem;
    font-size: 0.92rem;
    line-height: 1.5;
    color: rgba(29, 29, 31, 0.68);
  }
}

.ai-examples__dots {
  display: none;
}

@media (max-width: 599px) {
  .ai-examples {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
    margin-top: 1.25rem;

    // Edge to edge: a question from the left, the next one looking in.
    &__chips {
      flex-wrap: nowrap;
      justify-content: flex-start;
      justify-self: stretch;
      margin-inline: -1.5rem;
      padding-inline: 1.5rem 5rem;
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: 1.5rem;
      scrollbar-width: none;

      @media (prefers-reduced-motion: no-preference) {
        scroll-behavior: smooth;
      }
    }

    &__chip {
      flex: 0 0 calc(100vw - 6.5rem);
      min-height: 48px;
      padding: 0.5rem 1rem;
      border-radius: 16px;
      font-size: 0.9rem;
      line-height: 1.3;
      text-align: start;
      scroll-snap-align: start;
      scroll-snap-stop: always;
    }

    &__dots {
      display: flex;
      justify-content: center;
      gap: 0.4rem;

      span {
        width: 7px;
        height: 7px;
        border-radius: 100px;
        background: rgba(29, 29, 31, 0.22);
        transition: width 0.2s ease;

        &.on {
          width: 20px;
          background: #1d1d1f;
        }
      }
    }
  }
}
</style>
