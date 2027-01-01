<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <!-- The one place on every page to write to us; on phones the menu has
           it too. -->
      <section v-if="!plain" class="site-footer__feedback">
        <AppIcon
          name="mdi-message-text-outline"
          size="28"
          class="site-footer__feedback-icon"
        />
        <p class="site-footer__feedback-text">{{ $t("cardText") }}</p>
        <button
          type="button"
          class="site-footer__feedback-button"
          @click="openFeedback"
        >
          {{ $t("writeUs") }}
        </button>
      </section>

      <div v-if="!plain" class="site-footer__top">
        <div class="site-footer__brand">
          <NuxtLink :to="localePath('/')" class="site-footer__brand-link">
            <img
              alt="WhatsAnalyze logo"
              class="site-footer__logo"
              src="/whatsanalyze.svg"
            />
            <span class="site-footer__wordmark">WhatsAnalyze</span>
          </NuxtLink>
          <p class="site-footer__tagline">{{ $t("footer.madeBy") }}</p>
          <a
            class="site-footer__github"
            href="https://github.com/SpiritFour/whatsanalyze"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon name="mdi-github" size="18" />
            {{ $t("footer.checkOnGithub") }}
          </a>
        </div>

        <nav class="site-footer__columns">
          <div class="site-footer__column">
            <h3 class="site-footer__heading">
              {{ $t("toolsHub.headerTools") }}
            </h3>
            <NuxtLink
              v-for="tool in allTools"
              :key="tool.to"
              :to="tool.to"
              class="site-footer__link"
            >
              {{ tool.title }}
            </NuxtLink>
          </div>

          <div class="site-footer__column">
            <h3 class="site-footer__heading">{{ $t("footer.guides") }}</h3>
            <NuxtLink
              v-for="guide in guides"
              :key="guide.to"
              :to="guide.to"
              class="site-footer__link"
            >
              {{ guide.label }}
            </NuxtLink>
          </div>

          <div class="site-footer__column">
            <h3 class="site-footer__heading">{{ $t("footer.company") }}</h3>
            <NuxtLink
              v-for="item in company"
              :key="item.to"
              :to="item.to"
              class="site-footer__link"
            >
              {{ item.label }}
            </NuxtLink>
            <!-- Where an analytics answer is changed or taken back: on every
                 page, as easy to reach as the banner was. -->
            <button
              type="button"
              class="site-footer__link site-footer__button"
              data-testid="consent-settings"
              @click="openSettings"
            >
              {{ $t("consent.settings") }}
            </button>
          </div>
        </nav>
      </div>

      <div v-if="!plain" class="site-footer__notes">
        <section class="site-footer__note">
          <h3 class="site-footer__note-title">
            <AppIcon name="mdi-shield-lock-outline" size="18" color="#21a68d" />
            {{ $t("footer.privacyFirst") }}
          </h3>
          <p class="site-footer__note-text">
            {{ $t("footer.privacyFirstDescription") }}
          </p>
        </section>

        <section class="site-footer__note">
          <h3 class="site-footer__note-title">
            <AppIcon name="mdi-code-tags" size="18" color="#21a68d" />
            {{ $t("footer.openSource") }}
          </h3>
          <p class="site-footer__note-text">
            {{ $t("footer.openSourceDescription") }}
          </p>
        </section>
      </div>

      <div class="site-footer__legal">
        <!-- On every page, on a row of their own, bold and underlined rather
             than two more links in the columns: they have to be easy to find.
             Far enough apart that nobody taps one for the other: cancelling
             ends a subscription, withdrawing undoes the purchase. -->
        <div class="site-footer__contracts">
          <div>
            <NuxtLink
              :to="localePath('/cancel')"
              class="site-footer__contract-link"
              data-cancel-link
            >
              {{ $t("cancellation.button") }}
            </NuxtLink>
          </div>
          <div>
            <NuxtLink
              :to="localePath('/withdrawal')"
              class="site-footer__contract-link"
              data-withdraw-link
            >
              {{ $t("withdrawal.button") }}
            </NuxtLink>
          </div>
        </div>
        <NuxtLink
          v-if="plain"
          :to="localePath('/impressum')"
          class="site-footer__link"
        >
          Imprint
        </NuxtLink>
        <!-- The analytics settings stay on a plain page too: they open the
             banner and lead nowhere else. -->
        <button
          v-if="plain"
          type="button"
          class="site-footer__link site-footer__button"
          data-testid="consent-settings"
          @click="openSettings"
        >
          {{ $t("consent.settings") }}
        </button>
        <p class="site-footer__copyright">
          &copy; {{ new Date().getFullYear() }} WhatsAnalyze
        </p>
      </div>
    </div>
  </footer>

  <!-- Both layouts end with this footer. Only the browser knows whether
       the visitor has already answered. -->
  <ClientOnly>
    <LazyConsentBanner v-if="bannerOpen" />
  </ClientOnly>
</template>

<script setup>
import { computed } from "vue";
import { useConsent } from "~/composables/useConsent";
import { useFeedback } from "~/composables/useFeedback";

defineProps({
  /** Only the legal links (layouts/default.vue). */
  plain: { type: Boolean, default: false },
});

const { t } = useI18n();
const localePath = useLocalePath();
const { allTools } = useToolsNav();
const { bannerOpen, openSettings } = useConsent();
const { openFeedback } = useFeedback();

