<template>
  <div class="landing-page">
    <ChatHero
      :breadcrumbs="breadcrumbs"
      :title="t('toolsChatViewer.heroTitle')"
      :subtitle="t('toolsChatViewer.heroSubtitle')"
      :note="t('toolsInactivity.heroNote')"
    >
      <div
        id="dropzone-slot"
        @change.capture="acted = true"
        @drop.capture="acted = true"
        @click.capture="acted = true"
      >
        <ToolDropzone
          tool-type="viewer"
          @analyzed="onChatAnalyzed"
          @me="me = $event"
        />
      </div>
    </ChatHero>

    <div v-if="chat" id="viewer" class="viewer-page__chat">
      <LazyChatViewer
        :key="chat.id"
        :messages="chat.messages"
        :attachments="chat.attachments"
        :messenger="chat.messenger"
        :me="me"
      />
    </div>

    <LandingSection theme="light" :title="t('toolsChatViewer.featuresTitle')">
      <LandingCards :items="features" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="localePath('/how-to-export-your-whatsapp-chat')">
          {{ t("toolsChatViewer.guideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection theme="white" :title="t('toolsChatViewer.faqTitle')">
      <LandingFaq :items="faqItems" />
    </LandingSection>

    <LandingCta
      :title="t('toolsChatViewer.ctaTitle')"
      :cta-text="t('toolsChatViewer.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('toolsChatViewer.ctaNote')"
      :disclaimer="t('toolsChatViewer.disclaimer')"
      @click="onBottomCtaClick"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref, shallowRef, toRaw } from "vue";
import ChatHero from "~/components/landing/ChatHero.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import type {
  ChatAttachment,
  ChatMessage,
  Messenger,
} from "~/composables/useChatTool";
import { analyticsTools } from "~/composables/useAnalytics";
import { scrollToSettled } from "~/utils/scroll";

const { t } = useI18n();
const localePath = useLocalePath();
const breadcrumbs = useToolBreadcrumbs("toolsHub.toolViewerTitle");

useSeoMeta({
  title: () => t("toolsChatViewer.seoTitle"),
  description: () => t("toolsChatViewer.seoDescription"),
  ogTitle: () => t("toolsChatViewer.seoTitle"),
  ogDescription: () => t("toolsChatViewer.seoDescription"),
  ogType: "website",
  ogUrl: "https://whatsanalyze.com/tools/chat-viewer",
});

const faqItems = computed(() =>
  [1, 2, 3, 4].map((n) => ({
    q: t(`toolsChatViewer.faq${n}Q`),
    a: t(`toolsChatViewer.faq${n}A`),
  })),
);
useToolSchema({
  faqItems,
  app: {
    nameKey: "toolsHub.toolViewerTitle",
    descriptionKey: "toolsChatViewer.seoDescription",
  },
});

const features = computed(() =>
  ["mdi-message-text-outline", "mdi-magnify", "mdi-filter-variant"].map(
    (icon, at) => ({
      icon,
      title: t(`toolsChatViewer.feature${at + 1}Title`),
      text: t(`toolsChatViewer.feature${at + 1}Text`),
    }),
  ),
);

/** About the sticky header's height (--wa-header-height). */
const HEADER = 60;
/** The visitor used the upload box, rather than coming back to the page. */
const acted = ref(false);
const me = ref("");
const chat = shallowRef<{
  id: number;
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  messenger?: Messenger;
} | null>(null);

function onChatAnalyzed(payload: {
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  messenger?: Messenger;
  me?: string | null;
}) {
  me.value = payload.me ?? "";
  chat.value = {
    id: (chat.value?.id ?? 0) + 1,
    // A chat handed over by another tool comes out of shared state as a
    // proxy, which is slow to read tens of thousands of messages through.
    messages: toRaw(payload.messages),
    attachments: toRaw(payload.attachments),
    messenger: payload.messenger,
  };
  // To the chat that was just opened. One restored from earlier in the visit
  // waits below, so arriving on the page doesn't move it.
  if (acted.value) {
    void nextTick(() => scrollToSettled("#viewer", { offset: HEADER }));
  }
}

function onBottomCtaClick() {
  scrollToDropzone();
  analyticsTools.ctaClick("viewer", "scroll_to_dropzone");
}
</script>

<style scoped>
.viewer-page__chat {
  /* Its height is there before the viewer's script is, so nothing jumps. */
  min-height: min(calc(100dvh - var(--wa-header-height, 60px)), 57.5rem);
  padding: 0.75rem;
  background: #f5f5f7;
}

.landing-page__guide-link {
  margin-top: 2rem;
}

.landing-page__guide-link a {
  color: var(--wa-accent-dark);
  font-weight: 600;
}

.viewer-page__chat > :deep(.chat-viewer) {
  max-width: 1080px;
  margin: 0 auto;
}
</style>
