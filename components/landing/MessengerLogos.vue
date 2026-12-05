<template>
  <nav class="messenger-logos" :aria-label="$t('homeLanding.worksWith')">
    <span class="messenger-logos__label mono-label">{{
      $t("homeLanding.worksWith")
    }}</span>
    <ul class="messenger-logos__list">
      <li v-for="(app, i) in messengers" :key="app.id">
        <NuxtLink
          :to="localePath(app.guide)"
          :class="[
            'messenger-logos__link',
            { 'messenger-logos__link--active': i === active },
          ]"
          :style="{ '--brand': app.color }"
          :title="$t('homeLanding.howToExport', { messenger: app.name })"
        >
          <svg
            class="messenger-logos__logo"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path :d="app.logo" fill="currentColor" />
          </svg>
          <span class="messenger-logos__name">{{ app.name }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script>
import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

export default {
  name: "MessengerLogos",
  props: {
    // The app the title names right now, lit up to match.
    active: { type: Number, default: -1 },
  },
  setup() {
    return { messengers: SUPPORTED_MESSENGERS, localePath: useLocalePath() };
  },
};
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

.messenger-logos__link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.35rem 0.8rem 0.35rem 0.55rem;
  border: 1px solid rgba(245, 245, 247, 0.14);
  border-radius: 999px;
  color: rgba(245, 245, 247, 0.78);
  font-size: 0.85rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    border-color 0.4s ease,
    background-color 0.4s ease,
    color 0.2s ease;

  &:hover,
  &:focus-visible {
    color: #ffffff;
    border-color: var(--brand);
  }
}

.messenger-logos__logo {
  width: 1.15rem;
  height: 1.15rem;
  color: var(--brand);
}

.messenger-logos__link--active {
  border-color: color-mix(in srgb, var(--brand) 60%, transparent);
  background-color: color-mix(in srgb, var(--brand) 12%, transparent);
}
</style>
