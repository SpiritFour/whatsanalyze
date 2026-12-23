<template>
  <WrappedStoryContainer
    theme="night"
    :eyebrow="t('results.story.ai.eyebrow')"
    :title="t('results.story.ai.forecast', { year: Number(year) + 1 })"
  >
    <div class="ai-list" data-testid="ai-forecast">
      <div class="ai-row story-card story-in" style="--i: 2">
        <span class="ai-row__emoji story-pop" style="--i: 3">🔮</span>
        <p class="ai-line">{{ aiSlides?.forecast }}</p>
      </div>
      <div
        v-if="aiSlides?.gag"
        class="ai-row story-card story-in"
        style="--i: 4"
      >
        <span class="ai-row__emoji story-pop" style="--i: 5">🤡</span>
        <div class="min-w-0">
          <p class="ai-row__name">{{ t("results.story.ai.gag") }}</p>
          <p class="ai-line">{{ aiSlides.gag }}</p>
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

<style scoped>
.ai-line {
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.35;
  overflow-wrap: anywhere;
}
</style>
