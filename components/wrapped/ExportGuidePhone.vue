<template>
  <!-- A step's screenshot inside a phone frame, with a pointing hand on the
       thing to tap. The wrapper keeps the frame's aspect ratio so the image
       never shifts the layout while it loads. -->
  <div class="export-guide-phone relative mx-auto w-full">
    <span
      v-if="pointer"
      aria-hidden="true"
      class="export-guide-pointer pointer-events-none absolute z-20 drop-shadow-lg motion-safe:animate-bounce"
      :style="pointerStyle"
    >
      👇
    </span>
    <img
      :src="`/img/instructions/frame${system}.png`"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 z-10 w-full select-none"
      decoding="async"
      loading="lazy"
    />
    <img
      :src="src"
      :alt="alt"
      class="relative z-0 mx-auto block rounded-2xl"
      :style="screenStyle"
      decoding="async"
      loading="lazy"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { CSSProperties } from "vue";
import type { GuidePointer, GuideSystem } from "~/utils/wrapped/exportGuide";

const props = defineProps<{
  system: GuideSystem;
  src: string;
  alt: string;
  pointer?: GuidePointer;
}>();

// Where the screenshot sits inside each frame image. Percentages of the
// frame's width, so they hold at every size.
const SCREENS: Record<GuideSystem, CSSProperties> = {
  iOS: { width: "88%", marginTop: "5.3%" },
  Android: { width: "100%", marginTop: "0%" },
};

const screenStyle = computed(() => SCREENS[props.system]);

// `top`/`left` place the hand's top-left corner (see GUIDE_SCREENS). No
// centring transform: the bounce animation replaces `transform` while it
// runs, so the hand would sit elsewhere with reduced motion than without.
const pointerStyle = computed<CSSProperties>(() => ({
  top: "1rem",
  left: "50%",
  ...props.pointer,
}));
</script>

<style scoped>
.export-guide-phone {
  aspect-ratio: 854 / 1716;
  container-type: inline-size;
}

.export-guide-pointer {
  /* Scales with the phone, so the hand covers the same part of the
     screenshot on a phone as on a desktop. */
  font-size: clamp(1.5rem, 13.5cqi, 3rem);
}
</style>
