<template>
  <header class="site-header">
    <div class="site-header__inner">
      <NuxtLink :to="localePath('/')" class="site-header__brand">
        <img
          alt="WhatsAnalyze logo"
          class="site-header__logo"
          src="~/assets/whatsanalyze-logo-white.png"
        />
        <span class="site-header__wordmark">WhatsAnalyze</span>
      </NuxtLink>

      <nav class="site-header__nav" aria-label="Products">
        <NuxtLink
          v-for="product in products"
          :key="product.key"
          :to="product.to"
          class="site-header__link site-header__link--product"
          :class="{ 'site-header__link--current': product.current }"
          :aria-current="product.current ? 'page' : undefined"
          :data-product="product.key"
        >
          <AppIcon :name="product.icon" size="16" />
          {{ product.label }}
        </NuxtLink>
      </nav>

      <div class="site-header__actions">
        <nav class="site-header__nav site-header__nav--support">
          <!-- An active subscription has its own pill below. -->
          <NuxtLink
            v-for="link in supportLinks.filter((l) => !l.active)"
            :key="link.to"
            :to="link.to"
            class="site-header__link"
            :class="{ 'site-header__link--active': link.active }"
          >
            <AppIcon v-if="link.icon" :name="link.icon" size="16" />
            {{ link.label }}
          </NuxtLink>
        </nav>
        <!-- Chats saved on this device, and "Forget everything", one tap
             away on every page (docs/saved-chats.md, "Safety"). Only for a
             visitor who has some, so only ever in the browser. -->
        <ClientOnly>
          <!-- A subscriber sees at a glance, on every width, that Pro is on.
               The state lives in localStorage, so only in the browser. -->
          <NuxtLink
            v-if="hasActiveSubscription"
            :to="localePath('/subscribe')"
            class="site-header__pro"
            data-testid="header-subscription-active"
            :aria-label="$t('nav.subscriptionActive', { plan })"
            :title="$t('nav.subscriptionActive', { plan })"
          >
            <AppIcon name="mdi-check-decagram" size="18" />
            <span class="site-header__pro-label">{{
              $t("nav.subscriptionActive", { plan })
            }}</span>
          </NuxtLink>
          <!-- The hub (pages/chats.vue): every saved chat and what was done
               with it. -->
          <NuxtLink
            v-if="savedChats.length"
            :to="localePath('/chats')"
            class="site-header__link site-header__link--chats"
            data-testid="header-your-chats"
            :aria-label="$t('library.yourChats')"
            :title="$t('library.yourChats')"
          >
            <AppIcon name="mdi-message-text-outline" size="16" />
            <span class="site-header__chats-label">{{
              $t("library.yourChats")
            }}</span>
          </NuxtLink>
          <button
            v-if="savedChats.length"
            type="button"
            class="site-header__library"
            :aria-label="$t('library.headerButton')"
            :title="$t('library.headerButton')"
            @click="openPanel()"
          >
            <AppIcon name="mdi-shield-lock-outline" size="20" />
          </button>
          <LazyLibraryPanel v-if="libraryPanel.open" />
          <!-- Loaded only when asked for, so it costs other pages nothing. -->
          <LazyFeedbackDialog
            v-if="feedbackOpen"
            @close="feedbackOpen = false"
          />
          <!-- "Which chat?" for an export holding several (Signal's). -->
          <ChatChooser />
          <!-- "Which one is you?" after an upload or a saved chat. -->
          <WhoAreYouDialog />
          <!-- "Update this chat?" for a newer export of a saved chat. -->
          <ChatUpdateDialog />
        </ClientOnly>
        <LanguageSwitcher />
        <button
          type="button"
          class="site-header__burger"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? $t('common.close') : $t('common.menu')"
          @click="menuOpen = !menuOpen"
        >
          <AppIcon :name="menuOpen ? 'mdi-close' : 'mdi-menu'" size="22" />
        </button>
      </div>
    </div>

    <nav v-if="menuOpen" class="site-header__mobile">
      <NuxtLink
        v-if="savedChats.length"
        :to="localePath('/chats')"
        class="site-header__mobile-link"
      >
        <AppIcon name="mdi-message-text-outline" size="18" />
        {{ $t("library.yourChats") }}
      </NuxtLink>
      <NuxtLink
        v-for="product in products"
        :key="product.key"
        :to="product.to"
        class="site-header__mobile-link"
        :class="{ 'site-header__mobile-link--current': product.current }"
        :aria-current="product.current ? 'page' : undefined"
        :data-product="product.key"
      >
        <AppIcon :name="product.icon" size="18" />
        {{ product.label }}
      </NuxtLink>
      <NuxtLink
        v-for="link in supportLinks"
        :key="link.to"
        :to="link.to"
        class="site-header__mobile-link site-header__mobile-link--support"
        :class="{ 'site-header__mobile-link--active': link.active }"
      >
        <AppIcon v-if="link.icon" :name="link.icon" size="18" />
        {{ link.label }}
      </NuxtLink>
      <button
        type="button"
        class="site-header__mobile-link site-header__mobile-link--support"
        @click="writeUs"
      >
        {{ $t("writeUs") }}
      </button>
    </nav>
  </header>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import LanguageSwitcher from "~/components/LanguageSwitcher.vue";
import { useSubscriptionStore } from "~/stores/subscription";
import { useAnalyzerMessenger } from "~/composables/useAnalyzerMessenger";
import { useFeedback } from "~/composables/useFeedback";
import { useLibrary } from "~/composables/useLibrary";
import {
  getSupportedMessenger,
  messengerGuideLocation,
  SUPPORTED_MESSENGERS,
  wrappedLandingLocation,
} from "~/utils/messengers/supported";

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const { activeMessenger, landingMessenger } = useAnalyzerMessenger();
const { isSubscriptionValid, isUltra } = storeToRefs(useSubscriptionStore());
const plan = computed(() => (isUltra.value ? "Ultra" : "Pro"));
// Read after mount only: the persisted subscription is restored in the
// browser, and rendering it on the server would mismatch on hydration.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const hasActiveSubscription = computed(
  () => mounted.value && isSubscriptionValid.value,
);
const {
  chats: savedChats,
  panel: libraryPanel,
  openPanel,
  closePanel,
} = useLibrary();

