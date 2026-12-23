<template>
  <WrappedStoryContainer
    theme="ocean"
    :eyebrow="t('results.story.ai.eyebrow')"
    :title="t('results.story.ai.chapters', { year })"
  >
    <div class="ai-list" data-testid="ai-chapters">
      <div
        v-for="(chapter, index) in aiSlides?.chapters ?? []"
        :key="index"
        class="ai-row story-card story-in"
        :style="{ '--i': index * 2 + 2 }"
      >
        <div class="min-w-0">
          <p class="ai-row__name">{{ chapter.when }}</p>
          <p class="ai-row__title">{{ chapter.title }}</p>
          <p class="ai-row__text">{{ chapter.text }}</p>
        </div>
      </div>
    </div>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { useWrappedStory } from "~/composables/useWrappedStory";
import { aiSlides } from "~/utils/wrapped/aiSlides";

const { year, t } = useWrappedStory();
</script>
