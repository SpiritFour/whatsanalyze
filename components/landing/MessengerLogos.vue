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
      <li v-for="app in SUPPORTED_MESSENGERS" :key="app.id">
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
    </ul>
  </div>
</template>

<script setup>
import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

defineProps({ modelValue: { type: String, required: true } });
defineEmits(["update:modelValue"]);
</script>

<style lang="scss" scoped>
.messenger-logos {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.6rem 0.9rem;
  margin-top: 1.4rem;
}

.messenger-logos__label {
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(245, 245, 247, 0.5);
}

.messenger-logos__list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.messenger-logos__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.8rem 0.35rem 0.55rem;
  border: 1px solid rgba(245, 245, 247, 0.14);
  border-radius: 999px;
  background: transparent;
  color: rgba(245, 245, 247, 0.78);
  font-size: 0.85rem;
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
    border-color: var(--brand);
    background-color: color-mix(in srgb, var(--brand) 18%, transparent);
    color: var(--brand);
    font-weight: 700;
  }
}

.messenger-logos__logo {
  width: 1.15rem;
  height: 1.15rem;
  color: var(--brand);
}
</style>
