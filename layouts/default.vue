<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <ClientOnly><TrialBanner /></ClientOnly>
    <WrappedBanner />

    <main class="flex-[1_0_auto] overflow-x-hidden">
      <slot />
    </main>

    <SiteFooter />
  </div>
</template>

<script setup>
import { useLocaleHead } from "#i18n";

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
