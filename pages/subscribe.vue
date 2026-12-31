<template>
  <div class="sub-page">
    <div class="sub-page__container">
      <!-- Top header branding -->
      <div class="sub-page__header text-center">
        <span class="sub-badge">WhatsAnalyze Pro</span>
        <h1 class="sub-title">{{ $t("subscribePage.title") }}</h1>
        <p class="sub-subtitle">{{ $t("subscribePage.subtitle") }}</p>
      </div>

      <!-- State: Active Verified Subscription -->
      <div
        v-if="subscriptionStore.isSubscriptionValid"
        class="apple-card active-card"
      >
        <div class="active-card__hero">
          <div class="active-badge-icon">
            <svg
              class="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.5"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <div>
            <h2 class="card-heading">
              {{ $t("subscribePage.activeTitle") }}
            </h2>
            <p class="card-subtext">
              {{ $t("subscribePage.activeSubtext") }}
            </p>
          </div>
        </div>

        <div class="meta-grid">
          <div class="meta-item">
            <span class="meta-label">{{
              $t("subscribePage.subscriptionIdLabel")
            }}</span>
            <span class="meta-value mono">{{
              subscriptionStore.getSubscriptionId
            }}</span>
          </div>
          <div v-if="subscriptionStore.getEmail" class="meta-item">
            <span class="meta-label">{{ $t("subscribePage.emailLabel") }}</span>
            <span class="meta-value">{{ subscriptionStore.getEmail }}</span>
          </div>
          <div v-if="subscriptionStore.getExpiresAt" class="meta-item">
            <span class="meta-label">{{
              $t("subscribePage.validUntilLabel")
            }}</span>
            <span class="meta-value">{{
              formatDate(subscriptionStore.getExpiresAt)
            }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">{{ $t("subscribePage.planLabel") }}</span>
            <span class="meta-value">{{
              subscriptionStore.isUltra ? "Ultra" : "Pro"
            }}</span>
          </div>
        </div>

        <!-- A Stripe Pro subscriber can move up to Ultra at a lower first month. -->
        <div v-if="canUpgrade" class="ultra-box" data-testid="ultra-upgrade">
          <strong>{{
            $t("subscribePage.upgradeTitle", { price: ultraUpgradePrice })
          }}</strong>
          <p>{{ $t("subscribePage.ultraText", ultraParams) }}</p>
          <p>{{ $t("subscribePage.upgradeText", ultraParams) }}</p>
          <button
            class="primary-btn"
            :disabled="isCheckoutLoading"
            @click="startUltraCheckout(true)"
          >
            {{
              isCheckoutLoading
                ? $t("subscribePage.redirecting")
                : $t("subscribePage.ultraCta")
            }}
          </button>
          <PurchaseLinks class="mt-3" />
        </div>

        <p v-if="portalError" class="error-banner">{{ portalError }}</p>

        <p v-if="redirecting" class="success-banner" data-sub-returning>
          {{
            $t(
              returningToPdf
                ? "subscribePage.returningToPdf"
                : "subscribePage.returning",
            )
          }}
        </p>

        <div class="actions-row">
          <NuxtLink v-if="origin" :to="origin" class="primary-btn">
            {{ $t("subscribePage.continueBack") }}
          </NuxtLink>
          <NuxtLink
            :to="localePath({ path: '/', hash: '#payButton' })"
            :class="origin ? 'secondary-btn' : 'primary-btn'"
          >
            {{ $t("subscribePage.openAnalyzer") }}
          </NuxtLink>
          <NuxtLink :to="localePath('/wrapped')" class="secondary-btn">
            {{ $t("subscribePage.openWrapped") }}
          </NuxtLink>
          <button
            class="secondary-btn"
            :disabled="isPortalLoading"
            @click="openCustomerPortal"
          >
            {{
              isPortalLoading
                ? $t("subscribePage.openingPortal")
                : $t("subscribePage.managePortal")
            }}
          </button>
          <button class="text-btn text-danger" @click="logout">
            {{ $t("subscribePage.logout") }}
          </button>
        </div>
        <NuxtLink
          :to="localePath('/withdrawal')"
          class="forgot-id-link mt-4 inline-block"
          data-sub-withdraw
        >
          {{ $t("withdrawal.button") }}
        </NuxtLink>
      </div>

      <!--
        Back from Stripe, waiting for the subscription to exist. Only this:
        with the pricing still on screen it looked as if the payment had not
        gone through, and the "activating" note sat below the fold.
      -->
      <div v-else-if="returningFromCheckout" class="apple-card activating-card">
        <span
          role="progressbar"
          :aria-label="$t('subscribePage.activating')"
          class="inline-block h-9 w-9 animate-spin rounded-full border-4 border-solid border-[rgba(33,166,141,0.2)] border-t-[#21a68d]"
        ></span>
        <p class="card-subtext">{{ $t("subscribePage.activating") }}</p>
      </div>

      <!-- State: No Active Subscription -->
      <div v-else class="space-y-8">
        <!--
          Why the link they clicked did not let them in. It belongs above the
          sales pitch: at the bottom of the page, next to the restore form,
          it sat below the fold and the page looked like ordinary pricing.
        -->
        <div v-if="linkError" class="error-banner link-error">
          <strong>{{ linkError }}</strong>
          <span>{{ $t("subscribePage.linkErrorHint") }}</span>
        </div>

        <!-- What they asked before uploading (utils/questionFirst.js) -->
        <section
          v-if="myQuestions.length"
          class="apple-card my-questions"
          data-testid="my-questions"
        >
          <h2 class="card-heading">Your questions</h2>
          <ul>
            <li v-for="question in myQuestions" :key="question.id">
              <span>{{ question.shown }}</span>
              <span
                class="my-questions__state"
                :class="{ 'is-answered': question.answered }"
                >{{ question.answered ? "✓ Answered" : "Open" }}</span
              >
            </li>
          </ul>
          <p class="card-subtext">
            <template
              v-if="
                !subscriptionStore.isSubscriptionValid &&
                myQuestions.some((q) => !q.answered)
              "
              >{{ freeNote }}
            </template>
            Pro answers all of them right away.
          </p>
        </section>

        <!--
          Here from the free preview of a reading: it stays on that page, and
          coming back subscribed makes the full one straight away
          (ai-chat-analyzer.vue's watch on `locked`).
        -->
        <div v-if="fromAi" class="from-ai" data-testid="from-ai">
          <strong>{{ $t("subscribePage.fromAiTitle") }}</strong>
          <span>{{ $t("subscribePage.fromAiText") }}</span>
        </div>
        <!-- Here from a PDF paywall: the PDF is made once they are back. -->
        <div v-else-if="fromPdf" class="from-ai" data-testid="from-pdf">
          <strong>{{ $t("subscribePage.fromPdfTitle") }}</strong>
          <span>{{ $t("subscribePage.fromPdfText") }}</span>
        </div>

        <!-- Monthly first: its cheap first month is the main offer. -->
        <fieldset v-if="yearlyOffered" class="billing-switch">
          <legend class="sr-only">{{ $t("subscribePage.billing") }}</legend>
          <label :class="{ 'is-selected': !yearly }">
            <input
              v-model="yearly"
              type="radio"
              :value="false"
              class="sr-only"
            />
            {{ $t("subscribePage.monthly") }}
          </label>
          <label :class="{ 'is-selected': yearly }">
            <input
              v-model="yearly"
              type="radio"
              :value="true"
              class="sr-only"
            />
            {{ $t("subscribePage.yearly") }}
            <span class="billing-switch__save">{{
              $t("subscribePage.yearlySave", { percent: proOffer.saving })
            }}</span>
          </label>
        </fieldset>

        <!-- Pricing / Plan Tier Card -->
        <div class="apple-card highlight-card">
          <div class="plan-header">
            <div>
              <span class="plan-tier">{{ $t("subscribePage.planTier") }}</span>
              <h2 class="plan-name">WhatsAnalyze All-Access</h2>
            </div>
            <div class="plan-price">
              <span class="amount">{{ proOffer.amount }}</span>
              <span class="interval">{{ proOffer.interval }}</span>
              <div class="follow-on">{{ proOffer.followOn }}</div>
            </div>
          </div>

          <div class="feature-list">
            <div v-for="key in features" :key="key" class="feature-item">
              <div class="check-icon">✓</div>
              <div>
                <strong>{{
                  $t(`subscribePage.${key}Title`, featureParams)
                }}</strong>
                <p>{{ $t(`subscribePage.${key}Text`, featureParams) }}</p>
              </div>
            </div>
          </div>

          <div class="checkout-action text-center mt-6">
            <button
              class="primary-btn checkout-btn"
              :disabled="isCheckoutLoading"
              @click="startSubscriptionCheckout"
            >
              {{
                isCheckoutLoading
                  ? $t("subscribePage.redirecting")
                  : $t("chooseSubscription")
              }}
            </button>
            <p class="secure-tag mt-2">{{ $t("subscribePage.secureTag") }}</p>
            <PurchaseLinks class="mt-3 justify-center" />
          </div>
        </div>

        <!-- Ultra, below Pro so Pro's first month stays the first offer. -->
        <div v-if="ultraOffered" class="apple-card" data-testid="ultra-card">
          <div class="plan-header">
            <div>
              <span class="plan-tier">Ultra</span>
              <h2 class="plan-name">{{ $t("subscribePage.ultraTitle") }}</h2>
            </div>
            <div class="plan-price">
              <span class="amount">{{ ultraOffer.amount }}</span>
              <span class="interval">{{ ultraOffer.interval }}</span>
              <div class="follow-on">{{ ultraOffer.followOn }}</div>
            </div>
          </div>
          <p class="card-subtext">
            {{ $t("subscribePage.ultraText", ultraParams) }}
          </p>
          <div class="checkout-action text-center mt-6">
            <button
              class="secondary-btn checkout-btn"
              :disabled="isCheckoutLoading"
              @click="startUltraCheckout(false)"
            >
              {{
                isCheckoutLoading
                  ? $t("subscribePage.redirecting")
                  : $t("subscribePage.ultraCta")
              }}
            </button>
            <PurchaseLinks class="mt-3 justify-center" />
          </div>
        </div>

        <!--
          What the free preview keeps back next to what Pro opens: the
          visitor has usually just seen the blurred cards. The preview's
          numbers come from the server's own (functions/src/ai/preview.ts).
        -->
        <div class="apple-card compare-card">
          <h3 class="card-heading">{{ $t("subscribePage.compareTitle") }}</h3>
          <table class="compare">
            <thead>
              <tr>
                <td></td>
                <th scope="col">{{ $t("subscribePage.compareFree") }}</th>
                <th scope="col" class="compare__pro">
                  {{ $t("subscribePage.comparePro") }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.key">
                <th scope="row">
                  {{ $t(`subscribePage.compare_${row.key}`) }}
                </th>
                <td>{{ row.free }}</td>
                <td class="compare__pro">{{ row.pro }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Restore / Login Card -->
        <div class="apple-card">
          <h3 class="card-heading">{{ $t("subscribePage.restoreTitle") }}</h3>
          <p class="card-subtext mb-4">{{ $t("subscribePage.restoreText") }}</p>

          <form class="restore-form" @submit.prevent="verify()">
            <div class="input-group">
              <label for="sub-email">{{
                $t("subscribePage.emailFieldLabel")
              }}</label>
              <input
                id="sub-email"
                v-model="email"
                type="email"
                placeholder="your@email.com"
                required
                class="apple-input"
              />
            </div>

            <div class="input-group">
              <label for="sub-id">{{
                $t("subscribePage.subscriptionIdLabel")
              }}</label>
              <input
                id="sub-id"
                v-model="subscriptionId"
                type="text"
                placeholder="sub_... or I-..."
                required
                class="apple-input mono"
              />
            </div>

            <p v-if="error" class="error-banner">{{ error }}</p>
            <p v-if="successMessage" class="success-banner">
              {{ successMessage }}
            </p>

            <button
              type="submit"
              class="secondary-btn w-full"
              :disabled="loading || !email || !subscriptionId"
            >
              {{
                loading
                  ? $t("subscribePage.verifying")
                  : $t("subscribePage.verifyCta")
              }}
            </button>
            <button
              type="button"
              class="forgot-id-link"
              :disabled="loading"
              data-sub-forgot-id
              @click="mailSubscriptionId"
            >
              {{ $t("subscribePage.forgotIdLink") }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useSubscriptionStore } from "~/stores/subscription";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import {
  getSubscriptionParams,
  fetchSubscriptionCheckoutUrl,
  goToCheckout,
  onBackFromCheckout,
  warmCheckout,
} from "~/utils/subscription";
import {
  INTRO_PRICE,
  ONE_TIME_PRICE,
  SUBSCRIPTION_PRICE,
  ULTRA_INTRO_PRICE,
  ULTRA_PRICE,
  ULTRA_UPGRADE_PRICE,
  ULTRA_YEARLY_PRICE,
  YEARLY_PRICE,
  formatPrice,
  yearlySavingPercent,
} from "~/utils/pricing";
import { WRAPPED_PAYWALL_ENABLED } from "~/config/wrapped";
import { AI_CARD_COUNT } from "~/utils/wrapped/aiCards";
import {
  analyticsEcommerce,
  ITEM_PRO_SUBSCRIPTION,
  ITEM_PRO_YEARLY,
  ITEM_ULTRA_SUBSCRIPTION,
  ITEM_ULTRA_UPGRADE,
  ITEM_ULTRA_YEARLY,
} from "~/composables/useAnalytics";
const ORIGIN_KEY = "whatsanalyze_subscribe_from";

/**
 * AI readings and coach answers a subscriber gets per day, together:
 * AI_DAILY_LIMIT in functions/.env.* (the cost ceiling). Said on the page so
 * a coach that stops answering is no surprise.
 */
const AI_PER_DAY = 10;
/** The same for Ultra (AI_ULTRA_DAILY_LIMIT), and its reports a day on the
 * stronger model (AI_ULTRA_MODEL_PER_DAY). */
const ULTRA_AI_PER_DAY = 100;
const ULTRA_STRONG_PER_DAY = 3;

/** The AI analyzer, in any language: where the free preview is. */
const isAiPage = (path) => /\/tools\/ai-chat-analyzer\/?$/.test(path || "");

/** A path on this site, other than this page. */
const isOrigin = (path) =>
  typeof path === "string" &&
  path.startsWith("/") &&
  !path.startsWith("//") &&
  !/\/subscribe\/?([?#]|$)/.test(path);

/**
 * Where the visitor came from, kept for the tab: arriving inside the app it
 * is the router's previous page (or ?from=), and it has to survive the full
 * page load that is the round trip through Stripe Checkout.
 */
function rememberOrigin(candidate) {
  try {
    if (isOrigin(candidate)) sessionStorage.setItem(ORIGIN_KEY, candidate);
    const stored = sessionStorage.getItem(ORIGIN_KEY);
    return isOrigin(stored) ? stored : "";
  } catch {
    return isOrigin(candidate) ? candidate : "";
  }
}

/** The previous page, when it was ours and arrived here by a full load. */
function sameSiteReferrer() {
  try {
    const url = new URL(document.referrer);
    return url.origin === window.location.origin ? url.pathname : "";
  } catch {
    return "";
  }
}

function forgetOrigin() {
  try {
    sessionStorage.removeItem(ORIGIN_KEY);
  } catch {
    // Nothing stored, nothing to forget.
  }
}

export default {
  name: "Subscriptions",
  setup() {
    const { t } = useI18n();
    // Own title, so / alone ranks for "whatsapp chat analyzer" (#710).
    const title = () => `${t("subscribePage.title")} – WhatsAnalyze`;
    useSeoMeta({
      title,
      description: () => t("subscribePage.subtitle"),
      ogTitle: title,
      ogDescription: () => t("subscribePage.subtitle"),
    });
    // The page is reachable under every locale prefix, so every link out of it
    // — and the reload after logging out — has to keep the reader's language.
    const { all: myQuestions, freeNote } = useQuestionFirst();
    return { localePath: useLocalePath(), myQuestions, freeNote };
  },
  data() {
    return {
      email: "",
      subscriptionId: "",
      loading: false,
      isCheckoutLoading: false,
      /** Billed once a year instead of monthly. */
      yearly: false,
      error: "",
      /** Why a link from an email or a checkout return did not let them in. */
      linkError: "",
      successMessage: "",
      isPortalLoading: false,
      portalError: "",
      /** Back from Stripe and not verified yet: show only the progress. */
      returningFromCheckout: false,
      /** The page the visitor came to subscribe from, to send them back to. */
      origin: "",
      redirecting: false,
      /** …to the chat whose PDF they subscribed for, which gets made there. */
      returningToPdf: false,
      /** Sent here by a PDF paywall, whose PDF waits for them. */
      fromPdf: false,
    };
  },
  computed: {
    subscriptionStore() {
      return useSubscriptionStore();
    },
    /** Both plans or neither, so the switch means the same on each card. */
    yearlyOffered() {
      const { stripeYearlyPriceId, stripeUltraYearlyPriceId } =
        this.$config.public;
      return Boolean(
        stripeYearlyPriceId && (stripeUltraYearlyPriceId || !this.ultraOffered),
      );
    },
    proOffer() {
      return this.offer(INTRO_PRICE, SUBSCRIPTION_PRICE, YEARLY_PRICE);
    },
    ultraOffer() {
      return this.offer(ULTRA_INTRO_PRICE, ULTRA_PRICE, ULTRA_YEARLY_PRICE);
    },
    ultraOffered() {
      return Boolean(useRuntimeConfig().public.stripeUltraPriceId);
    },
    ultraPrice() {
      return formatPrice(ULTRA_PRICE, this.$i18n.locale);
    },
    ultraUpgradePrice() {
      return formatPrice(ULTRA_UPGRADE_PRICE, this.$i18n.locale);
    },
    ultraParams() {
      return {
        n: ULTRA_AI_PER_DAY,
        strong: ULTRA_STRONG_PER_DAY,
        price: this.ultraPrice,
        off: formatPrice(
          ULTRA_INTRO_PRICE - ULTRA_UPGRADE_PRICE,
          this.$i18n.locale,
        ),
      };
    },
    /** Only Stripe's Pro: the upgrade ends it, which PayPal's can't be here. */
    ultraItem() {
      return this.canUpgrade ? ITEM_ULTRA_UPGRADE : ITEM_ULTRA_SUBSCRIPTION;
    },
    canUpgrade() {
      // Not for a year paid ahead: the Ultra month would replace it, and the
      // rest of the year would be lost (one subscription per customer).
      const paidUntil = new Date(this.subscriptionStore.getExpiresAt || 0);
      if (paidUntil - Date.now() > 40 * 86400000) return false;
      return (
        this.ultraOffered &&
        !this.subscriptionStore.isUltra &&
        /^sub_/.test(this.subscriptionStore.getSubscriptionId || "")
      );
    },
    fromAi() {
      return isAiPage(this.origin);
    },
    /**
     * The AI first: it's what most visitors come here from. Wrapped only
     * while it's paid for; a free Wrapped sold as a Pro feature would be a
     * promise of nothing.
     */
    features() {
      return [
        "aiReading",
        "aiCoach",
        "pdf",
        ...(WRAPPED_PAYWALL_ENABLED ? ["wrapped"] : []),
        // What Pro adds to the free Wrapped, once it is on (nuxt.config.js).
        ...(this.$config.public.wrappedAi ? ["wrappedAi"] : []),
        "privacy",
      ];
    },
    featureParams() {
      return { n: AI_PER_DAY, cards: AI_CARD_COUNT };
    },
    compareRows() {
      const all = this.$t("subscribePage.compareAll");
      return [
        // What the free preview leaves readable (functions/src/ai/preview.ts)
        ...[
          ["people", "compareChartsFree"],
          ["dynamics", "compareChartsFree"],
          ["topics", "compareTitlesFree"],
        ].map(([key, free]) => ({
          key,
          free: this.$t(`subscribePage.${free}`),
          pro: all,
        })),
        { key: "highlights", free: "–", pro: all },
        {
          key: "coach",
          free: this.$t("subscribePage.compareCoachFree"),
          pro: this.$t("subscribePage.compareCoachPro", { n: AI_PER_DAY }),
        },
        {
          key: "pdf",
          free: this.$t("subscribePage.comparePdfFree", {
            price: formatPrice(ONE_TIME_PRICE, this.$i18n.locale),
          }),
          pro: this.$t("subscribePage.comparePdfPro"),
        },
      ];
    },
  },
  // The form is prerendered, so it can be typed into before Vue hydrates it,
  // and hydrating an input with `v-model` writes the component's state over
  // whatever is in the DOM. This runs before that patch — after it, the
  // typed text is already gone.
  beforeMount() {
    for (const [id, key] of [
      ["sub-email", "email"],
      ["sub-id", "subscriptionId"],
    ]) {
      const typed = document.getElementById(id)?.value;
      if (typed) this[key] = typed;
    }
  },
  async mounted() {
    this.stopBackListener = onBackFromCheckout(() => {
      this.isCheckoutLoading = false;
    });
    this.returningFromCheckout = Boolean(this.$route.query.session_id);
    this.origin = rememberOrigin(
      this.$route.query.from ||
        window.history.state?.back ||
        sameSiteReferrer(),
    );

    const queryEmail = this.$route.query.email || "";
    const queryId =
      this.$route.query.token ||
      this.$route.query.subscription_id ||
      this.$route.query.session_id ||
      "";

    let fromParams = Boolean(queryEmail || queryId);
    // Back from Stripe, or a subscriber's verify link: not someone being
    // shown the price, so no view_item, which would count them twice.
    const arrivedWithLink = fromParams;
    if (queryEmail) this.email = queryEmail;
    if (queryId) this.subscriptionId = queryId;

    if (!this.email && !this.subscriptionId) {
      const legacy = getSubscriptionParams();
      if (legacy.email) this.email = legacy.email;
      if (legacy.id) this.subscriptionId = legacy.id;
      fromParams = fromParams || Boolean(legacy.email || legacy.id);
    }

    // Automatically verify on arrival if parameters are present in URL.
    // Only those — an id the visitor is halfway through typing arrives the
    // same way since beforeMount picks it up, and must not fire a lookup.
    // Back from a checkout always verifies: a Pro subscriber who just
    // bought Ultra is still logged in with Pro.
    if (
      fromParams &&
      (!this.subscriptionStore.isSubscriptionValid ||
        this.$route.query.session_id) &&
      this.subscriptionId
    ) {
      await this.autoVerifyFromParams();
    }

    this.fromPdf = !this.returningFromCheckout && waitingSubscribeForPdf();

    if (this.$route.query.canceled) {
      analyticsEcommerce.checkoutCancelled("subscribe_page");
    } else if (!arrivedWithLink) {
      // Every plan the page offers, so a view of Ultra counts as one.
      analyticsEcommerce.viewItem(
        "subscribe_page",
        this.ultraOffered
          ? [ITEM_PRO_SUBSCRIPTION, this.ultraItem]
          : ITEM_PRO_SUBSCRIPTION,
        this.origin,
      );
    }
    if (!this.subscriptionStore.isSubscriptionValid) warmCheckout();
  },
  beforeUnmount() {
    this.stopBackListener?.();
  },
  methods: {
    /** How a plan's card quotes its price, for the billing chosen. */
    offer(intro, monthly, yearly) {
      const price = (amount) => formatPrice(amount, this.$i18n.locale);
      const saving = yearlySavingPercent(yearly, monthly, intro);
      return this.yearly
        ? {
            saving,
            amount: price(yearly),
            interval: this.$t("subscribePage.perYear"),
            followOn: this.$t("subscribePage.yearlyNote", {
              month: price(yearly / 12),
              percent: saving,
              price: price(monthly),
            }),
          }
        : {
            saving,
            amount: price(intro),
            interval: this.$t("subscribePage.firstMonth"),
            followOn: this.$t("subscribePage.followOn", {
              price: price(monthly),
            }),
          };
    },
    formatDate(dateString) {
      if (!dateString) return "";
      return new Date(dateString).toLocaleDateString(this.$i18n.locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    async startSubscriptionCheckout() {
      if (this.isCheckoutLoading) return;
      this.isCheckoutLoading = true;
      try {
        const returnPath = `${window.location.origin}${this.localePath(
          "/subscribe",
        )}`;
        // The origin rides along in Stripe's return URL too, so getting
        // back to it does not depend on this tab's storage surviving Checkout.
        const from = this.origin
          ? `&from=${encodeURIComponent(this.origin)}`
          : "";
        await goToCheckout({
          checkoutType: "subscription",
          source: "subscribe_page",
          sourcePage: this.origin,
          item: this.yearly ? ITEM_PRO_YEARLY : ITEM_PRO_SUBSCRIPTION,
          fetchUrl: (sourcePage) =>
            fetchSubscriptionCheckoutUrl({
              yearly: this.yearly,
              successUrl: `${returnPath}?session_id={CHECKOUT_SESSION_ID}${from}`,
              cancelUrl: `${returnPath}?canceled=true${from}`,
              sourcePage,
            }),
        });
      } catch (err) {
        console.error("Error starting checkout:", err);
        alert(this.$t("subscribePage.errorCheckout"));
        this.isCheckoutLoading = false;
      }
    },
    async startUltraCheckout(upgrade) {
      if (this.isCheckoutLoading) return;
      this.isCheckoutLoading = true;
      try {
        const returnPath = `${window.location.origin}${this.localePath(
          "/subscribe",
        )}`;
        // The Pro login gets the upgrade price; back from Stripe, the page
        // verifies the new Ultra subscription over it (mounted).
        const login = upgrade
          ? {
              email: this.subscriptionStore.getEmail,
              subscriptionId: this.subscriptionStore.getSubscriptionId,
            }
          : {};
        // The upgrade box only offers the monthly price.
        const yearly = this.yearly && !upgrade;
        const item = yearly ? ITEM_ULTRA_YEARLY : ITEM_ULTRA_SUBSCRIPTION;
        await goToCheckout({
          checkoutType: "subscription",
          source: upgrade ? "ultra_upgrade" : "subscribe_page_ultra",
          sourcePage: this.origin,
          item: upgrade ? ITEM_ULTRA_UPGRADE : item,
          fetchUrl: (sourcePage) =>
            fetchSubscriptionCheckoutUrl({
              plan: "ultra",
              yearly,
              ...login,
              successUrl: `${returnPath}?session_id={CHECKOUT_SESSION_ID}`,
              cancelUrl: `${returnPath}?canceled=true`,
              sourcePage,
            }),
        });
      } catch (err) {
        console.error("Error starting checkout:", err);
        alert(this.$t("subscribePage.errorCheckout"));
        this.isCheckoutLoading = false;
      }
    },
    /**
     * The session id is the proof of payment for a checkout that just
     * happened. Leaving it in the URL means a reload or a shared link replays
     * it, so it goes as soon as it has been read.
     */
    dropSessionIdFromUrl() {
      if (!this.$route.query.session_id) return;
      const query = { ...this.$route.query };
      delete query.session_id;
      this.$router.replace({ query });
    },
    async autoVerifyFromParams() {
      // If we only have session_id from checkout return, resolve details first
      const sessionId = this.$route.query.session_id;
      this.dropSessionIdFromUrl();
      if (sessionId && !this.email) {
        try {
          this.loading = true;
          const res = await this.$firebase.callFunction("getCheckoutSession", {
            sessionId,
          });
          const session = res.data;
          if (session?.subscription) {
            this.subscriptionId = session.subscription;
          }
          if (session?.customer_details?.email) {
            this.email = session.customer_details.email;
          }
          // No `purchase` event here: the Stripe webhook reports it off the
          // paid invoice, which is also the only place a renewal shows up.
        } catch (err) {
          console.warn("Could not retrieve checkout session details:", err);
        } finally {
          this.loading = false;
        }
      }

      if (this.email && this.subscriptionId) {
        // Coming back from checkout the subscription may not be stored yet, so
        // wait for Stripe's webhook instead of telling a paying customer that
        // their subscription does not exist.
        await this.verify({
          afterCheckout: Boolean(sessionId),
          fromLink: true,
        });
      }
    },
    async verify({ afterCheckout = false, fromLink = false } = {}) {
      if (!this.email || !this.subscriptionId) {
        this.error = this.$t("subscribePage.errorMissingFields");
        return;
      }

      this.error = "";
      this.linkError = "";
      this.successMessage = "";
      this.loading = true;

      try {
        const result = afterCheckout
          ? await this.subscriptionStore.verifyAfterCheckout(
              this.email,
              this.subscriptionId,
            )
          : await this.subscriptionStore.verify(
              this.email,
              this.subscriptionId,
            );
        if (result.isValid) {
          this.successMessage = this.$t("subscribePage.verifySuccess");
          // The funnel's last step in the browser, as on the Wrapped success
          // page and the PDF's way back. The sale itself is the webhook's.
          if (afterCheckout) {
            analyticsEcommerce.checkoutCompleted(
              "subscription",
              "subscribe_page",
            );
          }
          // Just paid: take them back to what they wanted to unlock, after a
          // moment on the confirmation so they see it worked.
          if (afterCheckout && this.origin) {
            this.returningToPdf = confirmSubscribeForPdf(this.origin);
            this.redirecting = true;
            const origin = this.origin;
            forgetOrigin();
            setTimeout(() => this.$router.push(origin), 1500);
          }
          analyticsEcommerce.subscriptionVerified(
            afterCheckout
              ? "auto_param"
              : fromLink
                ? "email_link"
                : "manual_code",
          );
        } else {
          this.reportFailure(
            result.message || this.$t("subscribePage.errorVerifyFailed"),
            fromLink,
          );
        }
      } catch (err) {
        this.reportFailure(
          err?.message || this.$t("subscribePage.errorUnexpected"),
          fromLink,
        );
      } finally {
        this.loading = false;
        this.returningFromCheckout = false;
      }
    },
    /**
     * A failure the customer asked for goes next to the form they submitted;
     * one from a link they clicked goes to the top of the page, where they are
     * looking, instead of below the pricing they never asked to see.
     */
    /** "Forgot your subscription ID?": mails it to the email field's address. */
    async mailSubscriptionId() {
      this.error = "";
      this.successMessage = "";
      if (!this.email) {
        this.error = this.$t("subscribePage.forgotIdNeedEmail");
        return;
      }
      this.loading = true;
      try {
        await useNuxtApp().$firebase.callFunction("resendSubscriptionId", {
          email: this.email,
        });
        // The same whether or not there is a subscription: no enumeration.
        this.successMessage = this.$t("subscribePage.forgotIdSent");
      } catch (err) {
        this.error = this.$t(
          err?.code === "functions/resource-exhausted"
            ? "subscribePage.forgotIdTooMany"
            : err?.code === "functions/invalid-argument"
              ? "subscribePage.forgotIdNeedEmail"
              : "subscribePage.errorUnexpected",
        );
      } finally {
        this.loading = false;
      }
    },
    reportFailure(message, fromLink) {
      if (fromLink) this.linkError = message;
      else this.error = message;
    },
    async openCustomerPortal() {
      const activeEmail = this.email || this.subscriptionStore.getEmail;
      const activeSubscriptionId =
        this.subscriptionId || this.subscriptionStore.getSubscriptionId;

      if (!activeEmail || !activeSubscriptionId) {
        this.portalError = this.$t("subscribePage.errorPortalMissing");
        return;
      }

      this.portalError = "";
      this.isPortalLoading = true;

      try {
        const res = await this.$firebase.callFunction("createCustomerPortal", {
          email: activeEmail,
          subscriptionId: activeSubscriptionId,
        });

        const data = res.data;
        if (!data?.url) {
          throw new Error("Stripe portal URL missing.");
        }

        analyticsEcommerce.customerPortalOpened(activeSubscriptionId);
        window.location.href = data.url;
      } catch (err) {
        this.portalError =
          err?.message || this.$t("subscribePage.errorPortalFailed");
      } finally {
        this.isPortalLoading = false;
      }
    },
    logout() {
      if (!confirm(this.$t("subscribePage.logoutConfirm"))) return;
      this.subscriptionStore.logout();
      this.email = "";
      this.subscriptionId = "";
      this.error = "";
      this.linkError = "";
      this.successMessage = "";
      window.location.replace(this.localePath("/subscribe"));
    },
  },
};
</script>

<style scoped>
.sub-page {
  min-height: 100vh;
  background-color: #f5f5f7;
  color: #1d1d1f;
  padding: 3rem 1.5rem 5rem;
  font-family:
    -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
    "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}

.sub-page__container {
  max-width: 680px;
  margin: 0 auto;
}

.sub-page__header {
  margin-bottom: 2.5rem;
}

.sub-badge {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(33, 166, 141, 0.12);
  color: #1b8a73;
  font-weight: 600;
  font-size: 0.82rem;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.8rem;
}

.sub-title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.025em;
  line-height: 1.15;
  color: #111827;
  margin-bottom: 0.75rem;
}

.sub-subtitle {
  font-size: 1.05rem;
  color: #6b7280;
  line-height: 1.5;
  max-width: 540px;
  margin: 0 auto;
}

.apple-card {
  background: #ffffff;
  border-radius: 24px;
  padding: 2rem;
  box-shadow:
    0 4px 24px rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 1.75rem;
}

.highlight-card {
  border: 2px solid #21a68d;
  position: relative;
}

.plan-header {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 2rem;
  justify-content: space-between;
  align-items: flex-end;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #f3f4f6;
  margin-bottom: 1.5rem;
}

.plan-tier {
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #21a68d;
  letter-spacing: 0.05em;
}

.plan-name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #111827;
}

.plan-price .amount {
  font-size: 2.25rem;
  font-weight: 800;
  color: #111827;
}

.plan-price .interval {
  font-size: 0.95rem;
  color: #6b7280;
  margin-left: 4px;
  white-space: nowrap;
}

.activating-banner {
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  border-radius: 12px;
  padding: 12px 16px;
  font-size: 0.95rem;
  text-align: center;
}

.billing-switch {
  display: flex;
  gap: 4px;
  padding: 4px;
  margin: 0 0 1.25rem;
  border: 0;
  border-radius: 14px;
  background: #e5e7eb;
}

.billing-switch label {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: center;
  padding: 0.6rem 0.75rem;
  border-radius: 11px;
  text-align: center;
  font-weight: 600;
  color: #4b5563;
  cursor: pointer;
}

.billing-switch label.is-selected {
  background: #ffffff;
  color: #111827;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.billing-switch label:focus-within {
  outline: 2px solid #21a68d;
}

.billing-switch__save {
  display: block;
  font-size: 0.82rem;
  color: #1b8a73;
}

.plan-price .follow-on {
  font-size: 0.85rem;
  color: #6b7280;
  margin-top: 2px;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.check-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: rgba(33, 166, 141, 0.15);
  color: #21a68d;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 0.85rem;
  flex-shrink: 0;
  margin-top: 2px;
}

.feature-item strong {
  display: block;
  font-size: 0.98rem;
  color: #1f2937;
  margin-bottom: 2px;
}

.feature-item p {
  font-size: 0.88rem;
  color: #6b7280;
  line-height: 1.4;
  margin: 0;
}

.primary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.85rem 1.75rem;
  border-radius: 14px;
  background: #21a68d;
  color: #ffffff !important;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(33, 166, 141, 0.35);
}

.primary-btn:hover {
  background: #1b8a73;
  transform: translateY(-1px);
}

.checkout-btn {
  width: 100%;
  padding: 1rem;
  font-size: 1.05rem;
}

.secondary-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.4rem;
  border-radius: 12px;
  background: #f3f4f6;
  color: #1f2937 !important;
  font-weight: 600;
  font-size: 0.95rem;
  border: 1px solid rgba(0, 0, 0, 0.08);
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease;
}

.secondary-btn:hover {
  background: #e5e7eb;
}

.text-btn {
  background: none;
  border: none;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  padding: 0.5rem 1rem;
}

.text-danger {
  color: #ef4444;
}

.text-danger:hover {
  text-decoration: underline;
}

.secure-tag {
  font-size: 0.8rem;
  color: #9ca3af;
}

.card-heading {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  margin-bottom: 0.25rem;
}

.card-subtext {
  font-size: 0.92rem;
  color: #6b7280;
  line-height: 1.45;
}

.active-card__hero {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.active-badge-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(33, 166, 141, 0.15);
  color: #21a68d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.meta-grid {
  display: grid;
  /* Wide enough for a Stripe subscription id to stay on one line; squeezing a
     third column in here is what made it wrap into its neighbour. */
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  background: #f9fafb;
  border-radius: 14px;
  padding: 1.25rem;
  margin-bottom: 1.5rem;
}

.meta-item {
  display: flex;
  flex-direction: column;
  /* Grid items default to min-width: auto, which lets a long id push past its
     column and paint over the neighbouring one. */
  min-width: 0;
}

.meta-label {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #9ca3af;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.meta-value {
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  overflow-wrap: anywhere;
}

.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}

.restore-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.input-group label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #374151;
}

.apple-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 1px solid #d1d5db;
  font-size: 0.95rem;
  background: #ffffff;
  color: #111827;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

.apple-input:focus {
  border-color: #21a68d;
  box-shadow: 0 0 0 3px rgba(33, 166, 141, 0.15);
}

.error-banner {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  color: #dc2626;
  font-size: 0.88rem;
  margin: 0;
}

.link-error {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.95rem;
  text-align: center;
}

.ultra-box {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 1rem 1.25rem;
  margin-block: 1.25rem;
  border-radius: 16px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  line-height: 1.45;
}

.from-ai {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 1.25rem;
  margin-bottom: 1.75rem;
  border-radius: 16px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #065f46;
  font-size: 0.95rem;
  line-height: 1.45;
}

.from-ai strong {
  font-size: 1rem;
}

.my-questions ul {
  margin: 1rem 0;
  padding: 0;
  list-style: none;
}

.my-questions li {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0;
  border-top: 1px solid #f3f4f6;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.my-questions__state {
  flex: none;
  font-size: 0.85rem;
  color: #6b7280;
}

.my-questions__state.is-answered {
  color: #147a67;
}

.compare {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.92rem;
}

.compare th,
.compare td {
  padding: 0.6rem 0.5rem;
  border-bottom: 1px solid #f3f4f6;
  text-align: center;
}

.compare tbody tr:last-child th,
.compare tbody tr:last-child td {
  border-bottom: none;
}

.compare thead th {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #6b7280;
}

.compare tbody th {
  text-align: left;
  font-weight: 500;
  color: #1f2937;
  padding-left: 0;
}

.compare td {
  color: #6b7280;
}

.compare .compare__pro {
  color: #1b8a73;
  font-weight: 600;
}

/* Three columns in a phone's width: "Unbegrenzt" doesn't wrap. */
@media (max-width: 480px) {
  .compare-card {
    padding: 1.5rem 1.1rem;
  }

  .compare {
    font-size: 0.82rem;
  }

  .compare th,
  .compare td {
    padding: 0.55rem 0.25rem;
  }

  .compare thead th {
    font-size: 0.7rem;
  }
}

.forgot-id-link {
  display: block;
  margin: 12px auto 0;
  background: none;
  border: 0;
  color: inherit;
  opacity: 0.75;
  text-decoration: underline;
  cursor: pointer;
  font-size: 0.9em;
}
.success-banner {
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
  color: #059669;
  font-size: 0.88rem;
  margin: 0;
}

.w-full {
  width: 100%;
}

.activating-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
  padding-block: 2.5rem;
}
</style>
