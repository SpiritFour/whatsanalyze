<template>
  <div
    class="landing-page home-landing"
    :style="{ '--messenger-brand': selectedMessenger.color }"
  >
    <!-- Mounted at once, so a buyer back from checkout sees their payment
         being confirmed while the tab's chat is still being put back. Until
         then no chat is on screen, and "upload it again" would flash up for
         a chat that is saved. -->
    <OneTimePurchaseReturn
      :chat="chat"
      :chat-pending="!restored"
      checkout-source="home_pdf"
    />

    <div v-if="isSample" class="home-sample-bar" data-html2canvas-ignore>
      <div class="home-sample-bar__inner">
        <span class="home-sample-bar__label">{{
          $t("homeLanding.sampleResultsTitle")
        }}</span>
        <button
          type="button"
          class="home-sample-bar__button"
          @click="clearSample"
        >
          {{ $t("homeLanding.sampleOwnChat") }}
        </button>
      </div>
    </div>

    <!-- Before a chat is open, the hero and the features under it fill the
         first screen. -->
    <div class="home-intro" :class="{ 'home-intro--full': !isShowingChats }">
      <LandingHero
        :title="useLandingCopy ? landingTitle : $t('analyzeInSeconds')"
        :subtitle="useLandingCopy ? landingDescription : ''"
      >
        <template #title>
          <span v-if="useLandingCopy"
            >{{ brandedTitle.before
            }}<span :style="{ color: selectedMessenger.color }">{{
              brandedTitle.name
            }}</span
            >{{ brandedTitle.after }}</span
          >
          <i18n-t
            v-else
            keypath="homeLanding.heroTitle"
            tag="span"
            scope="global"
          >
            <template #messenger>
              <MessengerWord
                :names="messengerNames"
                :colors="messengerColors"
                :index="activeMessengerIndex"
              />
            </template>
          </i18n-t>
        </template>
        <template #after-title>
          <MessengerLogos v-model="pickedMessenger" />
        </template>
        <div id="dropzone-slot" ref="upload" class="home-upload" tabindex="-1">
          <p class="home-upload__specs">
            <AppIcon name="mdi-lock-outline" size="12" color="#25d366" />
            <span class="mono-label">{{ $t("uploadFlow.privateLine") }}</span>
          </p>
          <FileHandler
            ref="fileHandler"
            :offer-sample="!isShowingChats"
            :messenger="selectedMessenger"
            :exclude-chat-id="newChat ? library.idFor(messages) : null"
            @hide_explanation="isShowingChats = $event && !leaving"
            @new_messages="uploadedMessages"
            @open="openSaved"
            @me="setMe"
            @flow_closed="nextStop = null"
          >
          </FileHandler>

          <LibraryStatus
            v-if="isShowingChats"
            :messages="messages"
            :source="source"
            :sample="isSample"
            surface="home"
          />

          <p v-if="isSubscriptionValid" class="home-upload__subscriber">
            <AppIcon name="mdi-star-circle-outline" size="18" color="#60d8bd" />
            Thanks for supporting us. You can download unlimited PDF's for free.
            <NuxtLink :to="localePath('/subscribe')">More Info</NuxtLink>
          </p>
        </div>
      </LandingHero>
      <div
        v-if="!isShowingChats && !useLandingCopy"
        class="home-intro__features"
      >
        <HomeFeatures @choose="uploadFor" />
      </div>
    </div>

    <LandingSection
      v-if="isShowingChats"
      id="results"
      theme="light"
      :reveal="false"
    >
      <!-- A long chat takes seconds to lay out after the box already says
           "Done!", and this section used to sit white the whole time. It
           lies over the results rather than above them, so they don't jump
           up when it goes. -->
      <div class="home-results">
        <div
          v-if="preparing"
          class="home-results-loading"
          role="status"
          data-testid="results-loading"
        >
          <span class="home-results-loading__spinner" aria-hidden="true"></span>
          <span>{{ $t("preparingAnalysis") }}</span>
        </div>
        <LazyChartsResults
          ref="results"
          :class="{ invisible: preparing }"
          :attachments="attachments"
          :chat="chat"
          :source="source"
          :source-name="sourceName"
          :messenger="chatMessenger"
          :sample="isSample"
          :is-valid-subscription="isSubscriptionValid"
          @rendered="preparing = false"
          @own-chat="clearSample"
        />
      </div>
    </LandingSection>

    <div v-if="useLandingCopy && $slots.article" id="detailed-guide">
      <slot name="article" />
    </div>

    <template v-if="!isShowingChats">
      <LandingSection
        v-if="!useLandingCopy"
        theme="light"
        :title="$t('homeLanding.previewTitle')"
        :text="$t('homeLanding.previewText')"
      >
        <LazyChartsExampleGraphs class="home-preview" />
      </LandingSection>

      <!-- Wrapped season (WRAPPED_HOME_PROMO in config/wrapped.js) -->
      <LandingSection
        v-if="wrappedPromo"
        theme="dark"
        :text="$t('wrappedPromo.text')"
      >
        <template #eyebrow>
          <MessengerLabel
            label="wrappedPromo.eyebrow"
            :name="selectedMessenger.name"
          />
        </template>
        <template #title>
          <MessengerLabel
            label="wrappedPromo.title"
            :name="selectedMessenger.name"
            :year="wrappedYear"
          />
        </template>
        <p class="home-wrapped__action">
          <LandingButton
            :to="wrappedLink"
            class="home-wrapped__button"
            data-testid="home-wrapped"
            @click="trackWrappedPromo"
          >
            <MessengerLabel
              label="wrappedPromo.cta"
              :name="selectedMessenger.name"
              :year="wrappedYear"
            />
          </LandingButton>
        </p>
      </LandingSection>

      <!--      PDF -->
      <LandingSection
        theme="white"
        :eyebrow="$t('homeLanding.pdfEyebrow')"
        :text="$t('homeLanding.pdfText')"
      >
        <template #title>
          <MessengerLabel
            label="messengerLanding.pdfTitle"
            :name="selectedMessenger.name"
          />
        </template>
        <img
          :src="pdfExampleImage"
          alt=""
          class="home-pdf__image"
          loading="lazy"
        />
      </LandingSection>

      <LandingSection
        id="export-guide"
        theme="light"
        :eyebrow="$t('toolsHub.sectionStepsEyebrow')"
      >
        <template #title>
          <MessengerLabel
            label="homeLanding.howToExport"
            :name="selectedMessenger.name"
          />
        </template>
        <ExportExplainer
          v-if="selectedMessenger.id === 'whatsapp'"
          cta="toolDropzone.selectFile"
        />
        <MessengerExportSteps v-else :messenger="selectedMessenger" />

        <p
          :id="useLandingCopy && !$slots.article ? 'detailed-guide' : undefined"
          class="home-guide-link"
        >
          <NuxtLink :to="exportGuideLink">
            <MessengerLabel
              label="messengerLanding.guideLink"
              :name="selectedMessenger.name"
            />
            →
          </NuxtLink>
        </p>
      </LandingSection>

      <LandingSection
        v-if="!useLandingCopy"
        theme="light"
        :eyebrow="$t('home.press.eyebrow')"
      >
        <div class="home-press">
          <a
            v-for="site in pressQuotes"
            :key="site.source"
            :href="site.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img :src="site.logo" :alt="site.source" loading="lazy" />
          </a>
        </div>
        <LazyLandingQuotes hydrate-never :quotes="quotes" />
      </LandingSection>

      <LandingSection
        id="faq"
        theme="white"
        :eyebrow="$t('homeLanding.faqEyebrow')"
      >
        <template #title>
          <MessengerLabel
            label="messengerLanding.faqTitle"
            :name="selectedMessenger.name"
          />
        </template>
        <LazyLandingFaq hydrate-on-visible :items="faqItems" />
      </LandingSection>

      <!-- The heading comes from the section here; on /about the page's own
           hero carries it, so the component itself no longer ships one. -->
      <LandingSection v-if="!useLandingCopy" theme="light" :title="$t('about')">
        <LazyAbout hydrate-never />
      </LandingSection>

      <LandingCta
        :title="$t('homeLanding.ctaTitle')"
        :cta-text="$t('analyzeYourChat')"
        cta-to="#dropzone-slot"
        :disclaimer="$t('toolsHub.disclaimer')"
      />
    </template>
  </div>
