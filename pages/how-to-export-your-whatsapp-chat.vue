<template>
  <div>
    <LandingHero
      :breadcrumbs="breadcrumbs"
      :title="title"
      :subtitle="page?.description || ''"
      :cta-text="t('exportGuidePage.heroCta')"
      cta-to="#dropzone-slot"
      :note="checkedNote"
      @click="trackHeroCta"
    />

    <LandingSection theme="light" :title="t('exportGuidePage.phoneTitle')">
      <!-- No `to`: its button scrolls down to the upload box below instead
           of sending the reader off to the home page. -->
      <ExportExplainer
        class="export-guide__explainer"
        cta="exportGuidePage.explainerCta"
      />
      <p class="export-guide__computer">
        <a href="#computer">{{ t("exportGuidePage.computerLink") }} ↓</a>
      </p>
    </LandingSection>

    <!-- Everyone reading this is about to have a chat file, so the next step
         is right here rather than on another page. The chat is handed on
         through shared state: whichever card they pick opens it without
         asking for the file again. -->
    <LandingSection
      theme="white"
      :eyebrow="t('exportGuidePage.nextEyebrow')"
      :title="t('exportGuidePage.nextTitle')"
      :text="t('exportGuidePage.nextText')"
    >
      <div id="dropzone-slot" class="export-guide__dropzone">
        <ToolDropzone tool-type="export_guide" @analyzed="chatReady = true" />
      </div>
      <LandingCards
        class="export-guide__cards"
        :items="nextSteps"
        @select="trackNextStep"
      />
    </LandingSection>

    <LazyContent hydrate-never :page="page" />

    <div class="mx-auto w-full max-w-[1000px] p-4 export-guide__extras">
      <PdfExample />
    </div>

    <!-- The tools people search for next to "export WhatsApp chat", each
         described from its own pages (linked under the table, with the day
         they were read), so every claim can be checked. -->
    <LandingSection
      id="compare"
      theme="light"
      :eyebrow="t('exportGuidePage.compareEyebrow')"
      :title="t('exportGuidePage.compareTitle')"
      :text="t('exportGuidePage.compareText')"
    >
      <LazyLandingCompareTable
        hydrate-never
        :columns="compareColumns"
        :rows="compareRows"
      />
      <p class="export-guide__compare-more">
        <NuxtLink :to="localePath('/what-brandon-thinks-alternative')">
          {{ t("exportGuidePage.compareBrandonLink") }} →
        </NuxtLink>
      </p>
      <p class="export-guide__sources">
        {{ compareSourceLead }}
        <template v-for="(url, i) in EXPORT_GUIDE_SOURCES" :key="url">
          <a :href="url" rel="nofollow noopener noreferrer" target="_blank">{{
            url.replace(/^https:\/\/(www\.)?/, "")
          }}</a
          >{{ i < EXPORT_GUIDE_SOURCES.length - 1 ? ", " : "" }}
        </template>
      </p>
    </LandingSection>

    <LandingCta
      :title="t('exportGuidePage.ctaTitle')"
      :cta-text="t('exportGuidePage.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('exportGuidePage.ctaNote')"
      @click="trackBottomCta"
    />
  </div>
</template>

<script>
import { analyticsTools } from "~/composables/useAnalytics";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import {
  EXPORT_GUIDE_SOURCES,
  EXPORT_GUIDE_TOOLS_CHECKED,
} from "~/config/competitors";
import {
  ONE_TIME_PRICE,
  SUBSCRIPTION_PRICE,
  formatPrice,
} from "~/utils/pricing";
import { useNextStepCards } from "~/composables/useNextStepCards";
import {
  scrollToDropzone,
  useBreadcrumbSchema,
} from "~/composables/useToolPage";

const GUIDE_PATH = "/how-to-export-your-whatsapp-chat";

// The comparison's columns: ours first, then the tools people search for
// most next to exporting a chat (the open-source exporter on this page, What
// Brandon Thinks on the site), and the two they are most likely to try
// instead (ChatGPT, ChatStats). The keys name the translations.
const COMPARE_TOOLS = [
  { key: "us", name: "WhatsAnalyze", us: true },
  { key: "exporter", name: "WhatsApp Chat Exporter" },
  { key: "chatgpt", name: "ChatGPT" },
  { key: "brandon", name: "What Brandon Thinks" },
  { key: "chatstats", name: "ChatStats" },
];
// Which answers get a tick or a cross: only the yes-or-no question, whether
// the chat stays on your device.
const COMPARE_MARKS = {
  local: {
    us: "yes",
    exporter: "yes",
    chatgpt: "no",
    brandon: "no",
    chatstats: "no",
  },
};
const COMPARE_ROWS = ["reads", "local", "gets", "price"];

// The day the steps were last checked against WhatsApp's own help page
// (faq.whatsapp.com/1180414079177245). It is printed under the title and is
// the article's dateModified, so only move it after checking them again.
const STEPS_CHECKED = "2026-11-03";