const menuOpen = ref(false);
const { feedbackOpen, openFeedback } = useFeedback();

/** From the phone's menu, which would stay open behind the dialog. */
function writeUs() {
  menuOpen.value = false;
  openFeedback();
}

/** Which of the three products the reader is in right now. */
const currentProduct = computed(() => {
  const path = route.path;
  if (/(^|\/)wrapped(\/|$)/.test(path)) return "wrapped";
  if (/(^|\/)tools(\/|$)/.test(path)) return "tools";
  return "analyzer";
});

const sharedChat = useSharedChat();
const selectedMessenger = computed(() => {
  if (landingMessenger.value)
    return getSupportedMessenger(activeMessenger.value);
  const guideMessenger = SUPPORTED_MESSENGERS.find(
    (app) =>
      localePath(app.guide).replace(/\/$/, "") ===
      route.path.replace(/\/$/, ""),
  );
  return (
    guideMessenger ??
    getSupportedMessenger(
      mounted.value
        ? (route.query.messenger ?? sharedChat.value?.messenger)
        : undefined,
    )
  );
});
const PRODUCT_ROOTS = {
  analyzer: () => localePath("/"),
  wrapped: () => localePath("/wrapped"),
  tools: () => localePath("/tools"),
};

/**
 * True only on the product's own landing page. For the analyzer that is the
 * only place it is "current": /subscribe, the imprint and the like fall under
 * it in currentProduct but are not the analyzer.
 */
const atProductRoot = computed(
  () =>
    Boolean(landingMessenger.value) ||
    route.path.replace(/\/$/, "") ===
      PRODUCT_ROOTS[currentProduct.value]().replace(/\/$/, ""),
);

const PRODUCT_ORDER = ["analyzer", "wrapped", "tools"];

/**
 * The same three products on every page, in a fixed order, with the one you
 * are in highlighted. The bar used to drop the current product, so it showed
 * a different set on every page and readers could not tell where they were.
 */
const products = computed(() => {
  const products = {
    analyzer: {
      to: localePath(selectedMessenger.value.analyzer),
      label: "Analyzer",
      icon: "mdi-chart-box-outline",
    },
    wrapped: {
      to: localePath(wrappedLandingLocation(selectedMessenger.value.id)),
      label: "Wrapped",
      icon: "mdi-star-four-points-outline",
    },
    tools: {
      to: localePath("/tools"),
      label: t("toolsHub.headerTools"),
      icon: "mdi-toolbox-outline",
    },
  };

  return PRODUCT_ORDER.map((key) => ({
    key,
    ...products[key],
    current:
      key === currentProduct.value &&
      (key !== "analyzer" || atProductRoot.value),
  }));
});

