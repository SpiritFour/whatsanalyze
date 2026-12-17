<template>
  <div>
    <div v-if="paymentError || showReuploadHint" class="purchase-notice">
      <p
        v-if="paymentError"
        role="alert"
        class="flex items-start gap-3 rounded bg-[#ffc107] px-4 py-2 text-black/[0.87]"
      >
        <AppIcon name="mdi-alert-circle-outline" />
        We could not confirm your payment. If you were charged, please contact
        us and we will sort it out.
      </p>
      <p
        v-else
        role="status"
        class="flex items-start gap-3 rounded bg-[#00e676] px-4 py-2 text-black/[0.87]"
      >
        <AppIcon name="mdi-check-circle-outline" />
        Your full chat PDF is paid for. Upload the chat again to download it —
        it never left your device, so we cannot restore it for you.
      </p>
      <RefundLink v-if="showReuploadHint" :token="refundToken" />
    </div>

    <!-- Fixed to the screen, not the page: the buyer lands wherever Stripe
         drops them and the PDF is built further down. -->
    <ClientOnly>
      <Teleport to="body">
        <Transition name="purchase-status">
          <div
            v-if="delivery"
            class="wa-scope purchase-status"
            role="status"
            aria-live="polite"
            data-purchase-status
            :data-stage="delivery.stage"
          >
            <div class="purchase-status__row">
              <span
                v-if="isWorking"
                class="purchase-status__spinner"
                aria-hidden="true"
              ></span>
              <span
                v-else
                class="purchase-status__icon"
                :class="
                  delivery.stage === 'failed' && 'purchase-status__icon--failed'
                "
                aria-hidden="true"
                >{{ delivery.stage === "ready" ? "✓" : "!" }}</span
              >
              <div class="purchase-status__text">
                <p class="purchase-status__title">{{ title }}</p>
                <p v-if="detail" class="purchase-status__detail">
                  {{ detail }}
                </p>
                <RefundLink v-if="!isWorking" :token="refundToken" />
              </div>
              <button
                v-if="!isWorking"
                type="button"
                class="purchase-status__close"
                :aria-label="$t('closeButton')"
                @click="delivery = null"
              >
                ✕
              </button>
            </div>
            <div
              v-if="delivery.stage === 'building'"
              class="purchase-status__bar"
              role="progressbar"
              :aria-valuenow="Math.round(delivery.progress || 0)"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div
                class="purchase-status__fill"
                :class="
                  !delivery.progress && 'purchase-status__fill--indeterminate'
                "
                :style="
                  delivery.progress ? { width: delivery.progress + '%' } : {}
                "
              ></div>
            </div>
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </div>
</template>

<script>
import { toRaw } from "vue";
import { refreshPdfAccess } from "~/composables/useOneTimePurchase";
import { analyticsEcommerce } from "~/composables/useAnalytics";
import { chatFingerprint } from "~/utils/chatFingerprint";
import { scrollToSettled } from "~/utils/scroll";

/**
 * Stripe sends a one-time buyer back to the page they paid on. This confirms
 * the session really was paid and unlocks the full PDF; PdfDownloadPopup then
 * downloads it on its own once the chat it was bought for is on screen. From
 * the moment they are back until the file is on their device, a card on
 * screen says what is happening (usePurchaseDelivery).
 */
