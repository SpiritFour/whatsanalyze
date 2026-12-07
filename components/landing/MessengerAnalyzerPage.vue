<template>
  <AnalyzerLanding
    :landing-title="title"
    :landing-description="article?.description || description"
  >
    <template #article>
      <Content :page="article" />
    </template>
  </AnalyzerLanding>
</template>

<script setup>
import AnalyzerLanding from "~/components/landing/AnalyzerLanding.vue";
import { useBreadcrumbSchema } from "~/composables/useToolPage";
import { getSupportedMessenger } from "~/utils/messengers/supported";

const { t, locale, localeProperties } = useI18n();
const localePath = useLocalePath();
const { baseUrl } = useRuntimeConfig().public;
const { messenger, fallbackTitle, seoKey, checked } = defineProps({
  messenger: { type: String, required: true },
  fallbackTitle: { type: String, required: true },
  seoKey: { type: String, default: "" },
  checked: { type: String, default: "" },
});
const route = getSupportedMessenger(messenger).analyzer;
const url = computed(() => new URL(localePath(route), baseUrl).href);
const { data: article } = await useAsyncData(
  () => `messenger-analyzer-${route}-${locale.value}`,
  async () => {
    const pages = queryCollection("pages");
    const localizedPath =
      locale.value === "en" ? route : `/${locale.value}${route}`;
    return (
      (await pages.path(localizedPath).first()) ??
      (localizedPath === route
        ? null
        : queryCollection("pages").path(route).first())
    );
  },
);

const title = computed(() => article.value?.title || fallbackTitle);
const description = computed(() =>
  seoKey ? t(`seo.${seoKey}Description`) : (article.value?.description ?? ""),
);
const seoTitle = computed(() =>
  seoKey ? t(`seo.${seoKey}Title`) : title.value,
);
useSeoMeta({
  title: seoTitle,
  description,
  ogTitle: seoTitle,
  ogDescription: description,
  ogSiteName: "WhatsAnalyze",
  ogUrl: () => url.value,
});
useBreadcrumbSchema(
  computed(() => [
    { name: "WhatsAnalyze", url: new URL(localePath("/"), baseUrl).href },
    { name: title.value, url: url.value },
  ]),
);
useHead(() => ({
  script: article.value
    ? [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title.value,
            description: description.value,
            inLanguage: localeProperties.value.language,
            ...(checked ? { dateModified: checked } : {}),
            mainEntityOfPage: url.value,
            author: { "@type": "Organization", name: "WhatsAnalyze" },
          }),
        },
      ]
    : [],
}));
</script>
