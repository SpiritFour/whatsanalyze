<template>
  <!-- Wrapped season (WRAPPED_BANNER in config/wrapped.js): one line under
       the header on every page, so Wrapped is on the first screen wherever a
       visitor lands. It scrolls away with the page. Prerendered, so it is
       there from the first paint; a visitor who closed it loses it once the
       page is running. -->
  <div v-if="shown" class="wrapped-banner" data-testid="wrapped-banner">
    <NuxtLink :to="link" class="wrapped-banner__link" @click="track">
      <!-- The story's cards as a fan, in their own colours
           (wrapped/StoryContainer.vue) -->
      <svg
        class="wrapped-banner__cards"
        viewBox="0 0 46 34"
        width="46"
        height="34"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wrapped-banner-sunset" x2="0.3" y2="1">
            <stop stop-color="#ff8a1f" />
            <stop offset="0.6" stop-color="#ff3d5a" />
            <stop offset="1" stop-color="#d81b78" />
          </linearGradient>
        </defs>
        <g class="wrapped-banner__card wrapped-banner__card--left">
          <rect
            x="14"
            y="4"
            width="18"
            height="27"
            rx="4"
            fill="url(#wrapped-banner-sunset)"
          />
          <path d="M17 7.5h12" stroke="#fff" stroke-opacity=".7" />
        </g>
        <g class="wrapped-banner__card wrapped-banner__card--right">
          <rect x="14" y="4" width="18" height="27" rx="4" fill="#7df9c9" />
          <path d="M17 7.5h12" stroke="#052436" stroke-opacity=".5" />
        </g>
        <g class="wrapped-banner__card">
          <rect x="14" y="3" width="18" height="28" rx="4" fill="#fff3d1" />
          <path d="M17 6.5h12" stroke="#221a0c" stroke-opacity=".45" />
          <path
            d="M23 24.5c-3.4-2.3-5.6-4.3-5.6-6.8 0-1.8 1.3-3 2.9-3 1.1 0 2.1.6 2.7 1.6.6-1 1.6-1.6 2.7-1.6 1.6 0 2.9 1.2 2.9 3 0 2.5-2.2 4.5-5.6 6.8z"
            fill="#ff4d2e"
          />
        </g>
      </svg>
      <span class="wrapped-banner__title">
        <MessengerLabel
          label="wrappedPromo.bannerTitle"
          :name="messenger.name"
          :year="year"
        />
      </span>
      <span class="wrapped-banner__cta">
        <span class="wrapped-banner__cta-text">{{
          $t("wrappedPromo.bannerCta")
        }}</span>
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
  // The story's violet, darker at the sides, so the line reads as Wrapped.
  background: linear-gradient(90deg, #2a0e8f, #7a24dc 50%, #a3278f);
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
  // The same on both sides, so the middle is the page's: room for the close.
  padding: 0 2.75rem;
  color: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;

  &:hover .wrapped-banner__cta,
  &:focus-visible .wrapped-banner__cta {
    background: #e6ff85;
  }
}

.wrapped-banner__cards {
  flex-shrink: 0;
}

.wrapped-banner__card {
  transform-origin: 23px 34px;
  transition: transform 0.25s ease;

  &--left {
    transform: rotate(-20deg);
  }

  &--right {
    transform: rotate(20deg);
  }
}

// The fan opens a little further under the pointer.
.wrapped-banner__link:hover,
.wrapped-banner__link:focus-visible {
  .wrapped-banner__card--left {
    transform: rotate(-28deg);
  }

  .wrapped-banner__card--right {
    transform: rotate(28deg);
  }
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
  background: #d6ff3f;
  color: #1d0b45;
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
  color: rgba(255, 255, 255, 0.8);
  background: transparent;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: $wa-ink-invert;
  }
}

// A phone has room for the whole title once the button is only its arrow;
// what it says is still read out.
@media (max-width: 600px) {
  .wrapped-banner__link {
    gap: 0.5rem;
    padding-inline: 1.9rem;
    font-size: 0.86rem;
  }

  .wrapped-banner__cards {
    width: 38px;
    height: 28px;
  }

  .wrapped-banner__cta {
    justify-content: center;
    width: 20px;
    height: 26px;
    padding: 0;
  }

  // Just a white arrow: the whole line is the link.
  .wrapped-banner__cta,
  .wrapped-banner__link:hover .wrapped-banner__cta,
  .wrapped-banner__link:focus-visible .wrapped-banner__cta {
    background: none;
    color: inherit;
  }

  .wrapped-banner__cta-text {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }

  .wrapped-banner__close {
    inset-inline-end: 0;
    width: 30px;
  }
}

@media (max-width: 379px) {
  .wrapped-banner__link {
    gap: 0.35rem;
    font-size: 0.78rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wrapped-banner__card {
    transition: none;
  }
}
</style>
