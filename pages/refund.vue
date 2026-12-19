<template>
  <div>
    <SiteHeader />
    <main class="refund-shell" :dir="locale === 'he' ? 'rtl' : 'ltr'">
      <section class="refund-panel" :aria-busy="busy">
        <LazyRefundReview v-if="reviewId" :request-id="reviewId" />
        <template v-else>
          <h1 ref="heading" tabindex="-1">{{ pageTitle }}</h1>
          <p v-if="done" role="status">{{ t("refund." + done) }}</p>
          <template v-else-if="token && sent">
            <form v-if="!proof" @submit.prevent="verify">
              <p>{{ t("refund.sent") }}</p>
              <label for="refund-code">{{ t("refund.code") }}</label>
              <input
                id="refund-code"
                v-model="code"
                type="text"
                inputmode="numeric"
                autocomplete="one-time-code"
                required
                pattern="[0-9]{6}"
                maxlength="6"
                dir="ltr"
              />
              <button class="primary" :disabled="busy">
                {{ t("refund.verify") }}
              </button>
              <button
                type="button"
                class="secondary"
                :disabled="busy"
                @click="sendCode"
              >
                {{ t("refund.resend") }}
              </button>
            </form>
            <form v-else @submit.prevent="submit">
              <p class="payment">
                <strong>{{ t("refund." + proof.kind) }}</strong>
                <span>{{ paymentDate }} · {{ amount }}</span>
              </p>
              <label for="refund-reason">{{ t("refund.reason") }}</label>
              <select id="refund-reason" v-model="reason" required>
                <option value="" disabled>{{ t("refund.select") }}</option>
                <option v-for="key in reasons" :key="key" :value="key">
                  {{ t("refund.reasons." + key) }}
                </option>
              </select>
              <label for="refund-note">{{ t("refund.note") }}</label>
              <textarea
                id="refund-note"
                v-model="note"
                dir="auto"
                maxlength="400"
                rows="3"
                aria-describedby="refund-privacy"
              />
              <p id="refund-privacy" class="hint">{{ t("refund.privacy") }}</p>
              <button class="primary" :disabled="busy">
                {{ t("refund.submit") }}
              </button>
            </form>
          </template>
          <p v-else-if="loaded && !token">{{ t("refund.unavailable") }}</p>
          <div :class="{ help: !showHelp }">
            <p v-if="showHelp">{{ t("refund.pdfHelp") }}</p>
            <p v-if="!pdfPayment">
              {{ t(showHelp ? "refund.subscriptionHelp" : "refund.cancel") }}
              <a
                :href="localePath('/subscribe')"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ t("subscribePage.managePortal") }}</a
              >
            </p>
            <p>
              <a href="mailto:support@whatsanalyze.com">{{
                t("refund.support")
              }}</a>
            </p>
          </div>
          <template v-if="token && !sent">
            <h2 id="refund-request">{{ t("refund.title") }}</h2>
            <p id="refund-intro">{{ t("refund.intro") }}</p>
            <button
              type="button"
              class="primary"
              aria-describedby="refund-request refund-intro"
              :disabled="busy"
              @click="sendCode"
            >
              {{ t("refund.send") }}
            </button>
          </template>
          <p v-if="error" class="error" role="alert">
            {{ t("refund." + error) }}
          </p>
        </template>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import { nextTick } from "vue";
definePageMeta({ layout: false, key: "refund" });
const { t, locale } = useI18n();
const localePath = useLocalePath();
const { $firebase } = useNuxtApp();

const reviewId = ref("");
const sent = ref(false);
const done = ref("");
const showHelp = computed(() => !sent.value && !done.value && !reviewId.value);
const pageTitle = computed(() =>
  t(showHelp.value ? "refund.help" : "refund.title"),
);

// Strip the fragment before hydration, history tracking or any third-party
// script. This route is opened from an ordinary link, never a router push.
useHead({
  htmlAttrs: { lang: locale },
  title: () => pageTitle.value + " – WhatsAnalyze",
  meta: [
    { name: "robots", content: "noindex,nofollow" },
    { name: "referrer", content: "no-referrer" },
  ],
  script: import.meta.server
    ? [
        {
          tagPriority: "critical",
          innerHTML:
            "if(location.hash){window.__refundLink=location.hash;history.replaceState(history.state,'',location.pathname)}",
        },
      ]
    : [],
});

const reasons = [
  "technical",
  "dissatisfied",
  "accidental",
  "renewal",
  "unrecognized",
  "other",
];
const heading = ref(null);
const token = ref("");
const loaded = ref(false);
const busy = ref(false);
const proof = ref(null);
const pdfPayment = ref(false);
const code = ref("");
const reason = ref("");
const note = ref("");
const error = ref("");

