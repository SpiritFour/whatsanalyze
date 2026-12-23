<template>
  <WrappedStoryContainer
    theme="lime"
    :eyebrow="t('results.story.ai.eyebrow')"
    :title="t('results.story.ai.title')"
  >
    <div
      v-if="aiSlides"
      class="ai-list"
      :class="{ 'ai-list--compact': aiSlides.awards.length > 3 }"
      data-testid="ai-awards"
    >
      <div
        v-for="(award, index) in aiSlides.awards"
        :key="award.alias"
        class="ai-row story-card story-in"
        :style="{ '--i': index * 2 + 2 }"
      >
        <span class="ai-row__emoji story-pop" :style="{ '--i': index * 2 + 3 }">
          {{ award.emoji }}
        </span>
        <div class="min-w-0">
          <p class="ai-row__name">{{ award.alias }}</p>
          <p class="ai-row__title">{{ award.title }}</p>
          <p class="ai-row__text">{{ award.reason }}</p>
        </div>
      </div>
    </div>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { useWrappedStory } from "~/composables/useWrappedStory";
import { aiSlides } from "~/utils/wrapped/aiSlides";

const { t } = useWrappedStory();
</script>

<style>
/* Shared by the AI's three slides. */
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

.ai-list--compact .ai-row {
  padding: 0.45rem 0.8rem;
}

.ai-list--compact .ai-row__emoji {
  font-size: 1.6rem;
}

.ai-list--compact .ai-row__title {
  font-size: 0.98rem;
}

.ai-list--compact .ai-row__text {
  font-size: 0.74rem;
}
</style>