export default {
  name: "OneTimePurchaseReturn",
  props: {
    // the chat on screen, if any
    chat: { type: Object, default: null },
    // analytics label of the page the purchase was made on
    checkoutSource: { type: String, required: true },
    // the page is still putting the tab's chat back on screen
    chatPending: { type: Boolean, default: false },
  },
  setup() {
    return {
      oneTimePurchase: useOneTimePurchase(),
      delivery: usePurchaseDelivery(),
      refundToken: useState("pdf_refund_link", () => ""),
    };
  },
  data() {
    return { paymentError: false };
  },
  computed: {
    showReuploadHint() {
      // Paid for the full PDF, but the chat it was bought for is not the one
      // on screen: it is gone (tab closed, too large to keep in
      // sessionStorage) or a different chat was uploaded since.
      return (
        !this.chatPending &&
        Boolean(this.oneTimePurchase) &&
        !unlocksChat(this.oneTimePurchase, chatFingerprint(toRaw(this.chat)))
      );
    },
    isWorking() {
      return ["confirming", "building"].includes(this.delivery?.stage);
    },
    title() {
      return this.$t(
        {
          confirming: "purchaseConfirming",
          building: "purchaseBuilding",
          media: "purchaseNeedsMedia",
          ready: "purchaseReady",
          failed: "purchaseFailed",
        }[this.delivery.stage],
      );
    },
    detail() {
      if (this.delivery.stage === "building") return this.delivery.status;
      if (this.delivery.stage === "media") {
        return this.$t("purchaseNeedsMediaHint");
      }
      if (this.delivery.stage === "ready") {
        // iPhone and iPad: nothing is saved until they tap "Save PDF"
        return this.$t(
          this.delivery.tapToSave
            ? "purchaseReadyTapHint"
            : "purchaseReadyHint",
        );
      }
      if (this.delivery.stage === "failed") {
        return this.$t("purchaseFailedHint");
      }
      return null;
    },
  },
  watch: {
    // Nothing to build here until the paid chat is uploaded again, which the
    // hint above asks for: the card would only spin.
    showReuploadHint(show) {
      if (show && this.delivery?.stage === "confirming") this.delivery = null;
    },
    // The tab's chat is back on screen while the payment is still being
    // confirmed: go to where its PDF will be made.
    chatPending(pending) {
      if (pending || !this.chat || this.delivery?.stage !== "confirming") {
        return;
      }
      this.$nextTick(() => scrollToSettled("#payButton", { offset: 100 }));
    },
    "delivery.stage"(stage) {
      clearTimeout(this.dismissTimer);
      if (stage === "ready") {
        this.dismissTimer = setTimeout(() => (this.delivery = null), 12000);
      }
    },
  },
  mounted() {
    this.oneTimePurchase = restoreOneTimePurchase();
    if (!this.$route.query.session_id) this.recheck();
    window.addEventListener("focus", this.recheck);
    this.confirmOneTimePayment();
  },
  beforeUnmount() {
    window.removeEventListener("focus", this.recheck);
    clearTimeout(this.dismissTimer);
  },
  methods: {
    async recheck() {
      if (!(await refreshPdfAccess())) this.refundToken = "";
    },
    async confirmOneTimePayment() {
      const { payment_success: paymentSuccess, session_id: sessionId } =
        this.$route.query;

      if (paymentSuccess !== "true" || !sessionId) return;

      // Never leave the ids in the URL: a reload or a shared link would
      // re-run this, and the session id is the proof of payment.
      const query = { ...this.$route.query };
      delete query.payment_success;
      delete query.session_id;
      this.$router.replace({ query });

      this.delivery = { stage: "confirming" };
      // Stripe drops the buyer at the top of the page: take them to the
      // download section while the payment is being confirmed.
      if (this.chat) {
        this.$nextTick(() => scrollToSettled("#payButton", { offset: 100 }));
      }

      try {
        const res = await this.$firebase.callFunction("getCheckoutSession", {
          sessionId,
        });
        const session = res.data;

        if (session?.mode !== "payment" || session?.payment_status !== "paid") {
          console.warn(
            "Checkout session is not paid:",
            session?.payment_status,
          );
          this.delivery = null;
          return;
        }

        analyticsEcommerce.checkoutCompleted("one_time", this.checkoutSource);
        // The `purchase` event itself comes from the Stripe webhook, which sees
        // the sales this page never does: ad blockers, and buyers who close the
        // tab before it loads.
        this.refundToken = session.refundToken || "";
        this.oneTimePurchase = persistOneTimePurchase(
          sessionId,
          Boolean(this.refundToken || session.checkRefund),
        );
        if (this.showReuploadHint) this.delivery = null;
      } catch (err) {
        console.error("Could not confirm the one-time payment:", err);
        this.paymentError = true;
        this.delivery = null;
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.purchase-notice {
  padding: 1rem 1.5rem 0;
  max-width: $wa-shell-width;
  margin: 0 auto;
}

.purchase-status {
  position: fixed;
  left: 50%;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  z-index: 3000;
  width: min(420px, calc(100vw - 2rem));
  transform: translateX(-50%);
  padding: 1rem 1.1rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
  box-shadow: 0 12px 36px rgba(29, 29, 31, 0.18);
  text-align: left;
}

.purchase-status__row {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
}

.purchase-status__spinner,
.purchase-status__icon {
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  margin-top: 0.1rem;
  border-radius: 999px;
}

.purchase-status__spinner {
  border: 3px solid rgba(29, 29, 31, 0.12);
  border-top-color: $wa-accent;
  animation: purchase-spin 0.8s linear infinite;
}

.purchase-status__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  background: $wa-accent;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}

.purchase-status__icon--failed {
  background: #d97706;
}

.purchase-status__text {
  flex: 1;
  min-width: 0;
}

.purchase-status__title {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: $wa-ink;
}

.purchase-status__detail {
  margin: 0.2rem 0 0;
  font-size: 0.85rem;
  line-height: 1.4;
  color: $wa-ink-muted;
}

.purchase-status__close {
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
  color: $wa-ink-faint;

  &:hover {
    background: rgba(29, 29, 31, 0.06);
    color: $wa-ink;
  }
}

.purchase-status__bar {
  height: 6px;
  margin-top: 0.8rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(29, 29, 31, 0.08);
}

.purchase-status__fill {
  height: 100%;
  border-radius: 999px;
  background: $wa-accent;
  transition: width 0.3s ease;
}

.purchase-status__fill--indeterminate {
  width: 35%;
  animation: purchase-slide 1.2s ease-in-out infinite;
}

.purchase-status-enter-active,
.purchase-status-leave-active {
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.purchase-status-enter-from,
.purchase-status-leave-to {
  opacity: 0;
  transform: translate(-50%, 1rem);
}

@keyframes purchase-spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes purchase-slide {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(300%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .purchase-status__spinner,
  .purchase-status__fill--indeterminate {
    animation-duration: 3s;
  }
}
</style>
