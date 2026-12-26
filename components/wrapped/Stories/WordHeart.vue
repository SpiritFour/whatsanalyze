<template>
  <WrappedStoryContainer
    theme="violet"
    :eyebrow="t('wordCloud')"
    :title="t('results.story.cloud.title')"
  >
    <div
      class="word-heart story-in"
      style="--i: 2"
      data-testid="wrapped-word-cloud"
    >
      <HeartCloudCanvas
        :words="words"
        :title="t('wordCloud')"
        :look="GLASS"
        animate
        @settled="landed = true"
      />
    </div>

    <button
      v-if="!isSample"
      type="button"
      class="story-btn story-btn--small story-in mt-1"
      style="--i: 4"
      :disabled="card.busy.value || !card.ready.value"
      data-testid="share-cloud"
      @click="card.share"
    >
      {{ t("results.story.card.share") }}
    </button>
    <p v-if="card.statusText.value" class="text-xs font-semibold">
      {{ card.statusText.value }}
    </p>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { computed, ref } from "vue";
import { GLASS } from "~/utils/heartCloud";
import HeartCloudCanvas from "~/components/charts/HeartCloudCanvas.vue";
import { useWrappedCard, useWrappedStory } from "~/composables/useWrappedStory";
import { useStoryContext } from "~/utils/wrapped/story";

/** The words of the story's year, packed into a heart. */
const { highlights, t } = useWrappedStory();
// The sample chat is nobody's to post, as on the closing slide.
const context = useStoryContext();
const isSample = computed(() => context?.isSample.value ?? false);
// The share image waits for the words to land, so it can't make them stutter.
const landed = ref(false);
const card = useWrappedCard("cloud", landed);

const words = computed(() =>
  (highlights.value?.cloud ?? []).map(({ word, count }) => ({
    text: word,
    value: count,
  })),
);
</script>

<style scoped>
/* The heart's own proportions. */
.word-heart {
  width: 100%;
  max-width: 520px;
  margin-top: 0.5rem;
  aspect-ratio: 480 / 417;
}
</style>
