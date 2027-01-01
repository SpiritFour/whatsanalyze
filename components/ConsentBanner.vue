<template>
  <!-- Not modal: the page stays usable while it waits, and no answer counts
       as no (plugins/google-analytics.client.ts). Fixed to the viewport, so
       html2canvas must not paint it into a downloaded image. -->
  <section
    ref="root"
    class="consent"
    role="dialog"
    aria-modal="false"
    aria-labelledby="consent-title"
    aria-describedby="consent-text"
    tabindex="-1"
    data-testid="consent-banner"
    data-html2canvas-ignore
  >
    <div class="consent__body">
      <h2 id="consent-title" class="consent__title">
        {{ $t("consent.title") }}
      </h2>
      <p id="consent-text" class="consent__text">
        {{ $t("consent.text") }}
        <NuxtLink
          class="consent__link"
          :to="{ path: localePath('/impressum'), hash: '#google-analytics' }"
          >{{ $t("consent.policyLink") }}</NuxtLink
        >
      </p>
      <p v-if="choice" class="consent__current">
        {{
          choice === "granted"
            ? $t("consent.currentGranted")
            : $t("consent.currentDenied")
        }}
      </p>
    </div>
    <!-- The same size, the same look, side by side: saying no has to be
         exactly as easy as saying yes. -->
    <div class="consent__actions">
      <button
        type="button"
        class="consent__button"
        data-testid="consent-reject"
        @click="decide('denied')"
      >
        {{ $t("consent.reject") }}
      </button>
      <button
        type="button"
        class="consent__button"
        data-testid="consent-accept"
        @click="decide('granted')"
      >
        {{ $t("consent.accept") }}
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useConsent } from "~/composables/useConsent";

const localePath = useLocalePath();
const { choice, decide } = useConsent();
const root = ref<HTMLElement | null>(null);

// Opened again from the footer: take the keyboard there. On a first visit it
// stays where it is, so the banner does not pull anyone away from the page.
onMounted(() => {
  if (choice.value !== null) root.value?.focus();
});
</script>

<style lang="scss" scoped>
.consent {
  position: fixed;
  z-index: 2000;
  left: 8px;
  right: 8px;
  bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  display: flex;
  flex-direction: column;
  // Short on a phone: the home page's "Select Chat File" and "Try With Sample
  // Chat" sit just above the bottom of a 375×812 screen and have to stay in
  // sight while this waits for an answer.
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid $wa-border-invert;
  border-radius: $wa-radius-lg;
  background: $wa-surface-dark;
  color: $wa-ink-invert-muted;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
  font-size: 0.8rem;
  line-height: 1.45;

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid $wa-accent-light;
    outline-offset: 2px;
  }

  // A bar along the bottom with the buttons beside the text, on tablets and
  // small laptops.
  @media (min-width: 720px) {
    left: 50%;
    right: auto;
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    width: min(920px, calc(100vw - 32px));
    transform: translateX(-50%);
    flex-direction: row;
    align-items: center;
    gap: 20px;
    padding: 14px 18px;
    font-size: 0.85rem;
  }

  // A card in the bottom-left corner where the screen is wide enough for it
  // to stay clear of the page's centred column, upload box included. Left,
  // because the "Write us" tab is on the right edge.
  @media (min-width: 1200px) {
    left: 16px;
    width: 300px;
    transform: none;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 16px 18px;
  }
}

.consent__body {
  min-width: 0;
}

// The text says what it is about from its first words; a phone can spare
// the line, a wider screen shows the heading as well. Still the dialog's
// accessible name either way.
.consent__title {
  display: none;
  margin: 0 0 2px;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.3;
  color: $wa-ink-invert;

  @media (min-width: 720px) {
    display: block;
  }
}

.consent__text,
.consent__current {
  margin: 0;
}

.consent__current {
  margin-top: 4px;
  color: $wa-ink-invert-faint;
}

.consent__link {
  color: $wa-accent-light;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.consent__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  flex-shrink: 0;

  @media (min-width: 720px) {
    grid-template-columns: repeat(2, minmax(7.5rem, auto));
  }

  @media (min-width: 1200px) {
    grid-template-columns: 1fr 1fr;
  }
}

.consent__button {
  min-height: 38px;
  padding: 0 1rem;
  border: 1px solid $wa-accent;
  border-radius: $wa-radius-pill;
  background: $wa-accent;
  color: #ffffff;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease;

  &:hover {
    background: $wa-accent-dark;
  }

  &:focus-visible {
    outline: 2px solid $wa-accent-light;
    outline-offset: 2px;
  }
}
</style>
