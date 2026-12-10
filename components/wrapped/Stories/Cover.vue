<template>
  <WrappedStoryContainer theme="ink">
    <template #bg>
      <span
        v-for="(floater, index) in floaters"
        :key="index"
        class="cover-floater"
        :style="floater.style"
      >
        {{ floater.emoji }}
      </span>
    </template>

    <p class="story-eyebrow story-in">WhatsApp Wrapped</p>
    <div class="cover-year story-big story-pop" style="--i: 1">{{ year }}</div>
    <p class="cover-names story-in" style="--i: 3">{{ title }}</p>
    <p class="story-muted story-in" style="--i: 4">
      {{ t("results.story.cover.kicker") }}
    </p>
    <p v-if="isSample" class="story-chip story-in mt-2" style="--i: 5">
      {{ t("results.story.sampleBadge") }}
    </p>
    <!-- Asked first, before the story: who the reader is, so the slides can
         say "you" to the right person. -->
    <div
      v-if="askMe"
      class="cover-picture story-in"
      style="--i: 6"
      data-testid="me-question"
    >
      <p class="cover-picture__title">
        👋 {{ t("results.story.me.askTitle") }}
      </p>
      <p class="cover-picture__text">
        {{ t("results.story.me.askText") }}
      </p>
      <div class="cover-me__people">
        <button
          v-for="person in people"
          :key="person.name"
          type="button"
          class="story-btn story-btn--small"
          @click="answerMe(person.name)"
        >
          {{ person.short }}
        </button>
      </div>
      <button
        type="button"
        class="story-btn story-btn--ghost story-btn--small mt-2 w-full"
        @click="answerMe(null)"
      >
        {{ t("results.story.me.skip") }}
      </button>
    </div>
    <!-- Asked once, before the story: the illustrated picture for the end is
         drawn while the reader watches (utils/wrapped/picture.ts). -->
    <div
      v-else-if="askPicture"
      class="cover-picture story-in"
      style="--i: 6"
      data-testid="picture-consent"
    >
      <p class="cover-picture__title">
        🎨 {{ t("results.story.picture.askTitle") }}
      </p>
      <p class="cover-picture__text">
        {{ t("results.story.picture.askText") }}
      </p>
      <div class="cover-picture__actions">
        <button type="button" class="story-btn" @click="answer(true)">
          {{ t("results.story.picture.yes") }}
        </button>
        <button
          type="button"
          class="story-btn story-btn--ghost"
          @click="answer(false)"
        >
          {{ t("results.story.picture.no") }}
        </button>
      </div>
    </div>
    <p v-else class="cover-hint story-in" style="--i: 8">
      {{ t("results.story.hint") }}
    </p>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { computed, onMounted } from "vue";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { useStoryContext, useStoryControls } from "~/utils/wrapped/story";

const { topEmojis, year, names, people, chatTitle, t } = useWrappedStory();
const context = useStoryContext();
const controls = useStoryControls();
const isSample = computed(() => context?.isSample.value ?? false);

/** The picture question, on the reader's own story until they answer it. */
const askPicture = computed(() => context?.picture?.ask.value ?? false);
/** "Which one is you?", on the reader's own story until they answer it. */
const askMe = computed(() => context?.me?.ask.value ?? false);

// The story waits for the answers; tapping on skips them, and they are asked
// again next time.
onMounted(() => {
  if (askMe.value) controls.pause("me");
  if (askPicture.value) controls.pause("picture");
});
function answerMe(name: string | null) {
  context?.me?.answer(name);
  controls.resume("me");
  // The picture question comes next, on this same slide.
  if (!askPicture.value) controls.next();
}
function answer(granted: boolean) {
  context?.picture?.answer(granted);
  controls.resume("picture");
  controls.next();
}

const title = computed(() => (names.value.length ? chatTitle() : ""));

// The chat's own favourite emoji, drifting behind the year.
const SPOTS = [
  { left: "8%", top: "16%", size: 2.6, delay: 0 },
  { left: "76%", top: "12%", size: 2, delay: -3 },
  { left: "82%", top: "58%", size: 3, delay: -1.5 },
  { left: "6%", top: "66%", size: 2.2, delay: -4.5 },
  { left: "44%", top: "82%", size: 1.8, delay: -2.2 },
];
const floaters = computed(() => {
  const emojis = topEmojis.value.map((entry) => entry.emoji);
  if (!emojis.length) return [];
  return SPOTS.map((spot, index) => ({
    emoji: emojis[index % emojis.length],
    style: {
      left: spot.left,
      top: spot.top,
      fontSize: `${spot.size}rem`,
      animationDelay: `${spot.delay}s`,
    },
  }));
});
</script>

<style scoped>
.cover-picture {
  margin-top: 1rem;
  max-width: 22rem;
  padding: 0.9rem 1rem;
  border-radius: 1rem;
  /* Dense enough that the drifting emoji behind don't cross the text */
  background: rgb(8 20 24 / 0.86);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border: 1px solid rgb(255 255 255 / 0.16);
  position: relative;
  z-index: 1;
  text-align: left;
}

.cover-picture__title {
  margin: 0;
  font-weight: 800;
  font-size: 1.05rem;
}

.cover-picture__text {
  margin: 0.35rem 0 0.75rem;
  font-size: 0.85rem;
  line-height: 1.35;
  opacity: 0.85;
}

.cover-me__people {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  /* A big group scrolls instead of pushing the slide off the screen */
  max-height: 11rem;
  overflow-y: auto;
}

.cover-me__people .story-btn {
  flex: 1 1 auto;
}

.cover-picture__actions {
  display: flex;
  gap: 0.5rem;
}

.cover-picture__actions .story-btn {
  flex: 1;
}

.cover-year {
  font-size: 7rem;
  font-size: min(36cqw, 11rem);
  background: linear-gradient(115deg, #d6ff3f 0%, #25d366 55%, #7df9c9 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding: 0.05em 0.04em;
}

.cover-names {
  margin: 0.25rem 0 0;
  font-size: 1.7rem;
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.cover-hint {
  position: absolute;
  bottom: 1.5rem;
  left: 0;
  right: 0;
  margin: 0;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--s-muted);
}

.cover-floater {
  position: absolute;
  opacity: 0.5;
  animation: cover-float 7s ease-in-out infinite alternate;
}

@keyframes cover-float {
  from {
    transform: translateY(0) rotate(-8deg);
  }
  to {
    transform: translateY(-22px) rotate(10deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover-floater {
    animation: none;
  }
}
</style>