/**
 * The three /wrapped kept in its own bar, now on every page. Each one points
 * at the version that belongs to the product you are in: inside /wrapped they
 * are its own sections and its own subscription check, everywhere else the
 * main site's pages.
 */
const supportLinks = computed(() => {
  const onWrapped = currentProduct.value === "wrapped";
  const { id: messenger } = selectedMessenger.value;

  return [
    {
      // /subscribe serves both products. Wrapped used to link at a page of
      // its own that did nothing but redirect here.
      to: localePath("/subscribe"),
      label: hasActiveSubscription.value
        ? t("nav.subscriptionActive", { plan: plan.value })
        : t("nav.subscription"),
      icon: hasActiveSubscription.value
        ? "mdi-check-decagram"
        : "mdi-information-outline",
      active: hasActiveSubscription.value,
    },
    {
      // The main site keeps its privacy statement inside the imprint page,
      // so jump straight to it rather than landing readers on the imprint.
      to: onWrapped
        ? localePath(wrappedLandingLocation(messenger, "#privacy"))
        : localePath({ path: "/impressum", hash: "#datenschutz" }),
      label: t("nav.privacy"),
    },
    {
      to: onWrapped
        ? localePath(wrappedLandingLocation(messenger, "#guide"))
        : localePath(messengerGuideLocation(selectedMessenger.value)),
      label: t("nav.exportGuide"),
    },
  ];
});

// A tap that navigates has to close the panel it was tapped in, otherwise the
// menu stays open over the page it just opened.
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
    closePanel();
  },
);
</script>

<style lang="scss" scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #0d1418;
  backdrop-filter: blur(12px);
  border-bottom: 1px solid $wa-border-invert;
  color: $wa-ink-invert;
}

.site-header__inner {
  max-width: $wa-shell-width;
  margin: 0 auto;
  padding: 0.7rem 1.5rem;
  // Pins the header to the height --wa-header-height advertises, so the
  // surfaces that offset themselves by it cannot end up underneath it.
  min-height: var(--wa-header-height);
  display: flex;
  align-items: center;
  // From 1200px the bar is as wide as the page shell and stops growing. These
  // gaps and the link padding below leave room for every link in French,
  // Portuguese and Japanese next to the saved-chats button (#219).
  gap: 1.25rem;

  @media (max-width: 600px) {
    padding: 0.6rem 1rem;
    gap: 0.75rem;
  }
}

.site-header__brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
  flex-shrink: 0;
}

.site-header__logo {
  height: 30px;
  width: auto;
  display: block;

  @media (max-width: 600px) {
    height: 24px;
  }
}

.site-header__wordmark {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $wa-ink-invert;
  white-space: nowrap;

  @media (max-width: 600px) {
    font-size: 1.05rem;
  }
}

.site-header__nav {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-right: auto;

  // All three products are always in the bar, so German, Portuguese or
  // Japanese labels no longer fit next to the support links at 1025px. Below
  // 1200px the burger takes over (and the LanguageSwitcher drops its name).
  @media (max-width: 1199px) {
    display: none;
  }
}

/* The three secondary destinations, next to the language picker. */
.site-header__nav--support {
  margin-right: 0;
  gap: 0.15rem;
}

.site-header__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.6rem;
  border-radius: $wa-radius-sm;
  font-size: 0.92rem;
  font-weight: 600;
  color: $wa-ink-invert-muted;
  text-decoration: none;
  white-space: nowrap;
  transition:
    color 0.2s ease,
    background 0.2s ease;

  &:hover {
    color: $wa-ink-invert;
    background: $wa-surface-dark-raised;
  }

  &--product {
    color: $wa-ink-invert;
  }

  &--active,
  &--active:hover {
    color: $c-green-accent;
  }

  /* The product you are in: still a link, marked rather than hidden. */
  &--current {
    background: $wa-surface-dark-raised;
    box-shadow: inset 0 -2px 0 $c-green-accent;
  }
}