const guides = computed(() => [
  {
    to: localePath("/how-to-export-your-whatsapp-chat"),
    label: t("pageNameExport"),
  },
  {
    to: localePath("/how-to-export-your-signal-chat"),
    label: t("homeLanding.howToExport", { messenger: "Signal" }),
  },
  {
    to: localePath("/signal-chat-analyzer"),
    label: t("signalPages.navAnalyzer"),
  },
  {
    to: localePath("/how-to-export-your-telegram-chat"),
    label: t("homeLanding.howToExport", { messenger: "Telegram" }),
  },
  {
    to: localePath("/how-to-export-your-facebook-messenger-chat"),
    label: t("homeLanding.howToExport", { messenger: "Facebook Messenger" }),
  },
  {
    to: localePath("/how-to-export-your-instagram-chat"),
    label: t("homeLanding.howToExport", { messenger: "Instagram" }),
  },
  {
    to: localePath("/line-chat-analyzer"),
    label: t("homeLanding.howToExport", { messenger: "LINE" }),
  },
  {
    to: localePath("/kakaotalk-chat-analyzer"),
    label: t("homeLanding.howToExport", { messenger: "KakaoTalk" }),
  },
  {
    to: localePath("/switch-from-whatsapp-to-signal"),
    label: t("pageNameSignal"),
  },
  { to: localePath("/wrapped"), label: t("nav.appTitle") },
  {
    to: localePath("/what-brandon-thinks-alternative"),
    label: t("brandonAlt.navLabel"),
  },
  {
    to: localePath("/what-brandon-thinks-promo-code"),
    label: t("brandonPromo.navLabel"),
  },
]);

const company = computed(() => [
  { to: localePath("/about"), label: t("about") },
  { to: localePath("/subscribe"), label: t("nav.subscription") },
  { to: localePath("/impressum"), label: "Imprint" },
]);
</script>

<style lang="scss" scoped>
.site-footer {
  background: $wa-surface-dark;
  color: $wa-ink-invert-muted;
  border-top: 1px solid $wa-border-invert;
}

.site-footer__inner {
  max-width: $wa-shell-width;
  margin: 0 auto;
  padding: clamp(3rem, 7vw, 4.5rem) 1.5rem 2.5rem;
}

.site-footer__feedback {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: clamp(2.5rem, 6vw, 4rem);
  padding: 1.4rem 1.6rem;
  border: 1px solid $wa-border-invert;
  border-radius: $wa-radius-lg;
  background: $wa-surface-dark-raised;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: 0.9rem;
    text-align: center;
  }
}

.site-footer__feedback-icon {
  flex: none;
  color: $wa-accent-light;
}

.site-footer__feedback-text {
  flex: 1;
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
  color: $wa-ink-invert;
}

.site-footer__feedback-button {
  flex: none;
  padding: 0.7rem 1.5rem;
  border: none;
  border-radius: $wa-radius-pill;
  background: #21a68d;
  color: #ffffff;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover,
  &:focus-visible {
    background: #1b8b76;
  }
}

.site-footer__top {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 2fr;
  gap: clamp(2rem, 5vw, 4rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
}

.site-footer__brand-link {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  text-decoration: none;
}

.site-footer__logo {
  height: 28px;
  width: auto;
}

.site-footer__wordmark {
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: $wa-ink-invert;
}

.site-footer__tagline {
  margin: 0.9rem 0 1.1rem;
  font-size: 0.92rem;
  line-height: 1.5;
  color: $wa-ink-invert-faint;
}

.site-footer__github {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: $wa-accent-light;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}

.site-footer__columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 1.6rem;
  }
}

.site-footer__column {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.site-footer__heading {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: $wa-ink-invert-faint;
  margin-bottom: 0.2rem;
}

.site-footer__link {
  font-size: 0.92rem;
  line-height: 1.4;
  color: $wa-ink-invert-muted;
  text-decoration: none;
  transition: color 0.2s ease;

  &:hover {
    color: $wa-ink-invert;
  }
}

.site-footer__button {
  align-self: flex-start;
  padding: 0;
  border: none;
  background: none;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
}

.site-footer__notes {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-top: clamp(2.5rem, 6vw, 4rem);
  padding-top: clamp(2rem, 4vw, 2.5rem);
  border-top: 1px solid $wa-border-invert;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
}

.site-footer__note-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 1rem;
  font-weight: 700;
  color: $wa-ink-invert;
  margin-bottom: 0.5rem;
}

.site-footer__note-text {
  font-size: 0.9rem;
  line-height: 1.6;
  color: $wa-ink-invert-faint;
  margin: 0;
  max-width: 42rem;
}

.site-footer__legal {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  margin: clamp(2rem, 5vw, 3rem) 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid $wa-border-invert;

  /* On a plain page it is all there is. */
  &:first-child {
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }

  > .site-footer__button {
    align-self: center;
  }
}

.site-footer__contracts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  text-align: center;

  > div + div {
    border-inline-start: 1px solid $wa-border-invert;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;

    > div + div {
      margin-top: 1.25rem;
      padding-top: 1.25rem;
      border-inline-start: 0;
      border-top: 1px solid $wa-border-invert;
    }
  }
}

.site-footer__contract-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.5rem;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 700;
  color: $wa-ink-invert;
  text-align: center;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.3em;
  transition: color 0.2s ease;

  &:hover {
    color: $wa-accent-light;
  }

  &:focus-visible {
    outline: 2px solid $wa-accent-light;
    outline-offset: 2px;
  }
}

.site-footer__copyright {
  margin: 0;
  font-size: 0.8rem;
  color: $wa-ink-invert-faint;
}
</style>
