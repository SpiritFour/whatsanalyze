<template>
  <!-- Plays only when someone presses play: until then the page loads the
       preview image, not the film. -->
  <figure ref="figure" class="landing-video">
    <video
      controls
      playsinline
      preload="none"
      width="720"
      height="1280"
      :poster="poster"
      :src="src"
      :aria-label="label"
      @play.once="track('play')"
      @ended.once="track('end')"
    ></video>
    <figcaption>{{ note }}</figcaption>
  </figure>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";

const props = defineProps<{
  src: string;
  poster: string;
  /** What the film shows, for screen readers */
  label: string;
  /** The line below it: that it is AI-generated */
  note: string;
  /** `tool_name` of its `tool_video` events */
  toolName: string;
  /** The visitor's group, where the film is part of a test */
  arm?: string | null;
}>();

const track = (step: "view" | "play" | "end") =>
  analyticsTools.video(props.toolName, step, props.arm);

const figure = ref<HTMLElement | null>(null);
let seen: IntersectionObserver | undefined;
onMounted(() => {
  if (!figure.value || !("IntersectionObserver" in window)) return;
  seen = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      seen?.disconnect();
      track("view");
    },
    { threshold: 0.5 },
  );
  seen.observe(figure.value);
});
onBeforeUnmount(() => seen?.disconnect());
</script>

<style lang="scss" scoped>
.landing-video {
  max-width: 320px;
  margin: 2.5rem auto 0;

  video {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 9 / 16;
    border-radius: 18px;
    background: #000;
  }

  figcaption {
    margin-top: 0.75rem;
    font-size: 0.85rem;
    color: var(--landing-muted);
  }
}
</style>