/* Shown only to a subscriber: a green "Pro active" pill. */
.site-header__pro {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  height: 32px;
  padding: 0 0.7rem;
  border-radius: 999px;
  border: 1px solid $c-green-accent;
  color: $c-green-accent;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;

  &:hover,
  &:focus-visible {
    background: $wa-surface-dark-raised;
  }

  /* Phones keep just the badge, so the wordmark still fits. */
  @media (max-width: 420px) {
    width: 32px;
    padding: 0;
    justify-content: center;

    .site-header__pro-label {
      display: none;
    }
  }
}

.site-header__nav--support .site-header__link {
  font-size: 0.85rem;
  font-weight: 500;
}

.site-header__actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin-left: auto;
}

// The prerendered page holds an empty placeholder where the browser-only
// buttons go. Without this it takes a gap and the links jump once the page
// loads.
.site-header__actions > span:empty {
  display: none;
}

// On narrow screens it is in the menu, with the other links.
.site-header__link--chats {
  color: $wa-ink-invert;

  @media (max-width: 1024px) {
    display: none;
  }
}

// With every link in the bar there is no room for it and the language's name:
// the flag stays, as on smaller screens. In French, Portuguese and Japanese
// the links are so long that only the icon fits.
@media (min-width: 1200px) {
  .site-header__actions:has(.site-header__link--chats)
    :deep(.language-switcher__name) {
    display: none;
  }

  .site-header__inner:has(.site-header__link--chats) {
    gap: 0.9rem;

    .site-header__link {
      padding-inline: 0.5rem;
    }
  }

  .site-header__chats-label:is(:lang(fr), :lang(pt), :lang(ja)) {
    display: none;
  }
}

.site-header__library {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: $wa-radius-sm;
  border: 1px solid $wa-border-invert;
  color: $wa-ink-invert;
  background: transparent;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
  }
}

.site-header__burger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: $wa-radius-sm;
  border: 1px solid $wa-border-invert;
  color: $wa-ink-invert;
  background: transparent;
  cursor: pointer;

  @media (max-width: 1199px) {
    display: inline-flex;
  }
}

.site-header__mobile {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.5rem 1rem 1rem;
  border-top: 1px solid $wa-border-invert;

  @media (min-width: 1200px) {
    display: none;
  }
}

.site-header__mobile-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.7rem 0.6rem;
  border-radius: $wa-radius-sm;
  font-size: 0.95rem;
  font-weight: 600;
  color: $wa-ink-invert-muted;
  text-decoration: none;

  // "Write us" opens a dialog, so it is a button.
  &:is(button) {
    border: none;
    background: transparent;
    font-family: inherit;
    text-align: start;
    cursor: pointer;
  }

  &:hover {
    background: $wa-surface-dark-raised;
    color: $wa-ink-invert;
  }

  /* Secondary, so the two products stay the first thing in the panel. */
  &--support {
    font-size: 0.9rem;
    font-weight: 500;
    color: $wa-ink-invert-faint;
  }

  &--active {
    color: $c-green-accent;
  }

  &--current {
    background: $wa-surface-dark-raised;
    color: $wa-ink-invert;
    box-shadow: inset 2px 0 0 $c-green-accent;
  }
}

// The narrowest phones, where the bar ran off the edge once a chat was saved.
// Everything stays: first the gaps shrink, then the wordmark and the language
// picker, and below 360px, next to a subscriber's badge, the buttons a little too.
@mixin smaller-names($wordmark) {
  .site-header__wordmark {
    font-size: $wordmark;
  }

  :deep(.language-switcher__current) {
    padding-left: 0.4rem;
    padding-right: 1.4rem;
  }

  :deep(.language-switcher__chevron) {
    right: 0.25rem;
  }
}

@media (max-width: 375px) {
  .site-header__inner {
    padding-left: 0.75rem;
    padding-right: 0.75rem;
    gap: 0.5rem;
  }

  .site-header__brand,
  .site-header__actions {
    gap: 0.4rem;
  }

  .site-header__inner:has(.site-header__pro) {
    @include smaller-names(0.95rem);
  }
}

@media (max-width: 359px) {
  .site-header__inner {
    @include smaller-names(0.9rem);
  }

  .site-header__inner:has(.site-header__pro) {
    padding-left: 0.5rem;
    padding-right: 0.5rem;
    gap: 0.25rem;
    @include smaller-names(0.8rem);

    .site-header__actions {
      gap: 0.25rem;
    }

    .site-header__library,
    .site-header__burger {
      width: 36px;
    }
  }
}
</style>
