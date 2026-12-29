<template>
  <!-- The same spot in both groups: from here on the page differs -->
  <div ref="spot" class="film-spot" aria-hidden="true"></div>
  <LandingSection
    id="ai-video"
    theme="white"
    title="Understand them. And yourself."
  >
    <LazyLandingVideo
      hydrate-on-visible
      src="/video/your-context-en.mp4"
      poster="/video/your-context-en.webp"
      label="How to really understand someone, and yourself, with your chats: AI reads Leo's chat with Emma"
      note="AI-generated video. Emma and Leo are not real, and their chat is made up."
      tool-name="ai"
      :arm="arm"
    />
  </LandingSection>
</template>

<script setup lang="ts">
/**
 * The film on the English AI page, shown to half of the visitors
 * (utils/ai/filmTest.js). The page is prerendered with it; a script in the
 * head draws the group before the first paint, and the styles below hide the
 * film from the other half.
 */
import { onBeforeUnmount, onMounted, ref } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { FILM_TEST, filmArm, filmScript } from "~/utils/ai/filmTest";

if (import.meta.server)
  useHead({ script: [{ innerHTML: filmScript(), tagPosition: "head" }] });

// Before the first render, for a visitor who comes from another page of ours.
const arm = import.meta.client ? filmArm() : null;

const spot = ref<HTMLElement | null>(null);
let reached: IntersectionObserver | undefined;
onMounted(() => {
  if (!arm) return;
  analyticsTools.aiFilmTest(FILM_TEST, arm, "visit");
  if (!spot.value || !("IntersectionObserver" in window)) return;
  reached = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    reached?.disconnect();
    analyticsTools.aiFilmTest(FILM_TEST, arm, "reached");
  });
  reached.observe(spot.value);
});
onBeforeUnmount(() => reached?.disconnect());
</script>

<!-- Not scoped: the group is on <html>. -->
<style lang="scss">
#ai-video {
  /* A link to it opens with the heading below the page's header. */
  scroll-margin-top: 56px;
}

html[data-film-arm$="control"] #ai-video {
  display: none;
}

.film-spot {
  height: 1px;
  margin-bottom: -1px;
}
</style>
