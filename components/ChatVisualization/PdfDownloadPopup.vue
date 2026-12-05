<!-- eslint-disable vue/no-v-html -->
<template>
  <div
    class="wa-scope rounded-token-lg border border-solid border-[rgba(29,29,31,0.08)] bg-wa-surface-white p-6 text-center shadow-card md:p-8"
  >
    <!-- Court: what the document contains on the left, the file it will be
         made from and the button on the right. -->
    <div
      :class="
        court && 'grid gap-8 text-left md:grid-cols-[1.15fr_1fr] md:items-start'
      "
    >
      <div>
        <h2
          class="m-0 text-2xl font-bold text-wa-ink md:text-3xl"
          v-html="$t('downloadPDF')"
        ></h2>

        <p
          v-if="court"
          class="m-0 mt-2 text-sm leading-relaxed text-wa-ink-muted"
        >
          {{ $t("pdfStyleCourtHint") }}
        </p>

        <!-- The styled chat PDF has its live preview right above, so the
             example of the chart-style PDF would only mislead there. -->
        <img
          v-if="!court && !chatView"
          :src="pdfExampleImage"
          alt=""
          class="mx-auto mt-6 w-full max-w-[560px] rounded-token border border-solid border-[rgba(29,29,31,0.08)]"
          loading="lazy"
        />
        <!-- The analyzer downloads the chat PDF in its default look; the
             tool is where it is designed. The chat goes along in memory. -->
        <p
          v-if="!court && !chatView"
          class="m-0 mt-4 text-sm text-wa-ink-muted"
          data-pdf-customize
        >
          {{ $t("pdfCustomizeTitle") }}
          <NuxtLink
            :to="localePath('/tools/whatsapp-to-pdf')"
            class="font-semibold text-wa-accent no-underline hover:underline"
            @click="handOverToTool"
          >
            {{ $t("pdfCustomizeLink") }}
          </NuxtLink>
        </p>
        <!-- The example image shows the visual style, so the court style gets its
         own summary instead of a misleading preview. -->
        <ul
          v-else-if="court"
          class="m-0 mt-6 list-none space-y-3 p-0 text-sm text-wa-ink"
        >
          <li
            v-for="feature in courtFeatures"
            :key="feature"
            class="flex items-start gap-3"
          >
            <span
              class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[rgba(33,166,141,0.12)] text-xs font-bold text-wa-accent"
              aria-hidden="true"
              >✓</span
            >
            <span>{{ feature }}</span>
          </li>
        </ul>
      </div>

      <div>
        <!-- The file the transcript is made from, as its cover page will state it. -->
        <dl
          v-if="court"
          class="m-0 rounded-token border border-solid border-[rgba(29,29,31,0.1)] bg-[#fafafa] p-5 font-mono text-xs leading-relaxed text-wa-ink"
        >
          <dt class="sr-only">File</dt>
          <dd class="m-0 break-all font-sans text-base font-semibold">
            {{ source?.name || "WhatsApp chat" }}
          </dd>
          <dt class="sr-only">Contents</dt>
          <dd class="m-0 mt-1 text-wa-ink-muted">
            <template v-for="(part, index) in fileSummary" :key="part">
              <span v-if="index"> · </span>
              <span class="whitespace-nowrap">{{ part }}</span>
            </template>
          </dd>
          <template v-if="source?.sha256">
            <dt
              class="mt-4 font-sans text-[0.7rem] font-semibold uppercase tracking-wider text-wa-ink-faint"
            >
              SHA-256
            </dt>
            <dd v-for="line in sourceHashLines" :key="line" class="m-0">
              {{ line }}
            </dd>
          </template>
          <template v-if="media.total">
            <dt class="sr-only">Media</dt>
            <dd class="m-0 mt-4 font-sans text-sm text-wa-ink">
              {{ $t("pdfMediaIncluded", media) }}
            </dd>
          </template>
        </dl>
        <!-- Before anyone pays: a chat exported without media gives a PDF
             that can list its photos but not show them. -->
        <p
          v-if="court && media.found < media.total"
          class="m-0 mt-3 rounded-token bg-[rgba(217,119,6,0.08)] p-4 text-left text-sm leading-relaxed text-wa-ink"
        >
          {{ $t("pdfMediaMissing", { missing: media.total - media.found }) }}
        </p>

        <!-- Building the PDF takes a while on a long chat: say which step it
             is on, with a real percentage while the pages are laid out. -->
        <div
          v-show="isLoading"
          class="mx-auto mt-6 max-w-[420px]"
          role="status"
          aria-live="polite"
          data-pdf-status
        >
          <p
            class="m-0 flex items-center justify-center gap-2 text-sm text-wa-ink-muted"
          >
            <span
              v-if="!progress || progress >= 100"
              class="block h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-solid border-[rgba(29,29,31,0.15)] border-t-wa-accent"
              aria-hidden="true"
            ></span>
            <span>{{ statusText }}</span>
          </p>
          <div
            v-show="progress"
            class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[rgba(29,29,31,0.08)]"
            role="progressbar"
            :aria-valuenow="Math.round(progress)"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              class="h-full rounded-full bg-wa-accent transition-all"
              :style="{ width: progress + '%' }"
            ></div>
          </div>
          <p class="m-0 mt-2 text-xs text-wa-ink-faint">
            {{ $t("pdfMadeLocally") }}
          </p>
        </div>

        <!-- Download dialog -->
        <div class="mt-6 flex justify-center">
          <v-dialog v-model="showDownloadPopup" width="550">
            <template #activator="{ props: activatorProps }">
              <UiButton
                v-if="hasFullAccess"
                size="lg"
                v-bind="activatorProps"
                :loading="job === 'full'"
                :disabled="isLoading"
                data-pdf-download
                @click="downloadFull"
              >
                <span
                  v-html="
                    saveReady === 'full' ? $t('pdfSaveOpen') : $t('downloadNow')
                  "
                ></span>
              </UiButton>
              <UiButton
                v-else
                size="lg"
                class="mt-6"
                v-bind="activatorProps"
                @click="trackFullPdfInterest('pdf_full_button')"
              >
                <IconDownload />
                <span v-html="$t('downloadFullChatPDF')"></span>
              </UiButton>
            </template>

            <v-card class="wa-scope relative rounded-token-lg">
              <button
                type="button"
                class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-lg text-wa-ink-faint hover:bg-[rgba(29,29,31,0.06)] hover:text-wa-ink"
                :aria-label="$t('closeButton')"
                @click="showDownloadPopup = false"
              >
                ✕
              </button>

              <div class="px-7 pb-7 pt-7 text-left">
                <h3
                  class="m-0 pr-8 text-xl font-bold text-wa-ink"
                  v-html="$t('popupTitle')"
                ></h3>
                <p
                  class="m-0 mt-1 text-sm text-wa-ink-muted"
                  v-html="$t('popupSubtitle')"
                ></p>

                <div v-if="isLoading" class="loading my-4" />

                <!-- Download button if subscribed -->
                <UiButton
                  v-if="hasFullAccess"
                  size="lg"
                  class="mt-6"
                  block
                  :loading="job === 'full'"
                  :disabled="isLoading"
                  @click="downloadFull"
                >
                  <span
                    v-html="
                      saveReady === 'full'
                        ? $t('pdfSaveOpen')
                        : $t('downloadNow')
                    "
                  ></span>
                </UiButton>

                <!-- Payment section if the full PDF is not unlocked yet. The
                     subscription comes first: its first month costs less than
                     the one PDF, and it covers every chat. -->
                <template v-else>
                  <div class="plan-option plan-option--featured mt-6">
                    <span class="plan-option__badge">{{
                      $t("bestValue")
                    }}</span>
                    <div class="flex items-baseline justify-between gap-4">
                      <span class="text-sm font-semibold text-wa-ink">
                        {{ $t("subscriptionTitle") }}
                      </span>
                      <span class="whitespace-nowrap text-right">
                        <strong class="text-2xl text-wa-ink">{{
                          introPrice
                        }}</strong>
                        <span class="block text-xs text-wa-ink-faint">
                          {{ $t("popupFirstMonth") }}
                        </span>
                      </span>
                    </div>
                    <p class="m-0 mt-2 text-sm leading-relaxed text-wa-ink">
                      {{ $t("popupSubscriptionPerk") }}
                    </p>
                    <p class="m-0 mt-1 text-xs text-wa-ink-muted">
                      {{
                        $t("popupSubscriptionTerms", {
                          price: subscriptionPrice,
                        })
                      }}
                    </p>
                    <!-- Straight to Stripe, like the one-time payment: one tap,
                         not a detour through /subscribe. -->
                    <UiButton
                      size="lg"
                      class="mt-4"
                      block
                      data-pdf-subscribe
                      :loading="isSubscriptionLoading"
                      @click="paySubscriptionStripe"
                    >
                      {{ $t("chooseSubscription") }}
                    </UiButton>
                    <!-- What Pro is, the AI first, for whoever wants to read
                         before paying. The PDF is still made when they are
                         back subscribed. -->
                    <NuxtLink
                      :to="subscribeLink"
                      class="mt-3 block text-center text-xs font-semibold text-wa-accent no-underline hover:underline"
                      data-pdf-subscribe-more
                      @click="subscribeForPdf('pdf_popup_more')"
                    >
                      {{ $t("popupSubscriptionMore") }}
                    </NuxtLink>
                  </div>

                  <div class="plan-option mt-4">
                    <div class="flex items-baseline justify-between gap-4">
                      <span class="text-sm font-semibold text-wa-ink">
                        {{ $t("oneTimeTitle") }}
                      </span>
                      <span class="whitespace-nowrap">
                        <s class="mr-2 text-sm text-wa-ink-faint">{{
                          oneTimeListPrice
                        }}</s>
                        <strong class="text-xl text-wa-ink">{{
                          oneTimePrice
                        }}</strong>
                      </span>
                    </div>
                    <p class="m-0 mt-2 text-sm text-wa-ink-muted">
                      {{ $t("popupOneTimePerk") }}
                    </p>
                    <UiButton
                      variant="secondary"
                      class="mt-4"
                      block
                      :loading="isOneTimeLoading"
                      @click="payOneTimeStripe"
                    >
                      <IconCard v-if="!isOneTimeLoading" />
                      <span
                        >{{ $t("chooseOneTime") }} ({{ oneTimePrice }})</span
                      >
                    </UiButton>
                  </div>
                  <p
                    class="m-0 mt-3 text-center text-xs text-wa-ink-faint"
                    v-html="$t('popupInfo')"
                  ></p>
                </template>
              </div>
            </v-card>
          </v-dialog>
        </div>
        <p
          v-if="saveReady === 'full'"
          class="m-0 mt-2 text-center text-xs text-wa-ink-faint"
          data-pdf-save-hint
        >
          {{ $t("pdfSaveReadyHint") }}
        </p>

        <!-- Printing: the same PDF, to paper. Under the download on every
             page that offers the chat PDF; see utils/pdf/printPdf.ts. -->
        <div v-if="!court" class="mt-3 flex flex-col items-center">
          <UiButton
            variant="secondary"
            size="lg"
            data-pdf-print
            :class="{ 'pdf-print--ready': printReady }"
            :loading="job === 'print'"
            :disabled="isLoading && job !== 'print'"
            @click="printPdf"
          >
            <svg
              v-if="job !== 'print'"
              viewBox="0 0 24 24"
              class="h-[18px] w-[18px]"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path
                d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
              />
              <rect x="6" y="14" width="12" height="7" rx="1" />
            </svg>
            {{ printReady ? $t("pdfTool.printOpen") : $t("pdfTool.print") }}
          </UiButton>
          <p class="m-0 mt-2 max-w-[420px] text-xs text-wa-ink-faint">
            {{
              printReady
                ? $t("pdfPrintReadyHint")
                : hasFullAccess
                  ? $t("pdfTool.printHintFull")
                  : $t("pdfTool.printHint")
            }}
          </p>
        </div>
      </div>
    </div>

    <!-- Pricing Section -->
    <div v-if="!hasFullAccess" class="mt-12">
      <h3 class="m-0 text-xl font-bold text-wa-ink md:text-2xl">
        {{ $t("pricingTitle") }}
      </h3>
      <p class="m-0 mt-2 text-sm text-wa-ink-muted">
        {{ $t("pricingSubtitle") }}
      </p>

      <div class="mt-6 grid gap-4 md:grid-cols-3">
        <!-- Free -->
        <div class="pricing-card">
          <div>
            <p class="pricing-card__title">{{ $t("freeTierTitle") }}</p>
            <p class="pricing-card__text">{{ $t("freeTierDescription") }}</p>
          </div>
          <div>
            <UiButton
              variant="secondary"
              block
              :loading="job === 'sample'"
              :disabled="isLoading"
              data-pdf-sample
              @click="handleFreePdfClick"
            >
              <IconDownload v-if="job !== 'sample'" />
              <span
                v-html="
                  saveReady === 'sample'
                    ? $t('pdfSaveOpen')
                    : $t('downloadFreePreviewPDF')
                "
              ></span>
            </UiButton>
            <p
              v-if="saveReady === 'sample'"
              class="m-0 mt-2 text-xs text-wa-ink-faint"
              data-pdf-save-hint
            >
              {{ $t("pdfSaveReadyHint") }}
            </p>
            <p class="pricing-card__price">{{ freePrice }}</p>
          </div>
        </div>

        <!-- One-time -->
        <div class="pricing-card">
          <div>
            <p class="pricing-card__title">{{ $t("oneTimeTitle") }}</p>
            <p class="pricing-card__text">
              {{ $t("oneTimeDescription", { price: oneTimePrice }) }}
            </p>
          </div>
          <div>
            <UiButton
              variant="secondary"
              block
              @click="
                showDownloadPopup = true;
                trackFullPdfInterest('pdf_full_card');
              "
            >
              <IconDownload />
              <span v-html="$t('downloadFullChatPDF')"></span>
            </UiButton>
            <p class="pricing-card__price">
              {{ oneTimePrice }}
              <span class="pricing-card__badge">-{{ discountPercent }}%</span>
              <s class="pricing-card__was">{{ oneTimeListPrice }}</s>
            </p>
          </div>
        </div>

        <!-- Subscription: the one we push, as its first month is the cheapest
             way to the full PDF. First on phones, where the cards stack. -->
        <div
          class="pricing-card pricing-card--featured order-first md:order-none"
        >
          <span class="pricing-card__ribbon">{{ $t("bestValue") }}</span>
          <div>
            <p class="pricing-card__title">{{ $t("subscriptionTitle") }}</p>
            <p class="pricing-card__text">
              {{
                $t("subscriptionDescription", {
                  price: introPrice,
                  monthlyPrice: subscriptionPrice,
                })
              }}
            </p>
          </div>
          <div>
            <SubscribeBtn
              variant="primary"
              source="pdf_pricing_card"
              @click="subscribeForPdf()"
            />
            <p class="pricing-card__price">
              {{ $t("subscriptionPriceFirstMonth", { price: introPrice }) }}
            </p>
            <p class="pricing-card__was pricing-card__was--block">
              {{ $t("then") }}
              {{ $t("subscriptionPriceAfter", { price: subscriptionPrice }) }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <!-- The analysis page's charts, drawn off screen for the PDF. -->
    <PdfAnalyticsCapture v-if="!court && !chatView" ref="analyticsCapture" />
  </div>
</template>

<script>
// file-saver is CJS: the named import resolves to undefined when Nitro
// renders this component on the server, which 500s the whole prerender.
import { messageAttachments } from "~/utils/messageAttachments";
import FileSaver from "file-saver";
import { toRaw } from "vue";
import {
  analyticsChat,
  analyticsEcommerce,
  analyticsTools,
  ITEM_FULL_PDF,
  ITEM_PRO_SUBSCRIPTION,
} from "~/composables/useAnalytics";
import {
  fetchOneTimeCheckoutUrl,
  fetchSubscriptionCheckoutUrl,
} from "~/utils/subscription";
import {
  INTRO_PRICE,
  ONE_TIME_DISCOUNT_PERCENT,
  ONE_TIME_LIST_PRICE,
  ONE_TIME_PRICE,
  SUBSCRIPTION_PRICE,
  formatPrice,
} from "~/utils/pricing";
import { chatFingerprint } from "~/utils/chatFingerprint";
import { scrollToSettled } from "~/utils/scroll";
import { renderChatViewPdf, renderCourtPdf } from "~/utils/pdf";
import {
  isIOS,
  openPreparedPdf,
  opensPdfInTab,
  printInFrame,
  removePrintFrame,
} from "~/utils/pdf/printPdf";
import { isPremiumDesign } from "~/utils/pdf/chatDesign";
import { chatPdfLabels, chatTitleFor } from "~/utils/pdf/chatLabels";
import { normalizeChatViewOptions } from "~/utils/pdf/chatStyles";
import { filterChatMessages } from "~/utils/pdf/chatView";
import { defaultPaper } from "~/utils/pdf/paperDefault";
import pdfExampleImage from "~/assets/img/whatsapp-to-pdf-example.webp";
import PdfAnalyticsCapture from "~/components/pdf/AnalyticsCapture.vue";
import { resolveStyle } from "~/utils/pdf/chatDesign";
import {
  formatExactTimestamp,
  formatFileSize,
  formatHash,
} from "~/utils/courtEvidence";

export default {
  components: { PdfAnalyticsCapture },
  props: {
    chat: { type: Object, required: true },
    attachments: { type: Array, default: () => [] },
    ego: { type: String, required: true },
    // name, size and SHA-256 of the uploaded export, for the court PDF
    source: { type: Object, default: null },
    isValidSubscription: { type: Boolean, default: false },
    // the court evidence transcript instead of the visual story
    court: { type: Boolean, default: false },
    // the court transcript's paper: "a4" or "letter"
    courtPaper: { type: String, default: "a4" },
    // the chat as on a phone, as designed in the WhatsApp to PDF tool:
    // { options, title, labels(printed, total), locale, assets } — see
    // utils/pdf/chatPdf.ts. Without it (the analyzer) the same PDF is made in
    // its default look.
    chatView: { type: Object, default: null },
  },
  setup() {
    return {
      oneTimePurchase: useOneTimePurchase(),
      purchaseDelivery: usePurchaseDelivery(),
      subscribeLink: useSubscribeLink(),
      localePath: useLocalePath(),
      sharedChat: useSharedChat(),
      baseUrl: useRuntimeConfig().public.baseUrl,
      pdfExampleImage,
      analyticsEcommerce,
    };
  },
  data() {
    return {
      showDownloadPopup: false,
      isLoading: false,
      isOneTimeLoading: false,
      isSubscriptionLoading: false,
      discountPercent: ONE_TIME_DISCOUNT_PERCENT,
      progress: 0,
      pdfFileType: null,
      // which button's PDF is being made: "full", "sample" or "print"
      job: null,
      // "charts", "preparing" or "pages": what the status line says
      phase: null,
      // Safari and iOS: a PDF made for printing, opened on the next tap
      printReady: false,
      // iPhone and iPad: the button ("full" or "sample") whose PDF is made
      // and handed to the share sheet on its next tap
      saveReady: null,
      // The export outlives a navigation away from the page; don't trigger a
      // download from a component that is already gone.
      isUnmounted: false,
    };
  },
  computed: {
    statusText() {
      if (this.phase === "charts") return this.$t("pdfStatusCharts");
      if (this.progress >= 100) return this.$t("pdfAssembling");
      if (this.progress > 0) {
        return this.$t("pdfStatusPages", {
          percent: Math.round(this.progress),
        });
      }
      return this.$t("pdfStatusPreparing");
    },
    /**
     * Every amount in this table goes through one formatter: it used to quote
     * "7,99 Euro", "7.99 EUR" and "15 EUR" within a single card.
     */
    freePrice() {
      return formatPrice(0, this.$i18n.locale);
    },
    oneTimePrice() {
      return formatPrice(ONE_TIME_PRICE, this.$i18n.locale);
    },
    oneTimeListPrice() {
      return formatPrice(ONE_TIME_LIST_PRICE, this.$i18n.locale);
    },
    introPrice() {
      return formatPrice(INTRO_PRICE, this.$i18n.locale);
    },
    subscriptionPrice() {
      return formatPrice(SUBSCRIPTION_PRICE, this.$i18n.locale);
    },
    /** ["2.4 MB", "536 Messages", "2019-08-26 – 2021-02-16"] */
    fileSummary() {
      const messages = toRaw(this.chat).chatObject || [];
      const day = (message) => formatExactTimestamp(message?.date).slice(0, 10);
      return [
        this.source?.size && formatFileSize(this.source.size),
        `${messages.length.toLocaleString()} ${this.$t("messages")}`,
        messages.length && `${day(messages[0])} – ${day(messages.at(-1))}`,
      ].filter(Boolean);
    },
    /** Files the chat refers to, and how many of them the upload contains. */
    media() {
      const names = new Set(
        (toRaw(this.chat).chatObject || [])
          .flatMap(messageAttachments)
          .map(({ fileName }) => fileName)
          .filter(Boolean),
      );
      const found = [...names].filter((name) =>
        this.attachments.some((file) => file.name.includes(name)),
      ).length;
      return { found, total: names.size };
    },
    sourceHashLines() {
      return formatHash(this.source?.sha256, 2);
    },
    courtFeatures() {
      return [1, 2, 3, 4].map((index) =>
        this.$t(`pdfStyleCourtFeature${index}`),
      );
    },
    /** What a full download is reported as. */
    fullFileType() {
      if (this.chatView) return "pdf_full_chat";
      return this.court ? "pdf_full_court" : "pdf_full";
    },
    fileName() {
      if (this.chatView) {
        // a file name, not a path: no slashes from a group's name
        const title = String(this.chatView.title).replace(/[\\/:*?"<>|]/g, "-");
        return `WhatsApp Chat - ${title.trim()}.pdf`;
      }
      return `${this.court ? "WhatsAnalyze Court Transcript" : "WhatsAnalyze"} - ${String(this.ego).trim()}.pdf`;
    },
    /** Identifies the chat on screen, to tie a single payment to it. */
    currentChatFingerprint() {
      // toRaw: reading every message through the reactive proxy would make
      // this depend on each one of them, and the chat's lazy getters mutate
      // themselves — the fingerprint would be recomputed over the whole chat
      // again and again while the PDF is being built.
      return chatFingerprint(toRaw(this.chat));
    },
    /** Unlocked by a subscription or by a single payment for this chat. */
    hasFullAccess() {
      return (
        this.isValidSubscription ||
        unlocksChat(this.oneTimePurchase, this.currentChatFingerprint)
      );
    },
  },
  watch: {
    // The buyer's status card says what this one does.
    statusText(status) {
      if (this.purchaseDelivery?.stage !== "building") return;
      this.purchaseDelivery = { ...this.purchaseDelivery, status };
    },
    progress(progress) {
      if (this.purchaseDelivery?.stage !== "building") return;
      this.purchaseDelivery = { ...this.purchaseDelivery, progress };
    },
    oneTimePurchase() {
      this.downloadPurchasedPdf();
    },
    // The buyer was told to upload the paid chat again — deliver it the moment
    // they do, without making them hunt for the button.
    currentChatFingerprint() {
      this.downloadPurchasedPdf();
    },
    // Another chat, design or access: a PDF made for printing or saving is
    // stale.
    chat() {
      this.releasePrint();
      this.releaseSave();
    },
    chatView() {
      this.releasePrint();
      this.releaseSave();
    },
    hasFullAccess() {
      this.releasePrint();
      this.releaseSave();
    },
    // The subscription is checked after the page is up, and may come later.
    isValidSubscription() {
      this.downloadPurchasedPdf();
    },
  },
  mounted() {
    this.downloadPurchasedPdf();
    this.warmAnalyticsWhenNear();
  },
  beforeUnmount() {
    this.isUnmounted = true;
    this.warmObserver?.disconnect();
    this.releasePrint();
    this.releaseSave();
  },
  methods: {
    /**
     * Start the download the buyer just paid for, with a single payment or a
     * subscription taken out from this chat's paywall. Either is cleared first
     * so that later navigations within the session do not download it again.
     */
    downloadPurchasedPdf() {
      const purchase = useOneTimePurchase();
      const fingerprint = this.currentChatFingerprint;
      // Only deliver into the chat that was paid for. If a different one is on
      // screen the purchase stays pending until that chat is uploaded again.
      const bought =
        purchase.value?.pendingDownload &&
        unlocksChat(purchase.value, fingerprint);
      // Subscribed from this chat's paywall: the PDF is what they came for.
      const subscribed =
        !bought && this.isValidSubscription && takeSubscribedPdf(fingerprint);
      if (!bought && !subscribed) return;

      if (bought) {
        purchase.value = { ...purchase.value, pendingDownload: false };
      }
      // Stripe drops the buyer back at the top of a long page. Bring them down
      // to the download section, where the PDF they paid for is being built.
      this.$nextTick(() => scrollToSettled("#payButton", { offset: 100 }));
      this.$nextTick(async () => {
        this.purchaseDelivery = {
          stage: "building",
          status: this.$t("pdfStatusPreparing"),
          progress: 0,
        };
        const delivered = await this.downloadFull();
        // the page went away meanwhile: nothing was delivered, nor did it fail
        if (this.isUnmounted) {
          this.purchaseDelivery = null;
          return;
        }
        this.purchaseDelivery = {
          stage: delivered ? "ready" : "failed",
          // iPhone and iPad: made, but saved only by a tap of their own
          tapToSave: delivered && this.saveReady === "full",
        };
      });
    },
    /**
     * Back subscribed, they get this chat's PDF made for them, whichever way
     * they went from here: the dialog, its link to /subscribe or the pricing
     * card (whose button records its own click).
     */
    subscribeForPdf(source) {
      if (source) analyticsEcommerce.pricingCtaClick(source);
      rememberSubscribeForPdf(this.currentChatFingerprint, this.$route.path);
    },
    /**
     * The dialog's subscription goes to Stripe at once. Stripe returns to
     * /subscribe, which confirms it and sends them back here for the PDF.
     */
    async paySubscriptionStripe() {
      if (this.isSubscriptionLoading) return;
      this.subscribeForPdf("pdf_popup");
      analyticsEcommerce.beginCheckout({
        checkoutType: "subscription",
        source: "pdf_download_popup",
        sourcePage: this.$route.path,
      });
      this.isSubscriptionLoading = true;
      try {
        const returnPath = `${window.location.origin}${this.localePath(
          "/subscribe",
        )}`;
        const from = encodeURIComponent(this.$route.path);
        const url = await fetchSubscriptionCheckoutUrl({
          successUrl: `${returnPath}?session_id={CHECKOUT_SESSION_ID}&from=${from}`,
          cancelUrl: window.location.href,
        });
        if (!url) throw new Error("No checkout URL returned");
        window.location.assign(url);
      } catch (err) {
        console.error("Error creating subscription Stripe checkout:", err);
        alert(this.$t("subscribePage.errorCheckout"));
        this.isSubscriptionLoading = false;
      }
    },
    /**
     * Someone reached for the paid PDF. The dialog leads with the
     * subscription, so both products are on view.
     */
    trackFullPdfInterest(source) {
      analyticsEcommerce.viewItem(source, ITEM_FULL_PDF);
      analyticsEcommerce.viewItem(source, ITEM_PRO_SUBSCRIPTION);
    },
    handleFreePdfClick() {
      // a second tap on iPhone hands over the PDF, it starts no new one
      const handOver = this.saveReady === "sample";
      this.downloadSample();
      if (!handOver) analyticsChat.download("pdf_sample");
    },
    /** Resolves to whether the PDF was made and handed to the browser. */
    downloadFull() {
      if (this.saveReady !== "full") analyticsChat.download(this.fullFileType);
      this.showDownloadPopup = false;
      return this.download(false);
    },
    async payOneTimeStripe() {
      if (this.isOneTimeLoading) return;
      analyticsEcommerce.beginCheckout({
        checkoutType: "one_time",
        source: "pdf_download_popup",
        sourcePage: this.$route.path,
      });
      this.isOneTimeLoading = true;
      try {
        rememberOneTimeCheckoutChat(this.currentChatFingerprint);
        const url = await fetchOneTimeCheckoutUrl({
          // back to this page, where OneTimePurchaseReturn confirms it
          successUrl: `${window.location.origin}${this.$route.path}?session_id={CHECKOUT_SESSION_ID}&payment_success=true`,
          cancelUrl: window.location.href,
        });
        if (!url) throw new Error("No checkout URL returned");
        window.location.assign(url);
      } catch (err) {
        console.error("Error creating one-time Stripe checkout:", err);
        alert("Failed to start checkout. Please try again.");
        this.isOneTimeLoading = false;
      }
    },
    /**
     * Makes the PDF, saying which step it is on: the charts first (the
     * analysis pages), then the pages with a percentage. Shared by every
     * button here, so downloading and printing behave the same on the
     * analyzer and in the tool. Resolves to null when it failed or the page
     * went away meanwhile.
     */
    async buildPdf(isSample, job) {
      if (!import.meta.client || this.isLoading) return null;
      this.isLoading = true;
      this.job = job;
      this.progress = 0;
      this.phase = "preparing";
      const onProgress = (percent) => {
        this.phase = "pages";
        this.progress = percent;
      };

      try {
        // toRaw: the exporter walks every message, and reading them through
        // the reactive proxy would make this component depend on all of them.
        const chat = toRaw(this.chat);
        const attachments = toRaw(this.attachments);

        const view = this.court ? null : this.chatView || this.defaultView();
        // The analysis page's charts, as pictures, for the analysis pages.
        let analytics = [];
        if (view && view.options.analysis !== false) {
          this.phase = "charts";
          analytics = await (view.captureAnalytics
            ? view.captureAnalytics(view.options)
            : this.captureAnalytics(view.options));
          this.phase = "preparing";
        }
        if (this.isUnmounted) return null;
        const blob = view
          ? await renderChatViewPdf({
              chat,
              attachments,
              options: { ...view.options },
              title: view.title,
              labels: view.labels,
              locale: view.locale,
              assets: view.currentAssets
                ? await view.currentAssets()
                : view.assets || {},
              isSample,
              onProgress,
              analytics,
            })
          : await renderCourtPdf({
              chat,
              attachments,
              isSample,
              source: toRaw(this.source),
              onProgress,
              paper: this.courtPaper,
            });
        return this.isUnmounted ? null : blob;
      } catch (error) {
        this.pdfErrorHandler(error);
        return null;
      } finally {
        this.isLoading = false;
        this.job = null;
        this.phase = null;
        this.progress = 0;
      }
    },
    /**
     * Makes the PDF and saves it. `button` is the one tapped, "full" or
     * "sample" (which gives the whole chat too with ?free).
     *
     * On iPhone and iPad a downloaded PDF is not saved: Safari shows it in
     * its viewer, in place of the page. The share sheet has "Save to Files",
     * but opens only from a fresh tap, and the one that started the PDF is
     * used up by the time it is made. So there the first tap makes it and
     * the next one hands it over, as printing does (utils/pdf/printPdf.ts).
     */
    async download(isSample = false, button = isSample ? "sample" : "full") {
      if (this.saveReady === button && this.saveBlob) {
        // Straight from the tap: anything awaited first loses it.
        await openPreparedPdf(this.saveBlob, this.saveUrl, this.fileName);
        return true;
      }
      if (this.isLoading) return false;
      this.pdfFileType = isSample ? "pdf_sample" : this.fullFileType;
      const blob = await this.buildPdf(isSample, button);
      if (!blob) return false;
      if (isIOS()) {
        this.releaseSave();
        this.saveBlob = blob;
        this.saveUrl = URL.createObjectURL(blob);
        this.saveReady = button;
      } else {
        FileSaver.saveAs(blob, this.fileName);
      }
      // file_download fires when the build starts; this proves it finished
      analyticsChat.pdfGenerated(
        this.pdfFileType,
        this.chatView
          ? {
              style: this.chatView.options.style,
              font: this.chatView.options.font,
              paper: this.chatView.options.paper,
              // what was printed: Pro parts only with full access
              pro: isPremiumDesign(this.chatView.options),
            }
          : undefined,
      );
      return true;
    },
    /**
     * Prints the PDF the download would give: the whole chat with full
     * access, else the free preview. On iPhone, iPad and Safari the first
     * tap makes it and a second one opens it (utils/pdf/printPdf.ts).
     */
    async printPdf() {
      if (this.printReady && this.printBlob) {
        analyticsTools.pdfPrint(this.hasFullAccess);
        await openPreparedPdf(this.printBlob, this.printUrl, this.fileName);
        return;
      }
      if (this.isLoading) return;
      const blob = await this.buildPdf(!this.hasFullAccess, "print");
      if (!blob) return;
      this.releasePrint();
      this.printUrl = URL.createObjectURL(blob);
      if (opensPdfInTab()) {
        this.printBlob = blob;
        this.printReady = true;
      } else {
        analyticsTools.pdfPrint(this.hasFullAccess);
        printInFrame(this.printUrl);
      }
    },
    /** A PDF made for printing earlier, no longer what would be printed. */
    releasePrint() {
      removePrintFrame();
      if (this.printUrl) URL.revokeObjectURL(this.printUrl);
      this.printUrl = null;
      this.printBlob = null;
      this.printReady = false;
    },
    /** A PDF made for saving earlier, no longer what would be saved. */
    releaseSave() {
      if (this.saveUrl) URL.revokeObjectURL(this.saveUrl);
      this.saveUrl = null;
      this.saveBlob = null;
      this.saveReady = null;
    },
    /**
     * The analyzer's PDF: the WhatsApp to PDF tool's document in its default
     * look, with the person chosen on the analyzer on the right.
     */
    defaultView() {
      const chat = toRaw(this.chat);
      const locale = this.$i18n.locale;
      const options = {
        ...normalizeChatViewOptions(null, this.ego),
        paper: defaultPaper(),
      };
      const participants = Object.keys(chat.personColorMap || {});
      const facts = {
        participants,
        title: chatTitleFor(participants, this.ego),
        messages: filterChatMessages(chat.chatObject, options, participants),
      };
      const context = {
        t: (key, params) => this.$t(key, params),
        locale,
        link: (path, campaign) => {
          const clean = `${this.baseUrl}${this.localePath(path)}`;
          return {
            url: `${clean}?utm_source=chat_pdf&utm_medium=pdf&utm_campaign=${campaign}`,
            text: clean.replace(/^https?:\/\//, ""),
          };
        },
        price: this.oneTimePrice,
      };
      return {
        options,
        title: facts.title,
        locale,
        labels: (printed, total) =>
          chatPdfLabels(context, facts, options, printed, total),
      };
    },
    /**
     * The analyzer draws its PDF's charts once the download section comes
     * near the screen, so a click only has to take their picture.
     */
    warmAnalyticsWhenNear() {
      if (this.court || this.chatView) return;
      if (typeof IntersectionObserver === "undefined") return;
      this.warmObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.warmObserver.disconnect();
          this.$refs.analyticsCapture?.warm(toRaw(this.chat));
        },
        { rootMargin: "600px 0px" },
      );
      this.warmObserver.observe(this.$el);
    },
    /** The analyzer's charts for its own PDF; see AnalyticsCapture.vue. */
    async captureAnalytics(options) {
      return (
        (await this.$refs.analyticsCapture?.capture({
          chat: toRaw(this.chat),
          background: resolveStyle(options).page,
        })) ?? []
      );
    },
    /** The tool picks the chat up from memory: no second upload. */
    handOverToTool() {
      this.sharedChat = {
        messages: toRaw(this.chat).chatObject,
        attachments: toRaw(this.attachments),
      };
      analyticsTools.ctaClick("pdf_download", "pdf_tool");
    },
    downloadSample() {
      const query = (this.$route && this.$route.query) || {};
      this.download(!("free" in query), "sample");
    },
    pdfErrorHandler(error) {
      console.error("PDF generation failed", error);
      this.$sentry?.captureException(error);
    },
  },
};
</script>

<style lang="scss" scoped>
.pricing-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
}

/* The one we want sold: the subscription, cheaper in its first month. */
.pricing-card--featured {
  position: relative;
  border-color: $wa-accent;
  box-shadow: 0 10px 30px rgba(33, 166, 141, 0.12);
}

.pricing-card__ribbon,
.plan-option__badge {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  background: $wa-accent;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}

/* The choices in the unlock dialog. */
.plan-option {
  position: relative;
  padding: 1.1rem 1.25rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
}

.plan-option--featured {
  padding-top: 1.4rem;
  border: 2px solid $wa-accent;
  background: rgba(33, 166, 141, 0.04);
}

.plan-option__badge {
  left: 1.25rem;
  transform: translateY(-50%);
}

.pricing-card__title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: $wa-ink;
  /* "Subscription" is one word and wider than the card on its own. */
  overflow-wrap: anywhere;
}

.pricing-card__text {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  line-height: 1.5;
  color: $wa-ink-muted;
}

.pricing-card__price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 0.9rem 0 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: $wa-ink;
}

.pricing-card__badge {
  padding: 0.1rem 0.35rem;
  border-radius: 5px;
  background: $c-red-dark;
  color: #ffffff;
  font-size: 0.7rem;
}

.pricing-card__was {
  font-size: 0.85rem;
  font-weight: 500;
  color: $wa-ink-faint;
}

.pricing-card__was--block {
  display: block;
  margin: 0.25rem 0 0;
}
</style>
