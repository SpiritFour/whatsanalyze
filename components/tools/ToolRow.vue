<template>
  <section
    class="tools-group"
    :class="{ 'tools-group--court': court }"
    :aria-label="title"
  >
    <h2 class="tools-group__tag" :class="{ 'tools-group__tag--court': court }">
      <AppIcon :name="icon" size="14" :color="color" />
      {{ title }}
    </h2>
    <div class="tools-group__row">
      <button
        ref="previous"
        type="button"
        :aria-label="t('toolsHub.previousTool', { group: title })"
        class="tools-group__arrow tools-group__arrow--previous"
        :disabled="!canBack"
        @click="move(-1)"
      >
        <AppIcon name="mdi-chevron-left" size="22" />
      </button>
      <button
        ref="next"
        type="button"
        :aria-label="t('toolsHub.nextTool', { group: title })"
        class="tools-group__arrow tools-group__arrow--next"
        :disabled="!canForward"
        @click="move(1)"
      >
        <AppIcon name="mdi-chevron-right" size="22" />
      </button>
      <div
        ref="track"
        class="tools-group__track"
        :style="{ '--tool-count': tools.length }"
        @scroll.passive="updateEdges"
      >
        <NuxtLink
          v-for="tool in tools"
          :key="tool.to"
          :to="tool.to"
          class="tool-card"
          :class="{ 'tool-card--court': court }"
          @focus="revealCard"
          @click="tracker.hubClick(tool.title)"
        >
          <div class="tool-card__header">
            <div class="tool-card__icon-wrap" :style="{ background: tool.bg }">
              <AppIcon
                :name="tool.icon"
                :color="tool.color"
                :size="court ? 24 : 22"
              />
            </div>
            <span v-if="court" class="tool-card__court-badge">
              <AppIcon
                name="mdi-file-certificate-outline"
                size="12"
                class="mr-1"
              />
              PDF
            </span>
          </div>

          <h3 class="tool-card__title">{{ tool.title }}</h3>
          <p class="tool-card__desc">{{ tool.text }}</p>

          <div class="tool-card__footer">
            <span
              class="tool-card__action"
              :class="{ 'tool-card__action--court': court }"
            >
              {{ t("toolsHub.openTool") }}
              <AppIcon name="mdi-arrow-right" size="14" class="ml-1" />
            </span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { analyticsTools as tracker } from "~/composables/useAnalytics";
import type { SiteNavLink } from "~/composables/useSiteNav";

defineProps<{
  title: string;
  icon: string;
  color: string;
  tools: SiteNavLink[];
  court?: boolean;
}>();

const { t } = useI18n();
const track = ref<HTMLElement>();
const previous = ref<HTMLButtonElement>();
const next = ref<HTMLButtonElement>();
const canBack = ref(false);
const canForward = ref(false);
let observer: ResizeObserver;

// scrollLeft is negative in RTL and can be fractional at either end.
function updateEdges() {
  const row = track.value!;
  const offset = Math.abs(row.scrollLeft);
  canBack.value = offset > 1;
  canForward.value = offset < row.scrollWidth - row.clientWidth - 1;

  // A disappearing arrow must not send keyboard focus back to the page.
  if (!canBack.value && previous.value?.matches(":focus-visible")) {
    row
      .querySelector<HTMLAnchorElement>("a:first-child")
      ?.focus({ preventScroll: true });
  }
  if (!canForward.value && next.value?.matches(":focus-visible")) {
    row
      .querySelector<HTMLAnchorElement>("a:last-child")
      ?.focus({ preventScroll: true });
  }
}

// Tabbing to a partially visible link does not scroll it in every browser.
function revealCard(event: FocusEvent) {
  const card = event.currentTarget as HTMLElement;
  if (card.matches(":focus-visible")) {
    card.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "instant",
    });
  }
}

function move(direction: number) {
  const row = track.value!;
  const [first, second] = row.children;
  const step =
    second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  row.scrollBy({ left: direction * step });
}

onMounted(() => {
  observer = new ResizeObserver(updateEdges);
  observer.observe(track.value!);
});
onUnmounted(() => observer.disconnect());
</script>

<style lang="scss" scoped>
.tools-group {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  text-align: start;

  &--court {
    padding-top: 0.8rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }
}

