<template>
  <!-- The AI is writing the cards. Where the reader's card and the share
       button were, big enough not to be missed: a ring that turns, and the
       cards that are coming one after the other. -->
  <div class="ai-loading" role="status" data-testid="ai-working">
    <div class="ai-loading__ring" aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" />
        <circle cx="50" cy="50" r="45" class="ai-loading__arc" />
      </svg>
      <span :key="step" class="ai-loading__emoji">{{ card.emoji }}</span>
    </div>
    <p class="ai-loading__title">{{ t("results.story.ai.working") }}</p>
    <p class="ai-loading__note">{{ t("results.story.ai.workingText") }}</p>
    <p class="ai-loading__card" aria-hidden="true">{{ card.title }}</p>
  </div>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { AI_CARDS, AI_CARD_EMOJIS, aiCardTitle } from "~/utils/wrapped/aiCards";

const { year, t } = useWrappedStory();

const step = ref(0);
const card = computed(() => {
  const { kind } = AI_CARDS[step.value % AI_CARDS.length];
  return {
    emoji: AI_CARD_EMOJIS[kind],
    title: aiCardTitle(kind, Number(year.value), t),
  };
});
let timer: ReturnType<typeof setInterval> | undefined;
onMounted(() => {
  timer = setInterval(() => step.value++, 2200);
});
onBeforeUnmount(() => clearInterval(timer));
</script>

<style scoped>
.ai-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-height: 15rem;
}

.ai-loading__ring {
  position: relative;
  display: grid;
  place-items: center;
  width: 9rem;
  height: 9rem;
  margin-bottom: 0.6rem;
}

.ai-loading__ring svg {
  position: absolute;
  inset: 0;
  animation: ai-turn 1.2s linear infinite;
}

.ai-loading__ring circle {
  fill: none;
  stroke: rgb(255 255 255 / 0.14);
  stroke-width: 8;
}

.ai-loading__ring .ai-loading__arc {
  stroke: #d6ff3f;
  stroke-dasharray: 90 193;
  stroke-linecap: round;
}

.ai-loading__emoji {
  font-size: 3.8rem;
  line-height: 1;
  animation: ai-pop 0.35s ease-out;
}

.ai-loading__title {
  margin: 0;
  font-size: 1.45rem;
  font-weight: 900;
  line-height: 1.15;
}

.ai-loading__note {
  margin: 0;
  font-size: 0.9rem;
  color: var(--s-muted);
}

.ai-loading__card {
  margin: 0.3rem 0 0;
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  background: rgb(255 255 255 / 0.1);
  font-size: 0.85rem;
  font-weight: 800;
}

@keyframes ai-turn {
  to {
    rotate: 360deg;
  }
}

@keyframes ai-pop {
  from {
    scale: 0.6;
    opacity: 0;
  }
}

/* Something still has to say that it is working: a slow pulse. */
@media (prefers-reduced-motion: reduce) {
  .ai-loading__ring svg {
    animation: ai-pulse 2s ease-in-out infinite alternate;
  }

  .ai-loading__emoji {
    animation: none;
  }
}

@keyframes ai-pulse {
  from {
    opacity: 0.4;
  }
}
</style>
