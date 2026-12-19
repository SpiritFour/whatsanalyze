<!--
  What the help looks like: a few examples, stacked and a little tilted,
  the front one changing by itself (no dots or arrows) until the card is
  used. Each shows the message that came in, the reader's draft if they had
  one, and the suggestion with its "Why:" line, all of it made by the real
  model (scripts/ai-eval/reply-examples.mjs writes examples.json). The paste
  ones can be tried in the card. The people are made up, and the caption
  says so.
-->
<template>
  <figure
    class="reply-example"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="reply-example__stack">
      <!-- All in one grid cell: the tallest sets the height, so turning to
           the next one never moves the page. -->
      <div
        v-for="(example, i) in EXAMPLES"
        :key="example.key"
        class="reply-example__card"
        :class="`reply-example__card--${place(i)}`"
        :aria-hidden="place(i) !== 0"
        :inert="place(i) !== 0"
        data-testid="example-card"
      >
        <div class="reply-example__chat">
          <!-- A paste can't do this one: it says where it comes from. -->
          <p
            v-if="example.key === 'chat'"
            class="reply-example__whole mono-label"
            data-testid="example-whole-chat"
          >
            {{ t("situationWhatToReply.exampleWholeChat") }}
          </p>
          <!-- The reader's own message before it, where it matters. -->
          <p v-if="example.before" class="reply-example__before">
            {{ example.before }}
          </p>
          <p class="reply-example__from">{{ example.from }}</p>
          <p class="reply-example__incoming">{{ example.incoming }}</p>
        </div>

        <div class="reply-example__coach">
          <!-- Each bubble says what it is: the draft, then the suggestion. -->
          <template v-if="example.draft">
            <p class="reply-example__label reply-example__label--me">
              {{ t("toolsAi.coachSampleDraft", { name: example.me }) }}
            </p>
            <p class="bubble bubble--me">{{ example.draft }}</p>
          </template>
          <!-- The reader's side too: what they would send, by the AI. -->
          <p class="reply-example__label reply-example__label--me">
            <AppIcon name="mdi-robot-outline" size="16" />
            {{ t("situationWhatToReply.exampleReplyLabel") }}
          </p>
          <div class="bubble bubble--me bubble--ai">
            <p>{{ example.reply }}</p>
            <p class="bubble__why">{{ example.why }}</p>
          </div>
          <button
            v-if="example.paste"
            type="button"
            class="reply-example__try"
            data-testid="example-try"
            @click="emit('try', example)"
          >
            {{ t("situationWhatToReply.exampleTry") }}
          </button>
        </div>
      </div>
    </div>

    <!-- Under the examples (below the box on a phone): back up to it. -->
    <button
      type="button"
      class="reply-example__start"
      data-testid="example-start"
      @click="emit('start')"
    >
      {{ t("situationWhatToReply.exampleStart") }}
      <AppIcon name="mdi-arrow-up" size="18" />
    </button>

    <figcaption class="reply-example__caption mono-label">
      {{ t("situationWhatToReply.exampleBadge") }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import examples from "./examples.json";

/** `key` prefixes the texts' keys; names stay as they are in every language. */
export interface ReplyExampleData {
  key: "partner" | "work" | "friend" | "chat";
  from: string;
  me: string;
  incoming: string;
  before?: string;
  draft?: string;
  /** What the paste box got (paste examples only). */
  paste?: string;
  reply: string;
  why: string;
}
/** Long enough to read the front one. */
const TURN_MS = 7000;

const { t, locale } = useI18n();
const emit = defineEmits<{ start: []; try: [ReplyExampleData] }>();

const all = examples as Record<string, ReplyExampleData[]>;
const EXAMPLES = computed(() => all[locale.value] ?? all.en);

const front = ref(0);
const paused = ref(false);
/** 0 is in front, then the ones behind it. */
const place = (i: number) =>
  (i - front.value + EXAMPLES.value.length) % EXAMPLES.value.length;

let timer: ReturnType<typeof setInterval> | undefined;
const USE = ["focusin", "input", "pointerdown"];
// Someone using the card (#paste-reply): nothing moves beside it any more.
function stop(event: Event) {
  if (!(event.target as Element | null)?.closest?.("#paste-reply")) return;
  clearInterval(timer);
  for (const type of USE) document.removeEventListener(type, stop);
}
onMounted(() => {
  // Nothing turns by itself for someone who asked for less motion.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  timer = setInterval(() => {
    if (!paused.value && !document.hidden) {
      front.value = (front.value + 1) % EXAMPLES.value.length;
    }
  }, TURN_MS);
  for (const type of USE) document.addEventListener(type, stop);
});
onBeforeUnmount(() => {
  clearInterval(timer);
  for (const type of USE) document.removeEventListener(type, stop);
});
</script>

