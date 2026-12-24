<template>
  <WrappedStoryContainer
    v-if="aiSlides"
    :theme="theme"
    :eyebrow="eyebrow"
    :title="title"
  >
    <!-- A line for each person, word or part of the year. -->
    <div
      v-if="rows"
      class="ai-list"
      :class="{ 'ai-list--compact': rows.length > 4 }"
      :data-testid="testid"
    >
      <div
        v-for="(row, index) in rows"
        :key="index"
        class="ai-row story-card story-in"
        :style="{ '--i': index * 2 + 2 }"
      >
        <span
          v-if="row.emoji"
          class="ai-row__emoji story-pop"
          :style="{ '--i': index * 2 + 3 }"
        >
          {{ row.emoji }}
        </span>
        <div class="min-w-0">
          <p v-if="row.name" class="ai-row__name">{{ row.name }}</p>
          <p class="ai-row__title">{{ row.title }}</p>
          <p class="ai-row__text">{{ row.text }}</p>
        </div>
      </div>
    </div>

    <div
      v-else-if="kind === 'emojis'"
      class="ai-emojis"
      :class="{ 'ai-emojis--many': aiSlides.emojis.length > 4 }"
      :data-testid="testid"
    >
      <div
        v-for="(one, index) in aiSlides.emojis"
        :key="one.alias"
        class="ai-emoji story-card story-in"
        :style="{ '--i': index * 2 + 2 }"
      >
        <span
          class="ai-emoji__face story-pop"
          :style="{ '--i': index * 2 + 3 }"
        >
          {{ one.emoji }}
        </span>
        <p class="ai-row__title">{{ one.alias }}</p>
        <p class="ai-row__text">{{ one.reason }}</p>
      </div>
    </div>

    <div v-else-if="kind === 'typical'" class="ai-chat" :data-testid="testid">
      <div
        v-for="(line, index) in aiSlides.typical"
        :key="index"
        class="ai-bubble story-in"
        :class="{
          'ai-bubble--second': line.alias !== aiSlides.typical[0].alias,
        }"
        :style="{ '--i': index * 4 + 2 }"
      >
        <p class="ai-bubble__name">{{ line.alias }}</p>
        {{ line.text }}
      </div>
      <p class="ai-note story-in" style="--i: 18">
        {{ t("results.story.ai.typicalNote") }}
      </p>
    </div>

    <div
      v-else-if="kind === 'message' && aiSlides.message"
      class="ai-single"
      :data-testid="testid"
    >
      <blockquote class="ai-quote story-pop" dir="auto" style="--i: 2">
        {{ aiSlides.message.quote }}
      </blockquote>
      <p class="ai-quote__by story-in" style="--i: 5">
        {{ aiSlides.message.alias }}
      </p>
      <p class="ai-note story-in" style="--i: 7">{{ aiSlides.message.why }}</p>
    </div>

    <div
      v-else-if="kind === 'movie' && aiSlides.movie"
      class="ai-single"
      :data-testid="testid"
    >
      <p class="ai-note story-in" style="--i: 2">{{ aiSlides.movie.genre }}</p>
      <span class="ai-single__emoji story-pop" style="--i: 3">🎬</span>
      <p class="ai-single__line story-in" style="--i: 4">
        {{ aiSlides.movie.tagline }}
      </p>
      <div
        class="ai-list"
        :class="{ 'ai-list--compact': aiSlides.movie.starring.length > 2 }"
      >
        <div
          v-for="(star, index) in aiSlides.movie.starring"
          :key="star.alias"
          class="ai-row ai-row--slim story-card story-in"
          :style="{ '--i': index + 6 }"
        >
          <div class="min-w-0">
            <p class="ai-row__name">{{ star.alias }}</p>
            <p class="ai-row__title">{{ star.role }}</p>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="kind === 'names'" class="ai-single" :data-testid="testid">
      <span class="ai-single__emoji story-pop" style="--i: 2">🏷️</span>
      <p class="ai-name story-pop" style="--i: 4">{{ aiSlides.names[0] }}</p>
      <template v-if="aiSlides.names.length > 1">
        <p class="ai-note story-in" style="--i: 7">
          {{ t("results.story.ai.namesAlso") }}
        </p>
        <span
          v-for="(other, index) in aiSlides.names.slice(1)"
          :key="other"
          class="ai-name__other story-card story-in"
          :style="{ '--i': index + 8 }"
        >
          {{ other }}
        </span>
      </template>
    </div>

    <div v-else class="ai-single" :data-testid="testid">
      <span class="ai-single__emoji story-pop" style="--i: 2">
        {{ kind === "gag" ? "🤡" : "🔮" }}
      </span>
      <p class="ai-single__line story-in" style="--i: 4">
        {{ kind === "gag" ? aiSlides.gag : aiSlides.forecast }}
      </p>
    </div>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import type { PropType } from "vue";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { AI_CARDS, type AiCardKind } from "~/utils/wrapped/aiCards";
import { sampleSlides } from "~/utils/wrapped/aiSampleSlides";
import { aiSlides as ownSlides } from "~/utils/wrapped/aiSlides";
import { useStoryContext } from "~/utils/wrapped/story";

/** One of the AI's cards (utils/wrapped/aiCards.ts). */
const props = defineProps({
  kind: { type: String as PropType<AiCardKind>, required: true },
  /** The sample chat's, marked as what Pro adds. */
  sample: { type: Boolean, default: false },
});

const { result, year, t } = useWrappedStory();
const context = useStoryContext();
const aiSlides = computed(() =>
  props.sample
    ? sampleSlides.value
    : context?.isShared.value
      ? (result.value?.aiSlides ?? null)
      : ownSlides.value,
);
const testid = `ai-${props.kind}`;
const theme = AI_CARDS.find((card) => card.kind === props.kind)?.theme;

