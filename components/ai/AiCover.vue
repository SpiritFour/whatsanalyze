<template>
  <div ref="root" class="cover">
    <!-- Made from the reading, so the reading looks finished at once; the
         picture fades in over it. Same box either way: nothing jumps. -->
    <div class="cover__stand-in">
      <span v-if="names" class="cover__names">{{ names }}</span>
      <strong class="cover__vibe" v-bind="written">{{ vibe }}</strong>
      <span v-if="state === 'locked'" class="cover__status">
        <AppIcon name="mdi-lock-outline" size="14" />
        {{ t("toolsAi.coverLocked") }}
      </span>
      <span v-else-if="state === 'drawing'" class="cover__status" role="status">
        {{ t("toolsAi.coverDrawing") }}
      </span>
      <span v-else-if="failed" class="cover__status" role="status">
        {{ t(FAILED[failed]) }}
        <button
          v-if="failed === 'retry'"
          type="button"
          class="cover__retry"
          @click="emit('retry')"
        >
          {{ t("toolsAi.shareRetry") }}
        </button>
      </span>
    </div>
    <NuxtLink
      v-if="state === 'locked'"
      class="cover__open"
      :to="subscribeTo"
      :aria-label="t('toolsAi.coverLocked')"
      @click="emit('subscribe')"
    />

    <template v-if="picture">
      <button
        type="button"
        class="cover__open"
        :aria-label="t('toolsAi.coverWhole')"
        @click="whole = true"
      >
        <img
          class="cover__picture"
          :class="{ 'cover__picture--in': loaded }"
          :src="picture"
          :alt="t('toolsAi.imageAlt', { vibe })"
          width="1080"
          height="1620"
          @load="loaded = true"
        />
      </button>
      <template v-if="loaded">
        <button
          v-if="shareable"
          type="button"
          class="cover__pill cover__pill--share"
          :aria-label="t('toolsAi.coverShare')"
          @click="emit('share')"
        >
          <AppIcon name="mdi-share-variant" size="16" />
        </button>
        <span class="cover__pill cover__pill--whole" aria-hidden="true">
          {{ t("toolsAi.coverWhole") }}
          <AppIcon name="mdi-arrow-expand" size="14" />
        </span>
      </template>
    </template>

    <UiDialog v-model="whole" width="480">
      <img
        class="cover__whole"
        :src="picture!"
        :alt="t('toolsAi.imageAlt', { vibe })"
        width="1080"
        height="1620"
        @click="whole = false"
      />
      <p class="cover__note">{{ t("toolsAi.coverDrawnBy") }}</p>
    </UiDialog>

    <!-- The picture arrived after the reader scrolled on: say so, once -->
    <button
      v-if="toast"
      type="button"
      class="cover__toast"
      aria-live="polite"
      @click="backUp"
    >
      <AppIcon name="mdi-arrow-up" size="16" />
      {{ t("toolsAi.coverReady") }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";

/**
 * The reading's cover: its share picture, cropped to 4:3, above the answer.
 * Until the picture is there (or for a free preview, instead of it), a cover
 * made from the reading itself: names, vibe and what is happening.
 */
const props = defineProps<{
  picture: string | null;
  /** What the stand-in says: drawing, nothing (failed), or Pro-only. */
  state: "drawing" | "still" | "locked";
  vibe: string;
  people: string[];
  /** The reading's own lang/dir, for the vibe. */
  written: Record<string, string>;
  /** Drawing failed, and why. */
  failed?: "retry" | "limit" | "refused" | null;
  /** The share icon on the corner: only where there is a link to share. */
  shareable?: boolean;
  subscribeTo?: string;
}>();
const emit = defineEmits<{ share: []; subscribe: []; retry: [] }>();
const FAILED = {
  retry: "toolsAi.coverFailed",
  limit: "toolsAi.coverNoMore",
  refused: "toolsAi.shareCardRefused",
} as const;
const { t } = useI18n();

const root = ref<HTMLElement | null>(null);
const loaded = ref(false);
const whole = ref(false);
const toast = ref(false);
let toastTimer: ReturnType<typeof setTimeout> | undefined;

const names = computed(() => props.people.slice(0, 4).join(" · "));

watch(
  () => props.picture,
  (now, before) => {
    loaded.value = false;
    if (!now || before) return;
    // Only when the cover is out of sight above: otherwise they see it.
    if ((root.value?.getBoundingClientRect().bottom ?? 0) > 0) return;
    toast.value = true;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toast.value = false), 8000);
  },
);
onBeforeUnmount(() => clearTimeout(toastTimer));

function backUp() {
  toast.value = false;
  root.value?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>

<style scoped lang="scss">
.cover {
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: 40rem;
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
  background: radial-gradient(
    120% 90% at 75% 30%,
    #60d8bd 0,
    #227373 45%,
    #022e40 100%
  );
}

.cover__stand-in {
  position: absolute;
  inset: auto 1.1rem 1.1rem;
  display: grid;
  gap: 0.4rem;
  color: #fff;
  text-decoration: none;
}

.cover__names {
  font:
    600 0.7rem/1 ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.8;
}

.cover__vibe {
  font-size: 1.4rem;
  line-height: 1.2;
  font-weight: 700;
  text-wrap: balance;
}

.cover__status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  opacity: 0.85;
}

.cover__retry {
  padding: 0.3rem 0.8rem;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 999px;
  background: none;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.cover__open {
  position: absolute;
  inset: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}

.cover__picture {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* The band between the title (top ~21%) and the caption (from ~78%):
     the drawing alone, no half-cut text. */
  object-position: 50% 45%;
  opacity: 0;
  transition: opacity 0.8s ease;

  &--in {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cover__picture {
    transition: none;
  }
}

.cover__pill {
  position: absolute;
  bottom: 0.65rem;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.7rem;
  border: 0;
  border-radius: 999px;
  background: rgba(13, 20, 24, 0.62);
  backdrop-filter: blur(6px);
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1;
  pointer-events: none;

  &--share {
    inset-inline-start: 0.65rem;
    padding: 0.55rem;
    cursor: pointer;
    pointer-events: auto;
  }

  &--whole {
    inset-inline-end: 0.65rem;
  }
}

.cover__whole {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 14px;
  cursor: zoom-out;
}

.cover__note {
  margin: 0.6rem 0 0;
  padding: 0.6rem 0.9rem;
  border-radius: 12px;
  background: #fff;
  color: rgba(29, 29, 31, 0.7);
  font-size: 0.85rem;
  line-height: 1.4;
}

.cover__toast {
  position: fixed;
  /* just under the sticky site header */
  top: calc(env(safe-area-inset-top, 0px) + 4.75rem);
  left: 50%;
  transform: translateX(-50%);
  z-index: 110;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1rem;
  border: 0;
  border-radius: 999px;
  background: rgba(2, 46, 64, 0.9);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
  cursor: pointer;
}
</style>
