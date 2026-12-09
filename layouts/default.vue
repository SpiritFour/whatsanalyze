<template>
  <v-app>
    <SiteHeader />

    <v-main style="overflow-x: hidden">
      <FeedbackBtn />
      <slot />
    </v-main>

    <SiteFooter />

    <!-- Decided in the browser, where the answer is kept: rendering it on
         the server would show it to everyone and mismatch on hydration. -->
    <ClientOnly>
      <LazyConsentBanner v-if="consentBannerOpen" />
    </ClientOnly>
  </v-app>
</template>

<script setup>
import { useLocaleHead } from "#i18n";
import { useConsent } from "~/composables/useConsent";

const { bannerOpen: consentBannerOpen } = useConsent();

// nuxt.config hardcodes lang="en", so /de/ and /fr/ told every crawler they
// were English pages, and no route ever pointed at its translations. This is
// where the lang attribute, the hreflang alternates and the canonical come
// from instead. i18n.trailingSlash in nuxt.config.js makes these already
// match the slash form GitHub Pages serves, so no extra rewriting here.
const localeHead = useLocaleHead();
useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  link: localeHead.value.link,
  meta: localeHead.value.meta,
}));
</script>