</template>

<script>
import { markRaw, toRaw } from "vue";
import OneTimePurchaseReturn from "~/components/ChatVisualization/OneTimePurchaseReturn.vue";
import MessengerLogos from "~/components/landing/MessengerLogos.vue";
import MessengerWord from "~/components/landing/MessengerWord.vue";
import MessengerExportSteps from "~/components/landing/MessengerExportSteps.vue";
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
import {
  chatMessenger,
  getSupportedMessenger,
  messengerGuideLocation,
  messengerQuery,
  SUPPORTED_MESSENGERS,
  wrappedLandingLocation,
} from "~/utils/messengers/supported";
import {
  analyticsChat,
  analyticsTools,
  trackEvent,
} from "~/composables/useAnalytics";
import { useSubscriptionStore } from "~/stores/subscription";
import { storeToRefs } from "pinia";
import {
  saveChatSession,
  loadChatSession,
  clearChatSession,
} from "~/utils/chatSession";
import { scrollToSettled } from "~/utils/scroll";
import { nextPaint } from "~/utils/nextPaint";
import { useAnalyzerMessenger } from "~/composables/useAnalyzerMessenger";
import { useLibrary } from "~/composables/useLibrary";
import { parseChatFile, useSharedChat } from "~/composables/useChatTool";
import { loadUpload, mediaForSelection } from "~/utils/uploadStore";
import pdfExampleImage from "~/assets/img/whatsapp export pdf.png";
import { WRAPPED_HOME_PROMO } from "~/config/wrapped";
import HomeFeatures from "~/components/landing/HomeFeatures.vue";
import { getTargetYear } from "~/utils/wrapped/dateUtils";