<style lang="scss" scoped>
.reply-example {
  display: grid;
  max-width: 560px;
  margin: 0 auto;
  text-align: left;
}

.reply-example__stack {
  display: grid;
  // Room for the tilted cards behind.
  padding: 0.6rem 0.8rem 1rem;
}

.reply-example__card {
  grid-area: 1 / 1;
  align-self: start;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  background: #f5f5f7;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.3);
  transition:
    transform 0.7s ease,
    opacity 0.7s ease;

  > * {
    transition: opacity 0.4s ease;
  }

  // A shorter one sits in the middle, the sheets showing around it.
  &--0 {
    z-index: 3;
    align-self: center;
  }

  // Behind: blank sheets, tilted, the full height of the stack.
  &--1,
  &--2 {
    align-self: stretch;

    > * {
      opacity: 0;
    }
  }

  &--1 {
    z-index: 2;
    transform: rotate(3deg) translate(0.5rem, 0.2rem) scale(0.97);
    opacity: 0.8;
  }

  &--2 {
    z-index: 1;
    transform: rotate(-4deg) translate(-0.5rem, 0.4rem) scale(0.95);
    opacity: 0.55;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reply-example__card {
    transition: none;
  }
}

.reply-example__chat {
  background: #efeae2;
  border-radius: 20px 20px 0 0;
  padding: 1.2rem 1.2rem 1.6rem;
}

.reply-example__whole {
  justify-self: start;
  width: fit-content;
  margin-bottom: 0.6rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: #e7f6f2;
  color: #1f7a6d;
  font-size: 0.72rem;
}

.reply-example__before {
  justify-self: end;
  width: fit-content;
  max-width: 85%;
  margin: 0 0 0.6rem auto;
  padding: 0.5rem 0.8rem;
  border-radius: 14px 0 14px 14px;
  background: #d9fdd3;
  color: #1d1d1f;
  line-height: 1.45;
}

.reply-example__try {
  justify-self: start;
  padding: 0.4rem 0.9rem;
  border: 1.5px solid #21a68d;
  border-radius: 999px;
  background: #fff;
  color: #1f7a6d;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
}

.reply-example__from {
  font-size: 0.8rem;
  font-weight: 700;
  color: $c-blue-accent-dark;
  margin-bottom: 0.3rem;
}

.reply-example__incoming {
  display: inline-block;
  max-width: 85%;
  background: #fff;
  border-radius: 0 14px 14px 14px;
  padding: 0.6rem 0.9rem;
  line-height: 1.45;
  color: #1d1d1f;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08);
}

// Laid out like AiCoach.vue's panel, which sits under the AI reading.
.reply-example__coach {
  flex: 1;
  display: grid;
  align-content: start;
  gap: 0.8rem;
  background: #f5f5f7;
  border-radius: 0 0 20px 20px;
  padding: 1.4rem 1.2rem;
  color: #1d1d1f;
}

.reply-example__label {
  margin-bottom: -0.45rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(29, 29, 31, 0.6);

  &--me {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    justify-self: end;
  }
}

.bubble {
  background: #fff;
  border-radius: 16px;
  padding: 0.9rem 1.1rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
  line-height: 1.5;
  max-width: 90%;
  overflow-wrap: anywhere;

  &--me {
    justify-self: end;
    background: #e7f6f2;
  }

  // The AI's version: white, so it stands apart from her draft.
  &--ai {
    background: #fff;
    border: 1.5px solid rgba(33, 166, 141, 0.45);
  }
}

.reply-example__start {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.8rem;
  padding: 0.75em 1.6em;
  border: 0;
  border-radius: 999px;
  background: #21a68d;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover,
  &:focus-visible {
    background: #2ab89c;
  }

  // Beside the box on a wide screen: nothing to go back up to.
  @media (min-width: 1000px) {
    display: none;
  }
}

.bubble__why {
  margin-top: 0.7rem;
  font-size: 0.92rem;
  color: rgba(29, 29, 31, 0.72);
}

.reply-example__caption {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  // On the hero's dark ground.
  color: rgba(255, 255, 255, 0.55);
}
</style>
