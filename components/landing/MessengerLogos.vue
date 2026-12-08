<template>
  <div
    class="messenger-logos"
    role="group"
    :aria-label="$t('homeLanding.worksWith')"
  >
    <span class="messenger-logos__label mono-label">{{
      $t("homeLanding.worksWith")
    }}</span>
    <ul class="messenger-logos__list">
      <li v-for="app in visible" :key="app.id">
        <button
          type="button"
          class="messenger-logos__badge"
          :aria-pressed="app.id === modelValue"
          :style="{ '--brand': app.color }"
          @click="$emit('update:modelValue', app.id)"
        >
          <svg
            class="messenger-logos__logo"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path :d="app.logo" fill="currentColor" />
          </svg>
          <span class="messenger-logos__name">{{ app.name }}</span>
        </button>
      </li>
      <li v-if="hiddenCount > 0">
        <button
          type="button"
          class="messenger-logos__badge messenger-logos__more"
          data-testid="messengers-more"
          aria-expanded="false"
          :aria-label="$t('homeLanding.moreMessengers', { count: hiddenCount })"
          @click="showAll"
        >
          +{{ hiddenCount }}
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { analyticsChat } from "~/composables/useAnalytics";
import {
  browserRegion,
  messengersByUse,
  shownMessengers,
} from "~/utils/messengers/popularity";

const props = defineProps({
  modelValue: { type: String, required: true },
  // The app a messenger page is about (the Signal analyzer: "signal"),
  // shown even when another app is picked.
  pageMessenger: { type: String, default: null },
});

const { locale } = useI18n();
// Known only in the browser: the prerendered page orders by language alone.
const region = ref(null);
onMounted(() => {
  region.value = browserRegion(locale.value, navigator.languages);
});
const messengers = computed(() => messengersByUse(locale.value, region.value));
// WhatsApp and the two apps most used where the visitor is; the rest behind
// "+N" (utils/messengers/popularity.js has the data behind the order).
const expanded = ref(false);
const visible = computed(() =>
  expanded.value
    ? messengers.value
    : shownMessengers(messengers.value, [
        props.modelValue,
        props.pageMessenger,
      ]),
);
const hiddenCount = computed(
  () => messengers.value.length - visible.value.length,
);
const showAll = () => {
  analyticsChat.messengersExpanded(hiddenCount.value);
  expanded.value = true;
};
defineEmits(["update:modelValue"]);
</script>

<style lang="scss" scoped>
.messenger-logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.15rem 0.5rem;
  margin-top: 0.65rem;
}

.messenger-logos__label {
  font-size: 0.65rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $wa-ink-invert-faint;
}

.messenger-logos__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.125rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.messenger-logos__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 2rem;
  padding: 0.15rem 0.4rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: $wa-ink-invert-muted;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.4s ease,
    background-color 0.4s ease,
    color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #ffffff;
    border-color: var(--brand);
  }

  &:focus-visible {
    outline: 2px solid var(--brand);
    outline-offset: 3px;
  }

  &[aria-pressed="true"] {
    border-color: color-mix(in srgb, var(--brand) 40%, transparent);
    background-color: color-mix(in srgb, var(--brand) 8%, transparent);
    color: var(--brand);
  }
}

.messenger-logos__more {
  font-variant-numeric: tabular-nums;
}

.messenger-logos__logo {
  width: 0.78rem;
  height: 0.78rem;
}
</style>