// The chart maths (and moment) load with the first chat, not with the page.
let Chat;

export default {
  components: {
    OneTimePurchaseReturn,
    MessengerLogos,
    MessengerWord,
    MessengerExportSteps,
    MessengerLabel,
    HomeFeatures,
  },
  props: {
    landingTitle: { type: String, default: "" },
    landingDescription: { type: String, default: "" },
  },
  setup(props) {
    const { t } = useI18n();
    const { baseUrl } = useRuntimeConfig().public;

    const localePath = useLocalePath();
    const { activeMessenger, landingMessenger } = useAnalyzerMessenger();
    // The "works with" row: each pick is counted, to see whether visitors
    // look for the other apps.
    const pickedMessenger = computed({
      get: () => activeMessenger.value,
      set: (id) => {
        if (id !== activeMessenger.value) analyticsChat.messengerSelected(id);
        activeMessenger.value = id;
      },
    });
    const selectedMessenger = computed(() =>
      getSupportedMessenger(activeMessenger.value),
    );
    const useLandingCopy = computed(() =>
      Boolean(
        props.landingTitle &&
        activeMessenger.value === landingMessenger.value?.id,
      ),
    );
    const brandedTitle = computed(() => {
      const name = selectedMessenger.value.name;
      const index = props.landingTitle.indexOf(name);
      return index === -1
        ? { before: props.landingTitle, name: "", after: "" }
        : {
            before: props.landingTitle.slice(0, index),
            name,
            after: props.landingTitle.slice(index + name.length),
          };
    });
    const activeMessengerIndex = computed(() =>
      SUPPORTED_MESSENGERS.indexOf(selectedMessenger.value),
    );
    const messengerNames = computed(() =>
      SUPPORTED_MESSENGERS.map((app) =>
        t("homeLanding.heroMessenger", { messenger: app.name }),
      ),
    );
    if (!props.landingTitle) {
      useSeoMeta({
        title: () =>
          selectedMessenger.value.id === "whatsapp"
            ? t("seo.homeTitle")
            : `${t("homeLanding.heroTitle", { messenger: messengerNames.value[activeMessengerIndex.value] })} – WhatsAnalyze`,
        description: () => t("seo.homeDescription"),
        ogTitle: () => t("seo.homeTitle"),
        ogSiteName: "WhatsAnalyze",
        ogDescription: () => t("seo.homeDescription"),
        ogUrl: () => new URL(localePath("/"), baseUrl).href,
      });
    }
    const wrappedLink = computed(() =>
      localePath(wrappedLandingLocation(selectedMessenger.value.id)),
    );
    const exportGuideLink = computed(() =>
      localePath(messengerGuideLocation(selectedMessenger.value)),
    );
    return {
      activeMessenger,
      landingMessenger,
      pickedMessenger,
      activeMessengerIndex,
      selectedMessenger,
      useLandingCopy,
      brandedTitle,
      exportGuideLink,
      messengerNames,
      messengerColors: SUPPORTED_MESSENGERS.map((app) => app.color),
      localePath,
      wrappedPromo: WRAPPED_HOME_PROMO,
      wrappedYear: getTargetYear(),
      wrappedLink,
      trackWrappedPromo: () => analyticsTools.ctaClick("home", "wrapped"),
      library: useLibrary(),
      sharedChat: useSharedChat(),
      isSubscriptionValid: storeToRefs(useSubscriptionStore())
        .isSubscriptionValid,
    };
  },
  data() {
    return {
      isShowingChats: false,
      // Where a chat goes once uploaded, picked in the feature row: "pdf"
      // and "ai" open that tool with it, "charts" these results.
      nextStop: null,
      // On the way to a tool: the results here are not built.
      leaving: false,
      chat: undefined,
      // The chat as parsed, which the saved-chat line under the box needs.
      messages: undefined,
      isSample: false,
      attachments: undefined,
      source: undefined,
      sourceName: undefined,
      chatMessenger: undefined,
      loading: false,
      // The open chat was just uploaded and saved for the first time. It is
      // left out of the box's saved chats until the next visit: added there
      // while the page scrolls to the results, it pushed them down.
      newChat: false,
      // A chat is on its way to the results, which are not on screen yet.
      preparing: false,
      // The chat this tab had open is back on screen, or there was none.
      restored: false,
      pdfExampleImage,
      currentYear: new Date().getFullYear(),
    };
  },
  computed: {
    // The press quotes are translated and live with the Wrapped messages —
    // the homepage shows the same three, rather than a German-only copy.
    pressQuotes() {
      const quotes = this.$tm("home.press.quotes");
      return Array.isArray(quotes) ? quotes : [];
    },
    quotes() {
      return [
        ...this.pressQuotes.map((site) => ({
          text: site.quote,
          attribution: site.source,
        })),
      ];
    },
    faqItems() {
      const privacy = {
        q: this.$t("privacyFAQTitle"),
        a: this.$t("privacyFAQContent"),
      };
      if (this.selectedMessenger.id !== "whatsapp") {
        return [
          privacy,
          {
            q: this.$t("messengerLanding.mediaQuestion"),
            a: this.$t("messengerLanding.mediaAnswer"),
          },
        ];
      }
      return [
        privacy,
        { q: this.$t("howToExport"), a: this.$t("howToExportLong") },
        { q: this.$t("howToGroup"), a: this.$t("howToGroupLong") },
        { q: this.$t("howToArchiveiOS"), a: this.$t("howToArchiveiOSLong") },
        {
          q: this.$t("howToArchiveAndroid"),
          a: this.$t("howToArchiveAndroidLong"),
        },
        { q: this.$t("howToBackupiOS"), a: this.$t("howToBackupiOSLong") },
        {
          q: this.$t("howToBackupAndroid"),
          a: this.$t("howToBackupAndroidLong"),
        },
      ];
    },
  },
  created() {
    if (import.meta.client) {
      const query = this.$route.query;
      const ref = query.ref || query.affiliate || query.partner || query.source;
      if (ref) {
        trackEvent("campaign_referral", {
          referrer_code: String(ref),
          landing_page: this.$route.path,
        });
      }
    }
  },
  async mounted() {
    // The chat this visitor already has open: handed over in memory by a
    // tool, then the tab's saved chat, then the copy kept for the tab (a chat
    // that isn't saved, e.g. where the browser refuses storage).
    const sharedChat = this.sharedChat;
    if (sharedChat?.messages?.length) {
      const needsMedia =
        sharedChat.attachments?.length &&
        !sharedChat.attachments.some(
          (attachment) => attachment.zipEntry || attachment.decompressedData,
        );
      await this.showChat(
        needsMedia && !sharedChat.sample
          ? await this.withKeptMedia(sharedChat)
          : sharedChat,
        { scroll: this.$route.hash === "#results" },
      );
      if (!sharedChat.sample) void this.library.adopt(sharedChat.messages);
      if (!this.$route.hash) {
        this.$nextTick(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }
    } else if (!(await this.restoreSaved())) {
      const savedSession = loadChatSession();
      if (savedSession && savedSession.messages?.length > 0) {
        try {
          await this.showChat(
            await this.withKeptMedia({
              messages: savedSession.messages,
              attachments: savedSession.attachments || [],
              source: savedSession.source || null,
              sample: savedSession.sample,
              sourceName: savedSession.sourceName,
              messenger: savedSession.messenger,
            }),
          );
          if (!savedSession.sample)
            void this.library.adopt(savedSession.messages);
        } catch (err) {
          // A chat we cannot rebuild must not take the whole page down with
          // it — drop it and show the upload form instead.
          console.error("Could not restore the previous chat:", err);
          clearChatSession();
          this.isShowingChats = false;
          this.chat = undefined;
        }
      }
    }

    // Arriving from "Open Chat Analyzer" on the subscribe page: they came for
    // their download, so take them to it rather than to the hero.
    if (this.$route.hash === "#payButton" && this.isShowingChats) {
      this.$nextTick(() => scrollToSettled("#payButton", { offset: 100 }));
    }
    this.restored = true;
  },
  methods: {
    /** The upload, as "Analyze your chat now" opens it, for a feature. */
    uploadFor(stop) {
      this.nextStop = stop;
      this.$refs.fileHandler?.chooseFile();
    },
    /**
     * The chat, uploaded for the PDF or the AI reading, straight to that
     * tool. Handed over in memory, as from the results (ResultsLenses):
     * sessionStorage drops large chats. It is saved on this device already.
     */
    openTool(stop, chatObject) {
      this.leaving = true;
      this.sharedChat = chatObject;
      const messenger = messengerQuery(chatObject.messenger);
      return navigateTo(
        this.localePath(
          stop === "pdf"
            ? { path: "/tools/whatsapp-to-pdf", query: messenger }
            : {
                path: "/tools/ai-chat-analyzer",
                query: { ask: "present", ...messenger },
              },
        ),
      );
    },
    /** The reader, answered after the chat went on screen. */
    setMe(name) {
      if (this.chat) this.chat.me = name;
    },
    async clearSample() {
      if (!this.isSample) return;

      if (this.sharedChat?.sample) this.sharedChat = null;
      clearChatSession();
      this.isShowingChats = false;
      this.isSample = false;
      this.preparing = false;
      this.chat = undefined;
      this.messages = undefined;
      this.attachments = undefined;
      this.source = undefined;
      this.sourceName = undefined;
      this.chatMessenger = undefined;

      await this.$nextTick();
      this.$refs.upload?.focus({ preventScroll: true });
      scrollToSettled("#dropzone-slot", { offset: 80 });
    },
    /**
     * A chat restored after a full page load (a reload, the way back from
     * Stripe) has its messages but not its photos and voice messages. The
     * export kept for the tab (FileHandler) has them, if it is this chat's.
     */
    async withKeptMedia(restored) {
      const kept = await loadUpload();
      if (kept?.selection) {
        const attachments = mediaForSelection(
          kept.selection,
          restored.messages,
          restored.source,
        );
        return attachments
          ? {
              ...restored,
              attachments,
              messenger:
                restored.messenger ?? kept.selection.messenger ?? "signal",
            }
          : restored;
      }
      const file = kept?.file;
      if (!file) return restored;
      const sources = restored.chat?.sources ?? [restored.source];
      const same = sources.some(
        (source) => source?.name === file.name && source?.size === file.size,
      );
      if (!same) return restored;
      try {
        const { attachments } = await parseChatFile(file);
        return { ...restored, attachments };
      } catch (err) {
        console.warn("Could not read the kept export:", err);
        return restored;
      }
    },
    /** The saved chat this tab had open, back on screen. */
    async restoreSaved() {
      const saved = await this.library.restoreActive();
      if (!saved) return false;
      try {
        await this.showChat(await this.withKeptMedia(saved));
        return true;
      } catch (err) {
        console.error("Could not restore the saved chat:", err);
        this.isShowingChats = false;
        this.chat = undefined;
        return false;
      }
    },
    /** A saved chat opened from "Your chats": straight to its results. */
    async openSaved(saved) {
      this.nextStop = null;
      this.newChat = false;
      await this.showChat(saved, { scroll: true });
      const restored = await this.withKeptMedia(saved);
      // A different chat may have opened while the archive was being read.
      if (this.messages === toRaw(saved.messages)) {
        this.attachments = restored.attachments;
      }
    },
    /**
     * A chat that was just dropped on the page. The results render ~700px
     * below the hero, so without this the upload looks like it did nothing —
     * the post-payment return already scrolls, and this makes the two agree.
     */
    uploadedMessages(chatObject) {
      const stop = this.nextStop;
      this.nextStop = null;
      if (stop === "pdf" || stop === "ai")
        return this.openTool(stop, chatObject);
      this.sharedChat = null;
      this.newChat = !this.library.idFor(chatObject.messages);
      // A script a deploy took away: back to the upload box, not a blank page.
      this.showChat(chatObject, { scroll: true }).catch((error) => {
        console.error("Could not show the chat:", error);
        this.isShowingChats = false;
      });
    },
    /**
     * Puts a chat on screen: the placeholder first, painted, then the work.
     * Building the Chat and its charts holds the page for seconds on a long
     * chat, and nothing painted before it is seen until it is done.
     */
    async showChat(chatObject, { scroll = false } = {}) {
      this.isShowingChats = true;
      // Now, not with the chat: the saved-chat line above the results keeps
      // its room from the start, and a sample has none.
      this.isSample = !!chatObject.sample;
      this.preparing = true;
      if (scroll) {
        this.$nextTick(() => scrollToSettled("#results", { offset: 80 }));
      }
      await nextPaint();
      try {
        Chat ??= (await import("~/utils/transformChatData")).Chat;
        if (!this.newMessages(chatObject)) this.preparing = false;
      } catch (error) {
        this.preparing = false;
        throw error;
      }
    },
    newMessages(chatObject) {
      // we only update with default chat object if chat_ is undefined
      if (!chatObject.default || this.chat === undefined) {
        // Raw: proxying every message of a long chat buys nothing.
        this.messages = markRaw(chatObject.messages);
        this.isSample = !!chatObject.sample;
        this.attachments = chatObject.attachments;
        this.source = chatObject.source || null;
        this.sourceName = chatObject.sourceName ?? this.source?.name;
        this.chatMessenger = chatObject.messenger ?? this.activeMessenger;
        this.chat = new Chat(chatObject.messages);
        // Which app it came from, for the PDF (utils/messengers chatMessenger).
        this.chat.messenger = chatObject.messenger;
        // Who the visitor is ("Which one is you?"), or as saved with the chat.
        this.chat.me = chatObject.me ?? chatObject.chat?.me ?? null;
        if (!this.isSample) {
          analyticsChat.chatAnalyzed(
            this.chat.numPersonsInChat,
            this.chat.numPersonsInChat > 2,
            chatMessenger(chatObject),
          );
        }
        saveChatSession(chatObject);
        return true;
      }
      return false;
    },
  },
};
</script>

<style lang="scss" scoped>
.home-landing {
  --messenger-text: color-mix(in srgb, var(--messenger-brand) 48%, #13232b);
}

.home-landing :deep(.landing-section--dark) {
  --messenger-text: var(--messenger-brand);
}

.home-sample-bar {
  position: fixed;
  top: calc(var(--wa-header-height) + 1px);
  inset-inline: 0;
  z-index: 99;
  border-bottom: 1px solid $wa-border;
  background: $wa-surface-white;
  color: $wa-ink;
  box-shadow: $wa-shadow-sm;
}

.home-sample-bar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  max-width: $wa-shell-width;
  padding: 0.4rem 1.5rem;
  margin: 0 auto;
}

.home-sample-bar__label {
  font-size: 0.9rem;
  font-weight: 600;
}

.home-sample-bar__button {
  min-height: 44px;
  padding: 0.5rem 1rem;
  border-radius: $wa-radius-pill;
  background: $wa-accent-dark;
  color: $wa-surface-white;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-ink;
  }
}

