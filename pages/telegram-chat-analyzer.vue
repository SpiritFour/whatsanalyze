<template>
  <div class="landing-page">
    <LandingHero
      :title="article?.title || 'Telegram Chat Analyzer'"
      :subtitle="article?.description"
      :cta-text="t('toolDropzone.selectFile')"
      :cta-to="`${localePath('/')}#dropzone-slot`"
    />
    <Content :page="article" />
  </div>
</template>

<script setup>
const { t, locale, localeProperties } = useI18n();
const localePath = useLocalePath();
const { baseUrl } = useRuntimeConfig().public;
const route = "/telegram-chat-analyzer";
const url = computed(() => new URL(localePath(route), baseUrl).href);
const { data: article } = await useAsyncData(
  () => `telegram-analyzer-${locale.value}`,
  () =>
    queryCollection("pages")
      .path(locale.value === "en" ? route : `/${locale.value}${route}`)
      .first(),
);

useSeoMeta({
  title: () => article.value?.title,
  description: () => article.value?.description,
  ogTitle: () => article.value?.title,
  ogDescription: () => article.value?.description,
  ogUrl: () => url.value,
});
useHead(() => ({
  script: article.value
    ? [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.value.title,
            description: article.value.description,
            inLanguage: localeProperties.value.language,
            mainEntityOfPage: url.value,
            author: { "@type": "Organization", name: "WhatsAnalyze" },
          }),
        },
      ]
    : [],
}));
</script>
