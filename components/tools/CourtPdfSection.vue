<template>
  <!-- The court PDF right under the upload: on the court and relationship
       pages it is the product, so it is not buried under the analyzer's
       charts. The upload box is the page's, in its hero: it hands the chat
       over through the functions exposed below. -->
  <OneTimePurchaseReturn :chat="chat" :checkout-source="checkoutSource" />
  <LandingSection v-if="chat" theme="white" :title="title">
    <div id="court-document" class="court-pdf">
      <p v-if="mediaNotLoaded" class="media-note">
        {{ $t("courtEvidence.mediaNotLoaded") }}
      </p>
      <CourtDocumentOptions
        v-model:is-period="isPeriod"
        v-model:from="from"
        v-model:to="to"
        v-model:paper="paper"
        :language="language"
        :messages="chat.chatObject"
        :attachments="attachments"
        :selection="selection"
        :disabled="building"
        @update:language="chooseLanguage"
      />
      <!-- #payButton: where PdfDownloadPopup scrolls a returning buyer. A
           period without messages has nothing to download or to buy. -->
      <div
        id="payButton"
        :class="{ 'is-unavailable': !selection.count }"
        :inert="!selection.count"
      >
        <PdfDownloadPopup
          :chat="chat"
          :attachments="attachments"
          :ego="ego"
          :source="source"
          :is-valid-subscription="isSubscriptionValid"
          :court-paper="paper"
          :court-language="language"
          :court-period="selection.status === 'excerpt' ? selection : null"
          court
          @building="building = $event"
        />
      </div>
    </div>
  </LandingSection>
</template>

<script setup>
import {
  computed,
  markRaw,
  nextTick,
  onMounted,
  ref,
  shallowRef,
  watch,
} from "vue";
import { defaultPaper } from "~/utils/pdf/paperDefault";
import { storeToRefs } from "pinia";
import PdfDownloadPopup from "~/components/ChatVisualization/PdfDownloadPopup.vue";
import CourtDocumentOptions from "~/components/tools/CourtDocumentOptions.vue";
import OneTimePurchaseReturn from "~/components/ChatVisualization/OneTimePurchaseReturn.vue";
import { Chat } from "~/utils/transformChatData";
import { useSubscriptionStore } from "~/stores/subscription";
import { scrollToSettled } from "~/utils/scroll";
import { chatFingerprint } from "~/utils/chatFingerprint";
import { COURT_TEXTS, courtLanguageFor } from "~/utils/courtDocument";
import { selectPeriod } from "~/utils/courtPeriod";

defineProps({
  title: { type: String, required: true },
  // analytics label for a one-time purchase made here
  checkoutSource: { type: String, required: true },
});

// kept out of Vue's deep reactivity: Chat caches its lazy getters on itself,
// and proxying a whole chat is slow
const chat = shallowRef(null);
const attachments = shallowRef([]);
const source = shallowRef(null);
const ego = computed(() => chat.value?.messagesPerPerson[0]?.name || "");
const { isSubscriptionValid } = storeToRefs(useSubscriptionStore());
// A chat restored from the browser session (a reload, the way back from
// Stripe) keeps its attachments' names but not the files, so the exhibit
// index cannot hash them until the export is dropped again.
const mediaNotLoaded = computed(
  () =>
    attachments.value.length > 0 &&
    attachments.value.every((file) => !file.zipEntry && !file.decompressedData),
);

// Remembered on this device, so a buyer back from checkout gets the paper
// they chose; otherwise the one their region prints on.
const PAPER_KEY = "wa-court-paper";
const paper = ref("a4");
function storedPaper() {
  try {
    return localStorage.getItem(PAPER_KEY);
  } catch {
    return null;
  }
}
onMounted(() => {
  const stored = storedPaper();
  paper.value =
    stored === "a4" || stored === "letter" ? stored : defaultPaper();
});
watch(paper, (value) => {
  try {
    localStorage.setItem(PAPER_KEY, value);
  } catch {
    // the choice lasts for this page only
  }
});

// ----- how much of the chat, and the document's language. Kept for the tab:
// paying is a full page load, and the PDF made on the way back has to be the
// one that was chosen. The period only for the chat it was chosen for.
const LANGUAGE_KEY = "wa-court-language";
const PERIOD_KEY = "wa-court-period";
const { locale } = useI18n();
const language = ref(courtLanguageFor(locale.value));
const isPeriod = ref(false);
const from = ref("");
const to = ref("");
const building = ref(false);

const selection = computed(() =>
  selectPeriod(
    chat.value?.chatObject || [],
    isPeriod.value ? { from: from.value, to: to.value } : {},
  ),
);

function stored(key) {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
function store(key, value) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // the choice lasts for this page only
  }
}

onMounted(() => {
  const chosen = stored(LANGUAGE_KEY);
  if (chosen && Object.hasOwn(COURT_TEXTS, chosen)) language.value = chosen;
});
// By hand only: the preset follows the page's language.
function chooseLanguage(code) {
  language.value = code;
  store(LANGUAGE_KEY, code);
}
watch([isPeriod, from, to], () => {
  if (!chat.value) return;
  store(
    PERIOD_KEY,
    JSON.stringify({
      chat: chatFingerprint(chat.value),
      isPeriod: isPeriod.value,
      from: from.value,
      to: to.value,
    }),
  );
});

/** The period chosen for this chat earlier in the tab, else the whole chat. */
function restorePeriod() {
  let saved = null;
  try {
    saved = JSON.parse(stored(PERIOD_KEY));
  } catch {
    // not ours, or cut off: the whole chat
  }
  const mine = saved && saved.chat === chatFingerprint(chat.value);
  isPeriod.value = !!mine && saved.isPeriod === true;
  from.value = (mine && saved.from) || "";
  to.value = (mine && saved.to) || "";
}

function onChatAnalyzed(payload) {
  const analyzed = markRaw(new Chat(payload.messages));
  // Which app it came from, for the PDF (utils/messengers chatMessenger) and
  // the chat's fingerprint, by which the period is found again.
  analyzed.messenger = payload.messenger;
  chat.value = analyzed;
  // Before the download section sees the chat: it may make a paid PDF at once.
  restorePeriod();
  attachments.value = payload.attachments || [];
  source.value = payload.source || null;
  nextTick(() => scrollToSettled("#court-document", { offset: 80 }));
}

defineExpose({ onChatAnalyzed, reset: () => (chat.value = null) });
</script>

<style lang="scss" scoped>
.media-note {
  margin: 0 0 1rem;
  padding: 0.9rem 1.1rem;
  border-radius: $wa-radius-md;
  background: rgba(33, 166, 141, 0.08);
  color: $wa-ink-muted;
  font-size: 0.875rem;
  line-height: 1.5;
}

.court-pdf {
  max-width: 960px;
  margin: 3rem auto 0;
  scroll-margin-top: 6rem;
}

#payButton {
  scroll-margin-top: 6rem;

  &.is-unavailable {
    opacity: 0.4;
  }
}
</style>