@media (max-width: 767px) {
  .home-sample-bar {
    top: calc(max(var(--wa-header-height), 60px) + 0.5rem);
    border: 0;
    background: transparent;
    box-shadow: none;
    pointer-events: none;
  }

  .home-sample-bar__inner {
    justify-content: center;
    padding: 0 1rem;
  }

  .home-sample-bar__label {
    display: none;
  }

  .home-sample-bar__button {
    box-shadow: $wa-shadow-accent;
    pointer-events: auto;
  }
}

#export-guide,
#detailed-guide {
  scroll-margin-top: 6rem;
}

.home-wrapped__button {
  border: 1px solid color-mix(in srgb, var(--messenger-brand) 50%, transparent);
  background: color-mix(in srgb, var(--messenger-brand) 12%, #0d1418);
  box-shadow: none;

  &:hover {
    background: color-mix(in srgb, var(--messenger-brand) 20%, #0d1418);
    box-shadow: none;
  }
}

// A screen tall, so the footer stays out of view until the results push it.
.home-results {
  position: relative;
  min-height: 100vh;
}

.home-results-loading {
  position: absolute;
  inset-inline: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  min-height: 50vh;
  font-weight: 600;
  color: $wa-ink-muted;
}

.home-results-loading__spinner {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 4px solid rgba(33, 166, 141, 0.2);
  border-top-color: #21a68d;
  // A transform animation runs off the main thread, so it keeps turning
  // while the charts are being built.
  animation: home-results-spin 0.8s linear infinite;
  will-change: transform;
}

@keyframes home-results-spin {
  to {
    transform: rotate(360deg);
  }
}

.home-upload {
  max-width: 640px;
  margin: 0 auto;
  scroll-margin-top: 6rem;
}

// "Upload directly" is for those who have the file already: on a pointer it
// shows when the box is hovered, out of the way at its bottom edge. On touch
// there is no hover, and tapping the box opens the file picker anyway.
.home-upload :deep(.chat-upload__direct) {
  position: absolute;
  left: 50%;
  bottom: 0.3rem;
  margin: 0;
  padding: 2px 8px;
  font-size: 0.75rem;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-50%);
  transition: opacity 0.2s ease;
}

.home-upload :deep(.chat-upload:hover .chat-upload__direct),
.home-upload :deep(.chat-upload:focus-within .chat-upload__direct) {
  opacity: 0.8;
}

@media (hover: hover) {
  .home-upload :deep(.chat-upload) {
    padding-bottom: max(clamp(0.8rem, 3vw, 2rem), 1.9rem);
  }
}

@media (hover: none) {
  .home-upload :deep(.chat-upload__direct) {
    display: none;
  }
}

.home-upload__specs {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: $wa-ink-invert-faint;
  opacity: 0.7;
}

.home-upload__subscriber {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1.2rem;
  font-size: 0.9rem;
  color: $wa-ink-invert-muted;

  a {
    color: $wa-accent-light;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.home-preview {
  margin-top: clamp(2.2rem, 5vw, 3.6rem);
}

.home-wrapped__action {
  margin-top: 2rem;
  text-align: center;
}

.home-pdf__image {
  display: block;
  width: 100%;
  max-width: 720px;
  margin: clamp(2.2rem, 5vw, 3.6rem) auto 0;
  border-radius: $wa-radius-xl;
  border: 1px solid $wa-border;
  box-shadow: $wa-shadow-md;
}

.home-pdf__action {
  margin-top: 2.2rem;
}

.home-press {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: clamp(1.5rem, 5vw, 3.5rem);
  margin-top: clamp(2rem, 4vw, 3rem);

  img {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    opacity: 0.75;
    transition:
      filter 0.2s ease,
      opacity 0.2s ease;
  }
}

.home-about {
  max-width: 44rem;
  margin: clamp(2rem, 4vw, 3rem) auto 0;
  font-size: 1.05rem;
  line-height: 1.7;
  color: $wa-ink-muted;
}

.home-guide-link {
  margin-top: 2rem;
  text-align: center;

  a {
    color: var(--messenger-text);
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

// Before a chat is open the hero and its features fill the first screen, so
// the first thing read is its title and the upload box, not the heading of the
// section under it. svh is the screen with the browser's bars showing, so the
// page does not jump when they hide; vh is for browsers without it. The
// Wrapped banner's room is left out too. A hero with more in it than fits
// just grows.
.home-intro {
  background: #0d1418;
}

.home-intro--full {
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--wa-header-height) - var(--wa-banner-height));
  min-height: calc(100svh - var(--wa-header-height) - var(--wa-banner-height));
}

// Room the hero leaves on a tall screen goes above and below the features,
// rather than piling up under the upload box.
.home-intro__features {
  margin-block: auto;
  padding: 0 1rem clamp(1.25rem, 4vh, 2.5rem);
}

// On a phone the row has to fit under the upload box on the first screen.
@media (max-width: 599px) {
  .home-intro--full :deep(.landing-hero) {
    padding-bottom: 1rem;
  }

  .home-intro__features {
    padding-bottom: 0.75rem;
  }
}

// On a phone the upload and sample buttons sat below the first screen: on a
// 375×812 screen "Select Chat File" ended at 814px, while iOS Safari shows
// about 640px. The room comes from the padding, the subtitle (which moves
// under the upload box), the privacy line and the box's icon; the "works
// with" row keeps its size.
@media (max-width: 599px) {
  .home-landing {
    :deep(.landing-hero) {
      padding-top: 1.75rem;
    }

    :deep(.landing-hero__title) {
      font-size: 1.9rem;
    }

    // The copy's children join the hero's own column, so the subtitle can
    // follow the upload box while it stays first in the page's text.
    :deep(.landing-hero__inner) {
      display: flex;
      flex-direction: column;
    }

    :deep(.landing-hero__copy) {
      display: contents;
    }

    :deep(.landing-hero__visual) {
      order: 1;
      margin-top: 1.1rem;
    }

    :deep(.landing-hero__subtitle) {
      order: 2;
      margin-top: 1.25rem;
      font-size: 1rem;
    }

    :deep(.chat-upload__bubble) {
      width: 44px;
      height: 44px;
      margin-bottom: 0.6rem;
    }

    :deep(.chat-upload__actions) {
      margin-top: 1.1rem;
    }
  }

  .home-upload__specs {
    flex-wrap: nowrap;
    gap: 0.35rem;
    margin-bottom: 0.75rem;
    font-size: 0.65rem;
    white-space: nowrap;
  }
}

// Tablets and small laptops: centred, with less room above the box, so the
// whole box is on the first screen.
@media (min-width: 600px) and (max-width: 1099px) {
  .home-landing {
    :deep(.landing-hero) {
      padding-top: 2.5rem;
    }

    :deep(.landing-hero__title) {
      font-size: clamp(2.4rem, 5vw, 3.2rem);
    }

    :deep(.landing-hero__subtitle) {
      margin-top: 1rem;
      font-size: 1.1rem;
    }

    :deep(.landing-hero__visual) {
      margin-top: 1.6rem;
    }
  }
}

// Laptops: on a 1280×720 screen "Analyze your chat now" ended at 792px. The
// title, the room above it and the gaps follow the screen's height, so a
// short laptop gets a tighter hero and a tall monitor keeps the full one.
@media (min-width: 1100px) {
  .home-landing {
    :deep(.landing-hero) {
      padding-top: clamp(1.5rem, 4vh, 4rem);
    }

    :deep(.landing-hero__title) {
      font-size: clamp(2.6rem, min(4.2vw, 6.5vh), 4.2rem);
    }

    :deep(.landing-hero__subtitle) {
      margin-top: 1rem;
      font-size: clamp(1.1rem, 2.6vh, 1.45rem);
    }

    :deep(.landing-hero__visual) {
      margin-top: clamp(1rem, 3vh, 3rem);
    }
  }
}
</style>