const amount = computed(() => {
  const format = new Intl.NumberFormat(locale.value, {
    style: "currency",
    currency: proof.value.currency,
  });
  return format.format(
    proof.value.amount / 10 ** format.resolvedOptions().maximumFractionDigits,
  );
});
const paymentDate = computed(() =>
  new Date(proof.value.paidAt * 1000).toLocaleDateString(locale.value),
);

onMounted(() => {
  const hash = window.__refundLink || location.hash;
  delete window.__refundLink;
  if (location.hash) history.replaceState(history.state, "", location.pathname);
  const parts = new URLSearchParams(hash.slice(1));
  if (/^[\w-]{64,900}$/.test(parts.get("purchase") || ""))
    token.value = parts.get("purchase");
  if (/^[a-f0-9]{64}$/.test(parts.get("review") || ""))
    reviewId.value = parts.get("review");
  loaded.value = true;
});

async function act(data) {
  if (busy.value) return;
  busy.value = true;
  error.value = "";
  try {
    const { data: result } = await $firebase.callFunction("requestRefund", {
      token: token.value,
      ...data,
    });
    if (result.status === "sent") {
      sent.value = true;
      code.value = "";
    } else if (result.status === "verified") {
      proof.value = result;
      pdfPayment.value = result.kind === "pdf";
      code.value = "";
    } else if (["received", "duplicate", "recovered"].includes(result.status)) {
      done.value = result.status;
      proof.value = null;
      token.value = code.value = reason.value = note.value = "";
    } else {
      error.value = "retry";
    }
    await nextTick();
    heading.value?.focus({ preventScroll: true });
  } catch (e) {
    if (e.code === "functions/permission-denied") {
      error.value = proof.value ? "expired" : "invalid";
      proof.value = null;
      sent.value = error.value === "invalid";
    } else if (e.code === "functions/resource-exhausted") error.value = "wait";
    else if (e.code === "functions/failed-precondition")
      error.value = "unavailable";
    else error.value = "retry";
  } finally {
    busy.value = false;
  }
}
const sendCode = () => act({ action: "code", locale: locale.value });
const verify = () => act({ action: "verify", code: code.value });
const submit = () =>
  act({
    action: "submit",
    grant: proof.value.grant,
    reason: reason.value,
    note: note.value,
  });
</script>

<style lang="scss">
.refund-shell {
  background: #f5f8f7;
  min-height: calc(100vh - 60px);
  padding: clamp(1.25rem, 6vw, 4rem) 1rem;
  color: $wa-ink;
  .refund-panel {
    max-width: 32rem;
    margin: 0 auto;
    background: white;
    padding: clamp(1.125rem, 5vw, 2rem);
    border: 1px solid $wa-border;
    border-radius: $wa-radius-lg;
    overflow-wrap: anywhere;
    h1 {
      font-size: clamp(1.5rem, 4vw, 1.875rem);
      font-weight: 750;
      line-height: 1.2;
      outline: none;
    }
    h2 {
      border-top: 1px solid $wa-border;
      margin-top: 1.25rem;
      padding-top: 1.25rem;
      font-size: 1.25rem;
      font-weight: 700;
    }
    p {
      margin: 1rem 0 0;
      line-height: 1.55;
    }
    label {
      display: block;
      font-weight: 600;
      margin-top: 1.25rem;
    }
    input:not([type="checkbox"]),
    select,
    textarea {
      display: block;
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #879693;
      border-radius: 0.6rem;
      color: inherit;
      background: white;
      font: inherit;
      margin-top: 0.5rem;
    }
    input[type="checkbox"] {
      width: 1.1em;
      height: 1.1em;
      vertical-align: middle;
      accent-color: #087762;
    }
    #refund-code {
      letter-spacing: 0.3em;
      text-align: center;
      font-weight: 600;
    }
    select {
      white-space: normal;
    }
    button {
      font-weight: 650;
      display: block;
      width: 100%;
      margin-top: 1rem;
      min-height: 2.85rem;
      padding: 0.65rem 1rem;
      border-radius: 0.65rem;
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
    .primary {
      background: #087762;
      color: white;
      &:hover {
        background: #075b4c;
      }
    }
    .secondary {
      color: #086554;
      border: 1px solid #83b3a8;
    }
    .payment {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 0.5rem;
      background: #eff8f5;
      border-radius: 0.6rem;
      padding: 0.85rem;
    }
    .hint,
    .help {
      font-size: 0.9rem;
      color: #485856;
    }
    .help {
      border-top: 1px solid $wa-border;
      margin-top: 1.4rem;
    }
    .hint {
      margin-top: 0.4rem;
    }
    .error {
      color: #a72227;
    }
    a {
      color: #086554;
      text-decoration: underline;
      text-underline-offset: 0.15em;
    }
  }
}
</style>
