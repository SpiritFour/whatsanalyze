<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader :plain="plain" />
    <ClientOnly v-if="!plain"><TesterBanner /></ClientOnly>
    <WrappedBanner v-if="!plain" />

    <main class="flex-[1_0_auto] overflow-x-hidden">
      <slot />
    </main>

    <SiteFooter :plain="plain" />
  </div>
</template>

<script setup>
import { useLocaleHead } from "#i18n";

// A page that is about one thing only (definePageMeta) gets the logo, the
// languages and the legal links around it, and nothing that leads away.
const route = useRoute();
const plain = computed(() => route.meta.plain === true);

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
