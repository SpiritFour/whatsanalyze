<template>
  <!-- Wrapped season (WRAPPED_BANNER in config/wrapped.js): one line under
       the header on every page, so Wrapped is on the first screen wherever a
       visitor lands. It scrolls away with the page. Prerendered, so it is
       there from the first paint; a visitor who closed it loses it once the
       page is running. -->
  <div
    v-if="shown"
    class="wrapped-banner"
    :style="{ '--wrapped-banner-brand': messenger.color }"
    data-testid="wrapped-banner"
  >
    <NuxtLink :to="link" class="wrapped-banner__link" @click="track">
      <AppIcon
        name="mdi-star-four-points-outline"
        size="16"
        class="wrapped-banner__spark"
      />
      <span class="wrapped-banner__title">
        <MessengerLabel
          label="wrappedPromo.bannerTitle"
          :name="messenger.name"
          :year="year"
        />
      </span>
      <span class="wrapped-banner__cta">
        {{ $t("wrappedPromo.bannerCta") }}
        <AppIcon name="mdi-arrow-right" size="14" />
      </span>
    </NuxtLink>
    <button
      type="button"
      class="wrapped-banner__close"
      :aria-label="$t('common.close')"
      @click="dismiss"
    >
      <AppIcon name="mdi-close" size="16" />
    </button>
  </div>
</template>

<script setup>
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useAnalyzerMessenger } from "~/composables/useAnalyzerMessenger";
import { WRAPPED_BANNER } from "~/config/wrapped";
import {
  getSupportedMessenger,
  wrappedLandingLocation,
} from "~/utils/messengers/supported";
import { getTargetYear } from "~/utils/wrapped/dateUtils";

const DISMISSED_KEY = "wrappedBannerDismissed";

const route = useRoute();
const localePath = useLocalePath();
const { activeMessenger } = useAnalyzerMessenger();
const messenger = computed(() => getSupportedMessenger(activeMessenger.value));
const year = getTargetYear();
const link = computed(() =>
  localePath(wrappedLandingLocation(messenger.value.id)),
);

// Remembered per year, so next season's banner shows again.
const dismissed = ref(false);
onMounted(() => {
  try {
    dismissed.value = localStorage.getItem(DISMISSED_KEY) === String(year);
  } catch {
    // Storage blocked: the banner just stays.
  }
});

// Not where it leads, and not where a visitor is about to pay.
const shown = computed(
  () =>
    WRAPPED_BANNER &&
    !dismissed.value &&
    !/(^|\/)(wrapped|subscribe)(\/|$)/.test(route.path),
);

function track() {
  analyticsTools.ctaClick("wrapped_banner", "wrapped");
}

function dismiss() {
  dismissed.value = true;
  try {
    localStorage.setItem(DISMISSED_KEY, String(year));
  } catch {
    // Closed for this page only.
  }
}
</script>

<style lang="scss" scoped>
.wrapped-banner {
  position: relative;
  display: flex;
  align-items: stretch;
  height: var(--wa-banner-size);
  // The messenger's colour running into Wrapped's dark, so it reads as
  // Wrapped and not as one more grey bar under the header.
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--wrapped-banner-brand, #25d366) 32%, #0d1418),
    #1b1030 55%,
    color-mix(in srgb, #ffd166 22%, #0d1418)
  );
  border-bottom: 1px solid $wa-border-invert;
  color: $wa-ink-invert;
}

.wrapped-banner__link {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0 2.75rem 0 1rem;
  color: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;

  &:hover .wrapped-banner__cta,
  &:focus-visible .wrapped-banner__cta {
    background: #ffe29a;
  }
}

.wrapped-banner__spark {
  color: #ffd166;
  animation: wrapped-banner-twinkle 2.4s ease-in-out infinite;
}

.wrapped-banner__title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wrapped-banner__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
  padding: 0.3rem 0.75rem;
  border-radius: $wa-radius-pill;
  background: #ffd166;
  color: #0d1418;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  transition: background 0.2s ease;
}

.wrapped-banner__close {
  position: absolute;
  inset-block: 0;
  inset-inline-end: 0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  color: $wa-ink-invert-muted;
  background: transparent;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: $wa-ink-invert;
  }
}

// A phone has room for the title and the button on one line once the spark
// and the button's arrow go.
@media (max-width: 600px) {
  .wrapped-banner__link {
    justify-content: flex-start;
    gap: 0.5rem;
    padding-inline: 0.75rem 2.25rem;
    font-size: 0.8rem;
  }

  .wrapped-banner__spark,
  .wrapped-banner__cta .app-icon {
    display: none;
  }

  .wrapped-banner__cta {
    padding: 0.25rem 0.65rem;
    font-size: 0.76rem;
  }

  .wrapped-banner__close {
    width: 32px;
  }
}

@keyframes wrapped-banner-twinkle {
  50% {
    opacity: 0.45;
    transform: scale(0.8) rotate(20deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wrapped-banner__spark {
    animation: none;
  }
}
</style>