/** A film is announced; the other cards start with their title. */
const eyebrow = computed(() =>
  [
    props.sample ? "Pro" : "",
    props.kind === "movie" ? t("results.story.ai.movie") : "",
  ]
    .filter(Boolean)
    .join(" · "),
);

const title = computed(() => {
  switch (props.kind) {
    case "awards":
      return t("results.story.ai.title");
    case "movie":
      return aiSlides.value?.movie?.title ?? "";
    case "chapters":
      return t("results.story.ai.chapters", { year: year.value });
    case "forecast":
      return t("results.story.ai.forecast", { year: Number(year.value) + 1 });
    default:
      return t(`results.story.ai.${props.kind}`);
  }
});

interface Row {
  emoji?: string;
  name?: string;
  title: string;
  text: string;
}
const rows = computed((): Row[] | null => {
  const slides = aiSlides.value;
  if (!slides) return null;
  switch (props.kind) {
    case "awards":
      return slides.awards.map((award) => ({
        emoji: award.emoji,
        name: award.alias,
        title: award.title,
        text: award.reason,
      }));
    case "powers":
      return slides.powers.map((one) => ({
        emoji: one.emoji,
        name: one.alias,
        title: one.power,
        text: t("results.story.ai.weakness", { what: one.weakness }),
      }));
    case "chapters":
      return slides.chapters.map((chapter) => ({
        name: chapter.when,
        title: chapter.title,
        text: chapter.text,
      }));
    case "dictionary":
      return slides.dictionary.map((entry) => ({
        title: entry.word,
        text: entry.meaning,
      }));
    default:
      return null;
  }
});
</script>

<style scoped>
.ai-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
  max-width: 20rem;
  margin-top: 0.3rem;
}

.ai-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.8rem 1rem;
  text-align: start;
}

.ai-row--slim {
  padding: 0.55rem 1rem;
}

.ai-row__emoji {
  font-size: 2.4rem;
  line-height: 1;
}

.ai-row__name {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--s-accent);
}

.ai-row__title {
  margin: 0.1rem 0;
  font-size: 1.15rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

.ai-row__text {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--s-muted);
  overflow-wrap: anywhere;
}

/* A group: the name in front of the title, so that everyone fits on a
   phone. */
.ai-list--compact {
  gap: 0.3rem;
}

.ai-list--compact .ai-row {
  gap: 0.6rem;
  padding: 0.35rem 0.7rem;
  line-height: 1.2;
}

.ai-list--compact .ai-row__emoji {
  font-size: 1.4rem;
}

.ai-list--compact .ai-row__name,
.ai-list--compact .ai-row__title {
  display: inline;
  font-size: 0.84rem;
  letter-spacing: 0;
  text-transform: none;
}

.ai-list--compact .ai-row__name {
  margin-inline-end: 0.35rem;
}

.ai-list--compact .ai-row__text {
  font-size: 0.7rem;
  line-height: 1.22;
}

.ai-emojis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
  width: 100%;
  max-width: 20rem;
  margin-top: 0.3rem;
}

.ai-emoji {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 1rem 0.7rem;
}

.ai-emoji__face {
  font-size: 4.2rem;
  line-height: 1.15;
}

.ai-emojis--many {
  gap: 0.4rem;
}

.ai-emojis--many .ai-emoji {
  gap: 0;
  padding: 0.35rem 0.5rem;
}

.ai-emojis--many .ai-emoji__face {
  font-size: 2rem;
}

.ai-emojis--many .ai-row__title {
  font-size: 0.92rem;
}

.ai-emojis--many .ai-row__text {
  font-size: 0.7rem;
  line-height: 1.25;
}

.ai-chat {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  width: 100%;
  max-width: 20rem;
  margin-top: 0.5rem;
}

.ai-bubble {
  align-self: flex-start;
  max-width: 84%;
  padding: 0.6rem 0.85rem;
  border-radius: 1rem;
  border-end-start-radius: 0.25rem;
  background: #fff;
  color: #10210f;
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.3;
  text-align: start;
  overflow-wrap: anywhere;
}

.ai-bubble--second {
  align-self: flex-end;
  border-end-start-radius: 1rem;
  border-end-end-radius: 0.25rem;
  background: #d9fdd3;
}

.ai-bubble__name {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 800;
  color: #0b7a55;
}

.ai-note {
  margin: 0.4rem 0 0;
  max-width: 19rem;
  font-size: 0.88rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--s-muted);
  text-align: center;
  align-self: center;
}

.ai-single {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
}

.ai-single__emoji {
  font-size: 4.2rem;
  line-height: 1.2;
}

@media (max-height: 640px) {
  .ai-single__emoji {
    font-size: 2.6rem;
  }
}

.ai-single__line {
  margin: 0;
  max-width: 19rem;
  font-size: 1.3rem;
  font-weight: 800;
  line-height: 1.35;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.ai-quote {
  max-width: 20rem;
  margin: 0.6rem 0 0;
  padding: 1.2rem 1.25rem;
  border-radius: 1.3rem;
  border-end-start-radius: 0.3rem;
  background: #fff;
  color: #3d0a25;
  font-size: 1.35rem;
  font-weight: 800;
  line-height: 1.28;
  text-align: start;
  overflow-wrap: anywhere;
  rotate: -2deg;
}

.ai-quote__by {
  margin: 0.3rem 0 0;
  font-size: 1.1rem;
  font-weight: 900;
  color: var(--s-accent);
}

.ai-name {
  margin: 0;
  max-width: 20rem;
  font-size: 2.3rem;
  font-weight: 900;
  line-height: 1.08;
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.ai-name__other {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  font-weight: 800;
}
</style>
