<template>
  <div class="landing-page">
    <ChatHero
      privacy="cloud"
      :breadcrumbs="breadcrumbs"
      :title="t('situationWhatToReply.heroTitle')"
      :subtitle="t('situationWhatToReply.heroSubtitle')"
    >
      <!-- One card, two modes. Paste needs no export; the whole chat gives a
           better reply. Before the first pasted reply the paste box offers
           the whole chat (yes opens the upload steps here). A chat from
           earlier in this visit, or saved on this device, is one line in
           paste mode, so coming back still starts with the paste box. -->
      <p class="reply-note">{{ t("situationWhatToReply.pasteNote") }}</p>
      <div id="paste-reply" class="reply-card">
        <div class="reply-card__modes" role="tablist">
          <button
            v-for="option in MODES"
            :key="option"
            type="button"
            role="tab"
            class="reply-card__mode"
            :aria-selected="mode === option"
            :data-testid="`reply-mode-${option}`"
            @click="switchMode(option)"
          >
            {{ t(`situationWhatToReply.mode_${option}`) }}
          </button>
        </div>

        <div v-show="mode === 'paste'">
          <button
            v-if="chat || savedChat"
            type="button"
            class="reply-card__offer"
            data-testid="reply-use-chat"
            :disabled="opening"
            @click="useChat"
          >
            {{ t(offerLabel, { name: chatName }) }} →
          </button>
          <PasteReply ref="paste" @upload="openUpload" />
        </div>

        <div v-show="mode === 'chat'">
          <!-- Mounted from the start: it restores the chat open in this
               visit, which the paste mode then offers. -->
          <div v-show="!chat" id="dropzone-slot">
            <ToolDropzone
              ref="dropzone"
              tool-type="ai"
              title="uploadFlow.titles.whatToReply"
              not-in-chat
              @me="onMe"
              @analyzed="onAnalyzed"
              @dismiss="uploadDismissed"
            />
          </div>
          <template v-if="chat">
            <div class="reply-card__chat">
              <span>
                <strong>{{ chatName }}</strong>
                <span class="reply-card__count mono-label">
                  {{
                    t("situationWhatToReply.chatMessages", {
                      n: messageCount.toLocaleString(locale),
                    })
                  }}
                </span>
              </span>
              <button
                type="button"
                class="reply-card__change"
                data-testid="reply-change-chat"
                @click="changeChat"
              >
                {{ t("situationWhatToReply.chatChange") }}
              </button>
            </div>
            <AiCoach
              v-if="mode === 'chat'"
              :key="chatKey"
              :chat="chat"
              mode="cloud"
              :language="aiLanguage"
              :local-model="null"
              :me="me"
              summary=""
              :free="!subscribed"
              initial-kind="reply"
              reply-only
              :outsider="outsider"
              :pasted="paste?.message"
              @update:me="setMe"
              @change-me="changeMe"
            />
          </template>
        </div>
      </div>
      <!-- What the help looks like, next to the box as the PDF page shows
           its pages. -->
      <template #side>
        <!-- Below the box on a phone, so it says what it is; beside it on a
             wide screen, where it needs no title. -->
        <h2 class="examples-title">
          {{ t("situationWhatToReply.exampleHeading") }}
        </h2>
        <ReplyExample @start="toCard" />
      </template>
    </ChatHero>

    <LandingSection
      theme="dark"
      :eyebrow="t('situationWhatToReply.showEyebrow')"
      :title="t('situationWhatToReply.showTitle')"
      :text="t('situationWhatToReply.showText')"
    >
      <LandingCards :items="showCards" />
    </LandingSection>

    <!-- The whole-chat tab, step by step, and what's free. -->
    <LandingSection
      theme="light"
      :eyebrow="t('situationWhatToReply.stepsEyebrow')"
      :title="t('situationWhatToReply.stepsTitle')"
    >
      <LandingSteps :steps="steps" />
      <h3 class="plans-title">{{ t("situationWhatToReply.plansTitle") }}</h3>
      <LandingCards class="plans" :items="plans" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="localePath('how-to-export-your-whatsapp-chat')">
          {{ t("toolsAi.guideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection
      theme="white"
      :eyebrow="t('situationWhatToReply.ownWordsEyebrow')"
      :title="t('situationWhatToReply.ownWordsTitle')"
      :text="t('situationWhatToReply.ownWordsText')"
    />

    <LandingSection
      theme="light"
      :eyebrow="t('situationWhatToReply.limitsEyebrow')"
      :title="t('situationWhatToReply.limitsTitle')"
    >
      <LandingCards :items="limits" />
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('situationWhatToReply.privacyEyebrow')"
      :title="t('situationWhatToReply.privacyTitle')"
      :text="t('situationWhatToReply.privacyText')"
    >
      <LandingCards :items="privacy" />
    </LandingSection>

    <!-- The coach hands over to these instead of coaching (utils/ai/coach.js):
         the same words and helplines, so the page promises what it shows. -->
    <LandingSection
      theme="white"
      :eyebrow="t('situationWhatToReply.supportEyebrow')"
      :title="t('situationWhatToReply.supportTitle')"
      :text="t('situationWhatToReply.supportText')"
    >
      <div class="support">
        <AppIcon
          name="mdi-shield-alert-outline"
          size="24"
          class="support__icon"
        />
        <div>
          <strong>{{ t("toolsHub.supportTitle") }}</strong>
          <p>{{ t("toolsHub.supportText") }}</p>
        </div>
      </div>
      <p class="support__device">
        {{
          t("situationWhatToReply.supportDevice", {
            dontKeep: t("library.dontKeep"),
            saved: t("library.saved"),
            chat: t("situationWhatToReply.mode_chat"),
          })
        }}
      </p>
    </LandingSection>

    <LandingSection theme="light" :title="t('situationWhatToReply.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('situationWhatToReply.ctaTitle')"
      :cta-text="t('situationWhatToReply.ctaButton')"
      cta-to="#paste-reply"
      :disclaimer="t('situationWhatToReply.disclaimer')"
      @click="onCtaClick"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, ref, shallowRef } from "vue";
import ChatHero from "~/components/landing/ChatHero.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import type { ChatMessage } from "~/composables/useChatTool";
import { useSubscriptionStore } from "~/stores/subscription";
import { AI_LANGUAGES, type AiLanguage } from "~/functions/src/ai/insights";

// Loads with whole-chat mode: most visitors only paste.
const AiCoach = defineAsyncComponent(
  () => import("~/components/ai/AiCoach.vue"),
);
import PasteReply from "~/components/situations/what-to-reply/PasteReply.vue";
import ReplyExample from "~/components/situations/what-to-reply/ReplyExample.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useLibrary, useSavedChatLabels } from "~/composables/useLibrary";
import {
  NOT_IN_CHAT,
  chatPeopleCounts,
  useWhoAreYou,
} from "~/composables/useWhoAreYou";
import { SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";

/** This page in analytics: the CTA clicks. */
const SOURCE = "landing_what_to_reply";
const MODES = ["paste", "chat"] as const;

const { t, locale } = useI18n();
const localePath = useLocalePath();
const breadcrumbs = useToolBreadcrumbs("situationWhatToReply.navLabel");

useSeoMeta({
  title: () => t("situationWhatToReply.seoTitle"),
  description: () => t("situationWhatToReply.seoDescription"),
  ogTitle: () => t("situationWhatToReply.ogTitle"),
  ogDescription: () => t("situationWhatToReply.ogDescription"),
  ogType: "website",
  ogUrl: () => `https://whatsanalyze.com${localePath("/tools/what-to-reply")}`,
});

const price = computed(() => formatPrice(SUBSCRIPTION_PRICE, locale.value));

const mode = ref<(typeof MODES)[number]>("paste");
const paste = ref<InstanceType<typeof PasteReply> | null>(null);
const dropzone = ref<{ chooseFile: () => void } | null>(null);
/** The visitor opened the upload steps (not a chat restored on load). */
const uploading = ref(false);

/** The chat for whole-chat mode: uploaded here, or open from earlier. */
const chat = shallowRef<ChatMessage[] | null>(null);
/** A new chat starts its reply help fresh. */
const chatKey = ref(0);
const me = ref<string | null>(null);
const library = useLibrary();
const { name: savedName } = useSavedChatLabels();
const subscriptionStore = useSubscriptionStore();
const subscribed = computed(
  () => !!(subscriptionStore.getEmail && subscriptionStore.getSubscriptionId),
);
const aiLanguage = computed<AiLanguage>(() =>
  locale.value in AI_LANGUAGES ? (locale.value as AiLanguage) : "en",
);

function switchMode(next: (typeof MODES)[number]) {
  if (next === mode.value) return;
  mode.value = next;
  if (next === "chat") analyticsTools.ctaClick(SOURCE, "whole_chat");
}

/** The whole chat, from the paste box's offers or the example. */
async function openUpload() {
  mode.value = "chat";
  if (chat.value) return;
  uploading.value = true;
  await nextTick();
  dropzone.value?.chooseFile();
}

/** A chat saved on this device but not open in this tab yet. */
const savedChat = computed(() =>
  library.ready.value ? library.lastOpened.value : null,
);
const opening = ref(false);

async function useChat() {
  analyticsTools.ctaClick(SOURCE, "saved_chat");
  if (!chat.value && savedChat.value) {
    opening.value = true;
    const opened = await library.open(savedChat.value.id, { source: SOURCE });
    opening.value = false;
    if (!opened) return;
    showChat(opened.messages, opened.chat.me);
  }
  mode.value = "chat";
}

function showChat(messages: ChatMessage[], name?: string | null) {
  outsider.value = false;
  chat.value = messages;
  chatKey.value++;
  me.value = name ?? null;
}

function changeChat() {
  chat.value = null;
  void openUpload();
}

// The upload steps the paste box opened, closed with no chat: back to it
// (after its yes, the reply comes there after all).
function uploadDismissed() {
  if (paste.value?.uploadClosed()) mode.value = "paste";
}

const counts = computed(() => chatPeopleCounts(chat.value));
const people = computed(() => counts.value.map((person) => person.name));
const messageCount = computed(() =>
  counts.value.reduce((n, person) => n + person.count, 0),
);

async function onAnalyzed(payload: {
  messages: ChatMessage[];
  me?: string | null;
}) {
  showChat(payload.messages, payload.me);
  if (!uploading.value) return;
  uploading.value = false;
  paste.value?.chatRead();
  await nextTick();
  document
    .getElementById("paste-reply")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/** "I'm not in this chat", said in "Which one is you?"; not saved. */
const outsider = ref(false);

/** The answer to "Which one is you?" (saved with the chat by the question). */
function onMe(name: string) {
  outsider.value = name === NOT_IN_CHAT;
  if (!outsider.value) me.value = name;
}

const whoAreYou = useWhoAreYou();
async function changeMe() {
  const name = await whoAreYou.ask({
    people: people.value,
    counts: Object.fromEntries(
      counts.value.map((person) => [person.name, person.count]),
    ),
    chatId: library.idFor(chat.value),
    surface: "tool_ai",
    outsider: true,
    again: true,
  });
  if (name) onMe(name);
}

/** Who the reader is, kept with the saved chat for the next visit. */
function setMe(name: string) {
  outsider.value = false;
  me.value = name;
  const id = library.idFor(chat.value);
  if (id) void library.setMe(id, name);
}

/** "Anna", "Saturday crew", or the people in it for an unsaved chat. */
const chatName = computed(() => {
  const saved = chat.value
    ? library.chatById(library.idFor(chat.value))
    : savedChat.value;
  if (saved) return savedName(saved);
  const others = people.value.filter((person) => person !== me.value);
  try {
    return new Intl.ListFormat(locale.value, { type: "conjunction" }).format(
      others.slice(0, 3),
    );
  } catch {
    return others.slice(0, 3).join(", ");
  }
});
const offerLabel = computed(() =>
  (chat.value ? people.value.length > 2 : savedChat.value?.isGroup)
    ? "situationWhatToReply.offerGroup"
    : "situationWhatToReply.offerChat",
);

/** The example's button: back up to the card, ready to paste. */
function toCard() {
  analyticsTools.ctaClick(SOURCE, "scroll_to_dropzone");
  document
    .getElementById("paste-reply")
    ?.scrollIntoView({ behavior: "smooth", block: "center" });
  if (mode.value === "paste") {
    document
      .getElementById("paste-reply-message")
      ?.focus({ preventScroll: true });
  }
}

function onCtaClick() {
  document
    .getElementById("paste-reply")
    ?.scrollIntoView({ behavior: "smooth", block: "center" });
  analyticsTools.ctaClick(SOURCE, "other");
}

const cards = (prefix: string, icons: string[], params = {}) =>
  icons.map((icon, i) => ({
    icon,
    title: t(`situationWhatToReply.${prefix}${i + 1}Title`, params),
    text: t(`situationWhatToReply.${prefix}${i + 1}Text`, params),
  }));

const showCards = computed(() =>
  cards("show", [
    "mdi-format-quote-open",
    "mdi-reply-all-outline",
    "mdi-information-outline",
    "mdi-account-off-outline",
  ]),
);

const steps = computed(() =>
  [1, 2, 3].map((i) => ({
    title: t(`situationWhatToReply.step${i}Title`),
    // The card's own labels, so the steps match the screen.
    text: t(`situationWhatToReply.step${i}Text`, {
      reply: t("situationWhatToReply.pasteButton"),
      chat: t("situationWhatToReply.mode_chat"),
    }),
  })),
);

const plans = computed(() =>
  cards(
    "plan",
    [
      "mdi-message-text-outline",
      "mdi-cloud-outline",
      "mdi-star-circle-outline",
    ],
    { price: price.value },
  ),
);

const limits = computed(() =>
  cards("limit", [
    "mdi-chart-timeline-variant",
    "mdi-text-box-search-outline",
    "mdi-timer-sand",
    "mdi-alert-circle-outline",
  ]),
);

const privacy = computed(() =>
  cards(
    "privacy",
    ["mdi-cellphone-lock", "mdi-shield-lock-outline", "mdi-incognito"],
    {
      dontKeep: t("library.dontKeep"),
      chat: t("situationWhatToReply.mode_chat"),
    },
  ),
);

const faq = computed(() =>
  [1, 2, 3, 4, 5, 6].map((i) => ({
    q: t(`situationWhatToReply.faq${i}Q`),
    a: t(`situationWhatToReply.faq${i}A`, { price: price.value }),
  })),
);

useToolSchema({ faqItems: faq });
</script>

<style lang="scss" scoped>
.examples-title {
  margin-bottom: 1rem;
  font-size: clamp(1.3rem, 5vw, 1.6rem);
  font-weight: 750;
  letter-spacing: -0.02em;
  text-align: center;

  // Beside the box (ChatHero's wide layout).
  @media (min-width: 1000px) {
    display: none;
  }
}

// Right under the hero's "Cloud AI · Anonymized", for both modes.
// Aligned like that line: centered on a phone, left beside the example.
.reply-note {
  margin-top: -0.4rem;
  font-size: 0.85rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.65);
}

// Beside the card, from its top: when a mode makes the card taller or
// shorter, only what is below it moves (centred, the title jumped).
@media (min-width: 1000px) {
  .landing-page :deep(.chat-hero.chat-hero--side .chat-hero__side) {
    grid-row: 3;
    align-self: start;
    margin-top: clamp(1rem, 3vh, 1.75rem);
  }
}

// White like the upload box it holds in whole-chat mode.
// minmax(0, 1fr): the saved-chat list's one-line labels widened the card
// past a phone's screen.
.reply-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  max-width: 600px;
  margin: 1.5rem auto 0;
  padding: clamp(1rem, 3vw, 1.6rem);
  border-radius: 20px;
  background: #ffffff;
  color: #1d1d1f;
  text-align: left;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  scroll-margin-top: 5rem;
}

.reply-card__modes {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 0.25rem;
  border-radius: 999px;
  background: #f0f0f2;
}

.reply-card__mode {
  padding: 0.55rem 0.8rem;
  border: 0;
  border-radius: 999px;
  background: none;
  color: rgba(29, 29, 31, 0.7);
  font: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;

  &[aria-selected="true"] {
    background: #ffffff;
    color: #1d1d1f;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }
}

.reply-card__offer {
  width: 100%;
  margin-bottom: 1rem;
  padding: 0.7rem 1rem;
  border: 1px solid rgba(33, 166, 141, 0.5);
  border-radius: 14px;
  background: #e7f6f2;
  color: #1f7a6d;
  font: inherit;
  font-weight: 600;
  text-align: start;
  cursor: pointer;
}

.reply-card__chat {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid rgba(29, 29, 31, 0.1);
}

.reply-card__count {
  margin-inline-start: 0.5rem;
  font-size: 0.78rem;
  color: rgba(29, 29, 31, 0.6);
}

.reply-card__change {
  padding: 0;
  border: 0;
  background: none;
  color: $c-blue-accent-dark;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.plans-title {
  margin-top: clamp(2.5rem, 6vw, 4rem);
  font-size: clamp(1.3rem, 2.4vw, 1.7rem);
  font-weight: 700;
}

// Under its own heading, not a section title: closer than the cards' default.
.landing-cards.plans {
  margin-top: 1.5rem;
}

.support {
  display: flex;
  gap: 0.9rem;
  max-width: 640px;
  margin: 2rem auto 0;
  padding: 1.2rem 1.4rem;
  border-left: 4px solid #b45309;
  border-radius: 16px;
  background: #f5f5f7;
  text-align: left;
  line-height: 1.5;

  p {
    margin-top: 0.4rem;
  }
}

.support__icon {
  flex: none;
  color: #b45309;
}

.support__device {
  max-width: 640px;
  margin: 1.2rem auto 0;
  font-size: 0.95rem;
  color: rgba(29, 29, 31, 0.68);
}

.landing-page__guide-link {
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
</style>
