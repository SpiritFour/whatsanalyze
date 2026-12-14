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
      <!-- Every app, as its logo alone and quiet under a centered label: the
           name is for screen readers and the tooltip. -->
      <li v-for="app in messengers" :key="app.id">
        <button
          type="button"
          class="messenger-logos__badge"
          :aria-pressed="app.id === modelValue"
          :title="app.name"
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
          <span class="messenger-logos__name sr-only">{{ app.name }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { browserRegion, messengersByUse } from "~/utils/messengers/popularity";

defineProps({
  modelValue: { type: String, required: true },
});

const { locale } = useI18n();
// Known only in the browser: the prerendered page orders by language alone.
const region = ref(null);
onMounted(() => {
  region.value = browserRegion(locale.value, navigator.languages);
});
// WhatsApp first, then the apps most used where the visitor is
// (utils/messengers/popularity.js has the data behind the order).
const messengers = computed(() => messengersByUse(locale.value, region.value));
defineEmits(["update:modelValue"]);
</script>

<style lang="scss" scoped>
.messenger-logos {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  margin-top: 0.65rem;
}

.messenger-logos__label {
  font-size: 0.55rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $wa-ink-invert-faint;
  opacity: 0.6;
}

.messenger-logos__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.messenger-logos__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.75rem;
  height: 1.75rem;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  color: $wa-ink-invert-faint;
  opacity: 0.6;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    border-color 0.4s ease,
    background-color 0.4s ease,
    color 0.2s ease,
    opacity 0.2s ease;

  &:hover,
  &:focus-visible {
    opacity: 1;
    color: #ffffff;
    border-color: var(--brand);
  }

  &:focus-visible {
    outline: 2px solid var(--brand);
    outline-offset: 3px;
  }

  &[aria-pressed="true"] {
    opacity: 0.9;
    border-color: color-mix(in srgb, var(--brand) 25%, transparent);
    background-color: color-mix(in srgb, var(--brand) 6%, transparent);
    color: var(--brand);
  }
}

.messenger-logos__logo {
  width: 0.85rem;
  height: 0.85rem;
}
</style>