.tools-group__tag {
  align-self: flex-start;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(245, 245, 247, 0.7);
  display: inline-flex;
  gap: 0.25rem;
  overflow-wrap: anywhere;
  align-items: center;
  background: rgba(255, 255, 255, 0.05);
  padding: 4px 12px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.08);

  &--court {
    color: #c7d2fe;
    background: rgba(129, 140, 248, 0.1);
    border-color: rgba(129, 140, 248, 0.25);
  }
}

.tools-group__row {
  position: relative;
}

.tools-group__arrow {
  position: absolute;
  z-index: 1;
  top: 50%;
  margin-top: -20px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: $wa-ink-invert;
  color: $wa-surface-dark;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.45);
  opacity: 0;
  pointer-events: none;

  &--previous {
    inset-inline-start: -18px;
  }

  &--next {
    inset-inline-end: -18px;
  }

  &:dir(rtl) .app-icon {
    transform: scaleX(-1);
  }

  &:disabled {
    display: none;
  }

  @media (hover: hover) and (pointer: fine) {
    .tools-group__row:hover & {
      opacity: 1;
      pointer-events: auto;
    }

    &:hover {
      background: $wa-accent-light;
    }
  }

  &:focus-visible {
    opacity: 1;
    pointer-events: auto;
    outline: 2px solid $wa-accent-light;
    outline-offset: 2px;
  }
}

.tools-group__track {
  // Fractional columns hint at the next card only when the row overflows.
  --columns: min(var(--tool-count), 5.35);
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% + 1rem) / var(--columns) - 1rem);
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-block: 0.5rem;
  margin-block: -0.5rem;

  &::-webkit-scrollbar {
    display: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    scroll-behavior: smooth;
  }

  @media (max-width: 1159px) {
    --columns: min(var(--tool-count), 4.4);
  }

  @media (max-width: 979px) {
    --columns: min(var(--tool-count), 3.4);
  }

  @media (max-width: 819px) {
    --columns: 2.4;
  }

  @media (max-width: 700px) {
    --columns: 1.3;
    // Show the preview to the screen edge and keep the last card inset.
    margin-inline-end: -1.5rem;
    padding-inline-end: 1.5rem;
  }
}

.tool-card {
  min-width: 0;
  overflow-wrap: anywhere;
  scroll-snap-align: start;
  scroll-margin-top: calc(var(--wa-header-height) + 1rem);

  &:focus-visible {
    outline: 2px solid $wa-accent-light;
    outline-offset: -3px;
  }

  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  text-decoration: none;
  color: inherit;
  transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
  cursor: pointer;

  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.22);
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.4);

    .tool-card__action {
      color: #ffffff;
      .app-icon {
        transform: translateX(3px);
      }
    }
  }

  &--court {
    background: linear-gradient(
      180deg,
      rgba(129, 140, 248, 0.07) 0%,
      rgba(255, 255, 255, 0.03) 100%
    );
    border: 1px solid rgba(129, 140, 248, 0.2);

    &:hover {
      border-color: rgba(129, 140, 248, 0.4);
      box-shadow: 0 16px 36px rgba(99, 102, 241, 0.2);
    }
  }
}

.tool-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.8rem;
}

.tool-card__icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tool-card__court-badge {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #c7d2fe;
  background: rgba(129, 140, 248, 0.15);
  border: 1px solid rgba(129, 140, 248, 0.3);
  padding: 3px 8px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
}

.tool-card__title {
  font-size: 1.08rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 0.4rem;
  line-height: 1.3;
}

.tool-card__desc {
  font-size: 0.84rem;
  line-height: 1.45;
  color: rgba(245, 245, 247, 0.68);
  margin-bottom: 1rem;
  flex-grow: 1;
}

.tool-card__footer {
  margin-top: auto;
}

.tool-card__action {
  font-size: 0.85rem;
  font-weight: 600;
  color: $c-blue-accent-light;
  display: inline-flex;
  align-items: center;
  transition: all 0.2s ease;

  .app-icon {
    transition: transform 0.2s ease;
  }

  &--court {
    color: #a5b4fc;
  }
}

@media (max-width: 700px) {
  .tools-group {
    gap: 0.6rem;
  }

  .tool-card {
    padding: 1rem;
  }

  .tool-card__header,
  .tool-card__desc {
    margin-bottom: 0.5rem;
  }
}
</style>