export default {
  name: "HowToExportYourWhatsappChat",
  components: { ToolDropzone },
  async setup() {
    const { t, locale, localeProperties } = useI18n();
    const localePath = useLocalePath();
    const { baseUrl } = useRuntimeConfig().public;

    // One copy of the guide per language, under content/<locale>/ like the
    // routes, English at the root. A language without its own copy shows the
    // English one rather than nothing.
    //
    // Awaited only at the end of setup: this is not <script setup>, so
    // nothing restores the Nuxt instance after an await, and useSeoMeta and
    // useHead below need it (NUXT_E1001 otherwise).
    const content = useAsyncData(
      `content-export-guide-${locale.value}`,
      async () => {
        const path =
          locale.value === "en" ? GUIDE_PATH : `/${locale.value}${GUIDE_PATH}`;
        return (
          (await queryCollection("pages").path(path).first()) ??
          queryCollection("pages").path(GUIDE_PATH).first()
        );
      },
    );
    const page = content.data;

    const title = computed(
      () => page.value?.title || t("seo.exportGuideTitle"),
    );
    const homeUrl = `${baseUrl}${localePath("/")}`;
    const pageUrl = `${baseUrl}${localePath(GUIDE_PATH)}`;

    useSeoMeta({
      title: () => t("seo.exportGuideTitle"),
      description: () => t("seo.exportGuideDescription"),
      ogTitle: () => t("seo.exportGuideTitle"),
      ogSiteName: "WhatsAnalyze",
      ogDescription: () => t("seo.exportGuideDescription"),
      ogUrl: pageUrl,
    });

    // Only what Google still shows for a page like this: the breadcrumb
    // trail, and the article's title and date. HowTo and FAQ rich results no
    // longer appear at all (FAQ since May 2026), so the steps are not marked
    // up as either.
    useBreadcrumbSchema(
      computed(() => [
        { name: "WhatsAnalyze", url: homeUrl },
        { name: title.value, url: pageUrl },
      ]),
    );
    useHead(() => ({
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title.value,
            description: t("seo.exportGuideDescription"),
            inLanguage: localeProperties.value.language,
            dateModified: `${STEPS_CHECKED}T00:00:00Z`,
            author: {
              "@type": "Organization",
              name: "WhatsAnalyze",
              url: `${baseUrl}/`,
            },
            mainEntityOfPage: pageUrl,
          }),
        },
      ],
    }));

    const checkedNote = computed(() =>
      t("exportGuidePage.checkedNote", {
        // UTC on both ends, or a reader west of Greenwich is told the day
        // before.
        date: new Intl.DateTimeFormat(localeProperties.value.language, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(`${STEPS_CHECKED}T00:00:00Z`)),
      }),
    );

    const { chatReady, nextSteps } = useNextStepCards();

    const compareColumns = COMPARE_TOOLS;
    const compareRows = computed(() =>
      COMPARE_ROWS.map((row) => ({
        key: row,
        label: t(`exportGuidePage.compare.${row}.label`),
        cells: Object.fromEntries(
          COMPARE_TOOLS.map(({ key }) => [
            key,
            {
              text: t(`exportGuidePage.compare.${row}.${key}`, {
                pdfPrice: formatPrice(ONE_TIME_PRICE, locale.value),
                proPrice: formatPrice(SUBSCRIPTION_PRICE, locale.value),
              }),
              mark: COMPARE_MARKS[row]?.[key],
            },
          ]),
        ),
      })),
    );
    const compareSourceLead = computed(() =>
      t("exportGuidePage.compareSourceLead", {
        date: new Intl.DateTimeFormat(localeProperties.value.language, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(`${EXPORT_GUIDE_TOOLS_CHECKED}T00:00:00Z`)),
      }),
    );

    const breadcrumbs = computed(() => [
      { label: "WhatsAnalyze", to: localePath("/") },
      { label: title.value },
    ]);

    await content;

    return {
      t,
      localePath,
      page,
      compareColumns,
      compareRows,
      compareSourceLead,
      EXPORT_GUIDE_SOURCES,
      title,
      breadcrumbs,
      checkedNote,
      chatReady,
      nextSteps,
      trackHeroCta: () =>
        analyticsTools.ctaClick("export_guide", "hero_dropzone"),
      trackNextStep: (item) =>
        analyticsTools.ctaClick("export_guide", item.cta),
      trackBottomCta: () => {
        scrollToDropzone();
        analyticsTools.ctaClick("export_guide", "scroll_to_dropzone");
      },
    };
  },
};
</script>
<style lang="scss" scoped>
.export-guide__computer {
  margin-top: 2rem;

  a {
    color: $c-blue-accent-dark;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.export-guide__explainer,
.export-guide__dropzone {
  margin-top: clamp(2rem, 5vw, 3rem);
}

// Four cards: two by two, or all four in a row on a wide screen, rather than
// the three and a stray one that auto-fit makes of them.
.export-guide__cards.landing-cards {
  @media (min-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1000px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.export-guide__extras {
  padding-bottom: clamp(2.5rem, 6vw, 4rem);
}

.export-guide__compare-more {
  margin-top: 1.5rem;
  text-align: start;

  a {
    color: $c-blue-accent-dark;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.export-guide__sources {
  margin-top: 1rem;
  font-size: 0.85rem;
  opacity: 0.7;
  text-align: start;
  overflow-wrap: anywhere;

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}
</style>
