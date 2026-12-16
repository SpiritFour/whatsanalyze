<template>
  <div lang="en" dir="ltr">
    <h1>Review refund request</h1>
    <template v-if="!record">
      <p>Use your authorized team account to see this request.</p>
      <button type="button" class="primary" :disabled="busy" @click="signIn">
        Sign in with Google
      </button>
    </template>
    <template v-else>
      <p class="payment">
        <strong>{{ record.kind }} · {{ amount }}</strong>
        <span>{{ new Date(record.paidAt * 1000).toLocaleDateString() }}</span>
      </p>
      <p>
        {{ record.method }} · <code>{{ record.charge }}</code>
      </p>
      <p>
        <strong>Reason</strong> · {{ $t("refund.reasons." + record.reason) }}
      </p>
      <p v-if="record.note" dir="auto" class="whitespace-pre-wrap">
        {{ record.note }}
      </p>
      <p role="status">
        <strong>{{ states[record.status] }}</strong>
      </p>
      <template v-if="record.status === 'requested'">
        <p>
          Approval submits a full refund to Stripe and ends access for this
          payment on success. It does not cancel renewal.
        </p>
        <template v-if="!decision">
          <button
            type="button"
            class="primary"
            :disabled="busy"
            @click="decision = 'approve'"
          >
            Approve refund
          </button>
          <button
            type="button"
            class="secondary"
            :disabled="busy"
            @click="decision = 'reject'"
          >
            Reject request
          </button>
        </template>
        <template v-else>
          <label>
            <input v-model="confirmed" type="checkbox" :disabled="busy" />
            {{
              decision === "approve"
                ? "I checked this payment and intend to issue a full refund."
                : "I checked this payment and intend to decline the request."
            }}
          </label>
          <button
            type="button"
            class="primary"
            :disabled="busy || !confirmed"
            @click="load(decision)"
          >
            {{
              decision === "approve"
                ? "Confirm refund of " + amount
                : "Confirm rejection"
            }}
          </button>
          <button
            type="button"
            class="secondary"
            :disabled="busy"
            @click="resetDecision"
          >
            Go back
          </button>
        </template>
      </template>
      <button
        v-else-if="['pending', 'processing', 'check'].includes(record.status)"
        type="button"
        class="secondary"
        :disabled="busy"
        @click="load('reconcile')"
      >
        Check Stripe status
      </button>
      <button type="button" class="secondary" :disabled="busy" @click="clear">
        Sign out
      </button>
    </template>
    <p v-if="error" role="alert" class="error">
      Unable to verify this request or decision. Sign in again to check its
      current status before taking action.
    </p>
  </div>
</template>

<script setup>
import { onBeforeUnmount } from "vue";
const props = defineProps({ requestId: { type: String, required: true } });
const { $firebase } = useNuxtApp();
const record = ref(null);
const decision = ref("");
const confirmed = ref(false);
const busy = ref(false);
const error = ref(false);
let signOut;
let timer;

const states = {
  requested: "Awaiting review",
  processing: "Approval in progress",
  pending: "Pending at Stripe",
  rejected: "Rejected",
  succeeded: "Refund succeeded",
  failed: "Refund failed or was canceled. Follow up with the buyer.",
  check:
    "Inspect this payment in Stripe. No further refund will be attempted here.",
};
const amount = computed(() => {
  const format = new Intl.NumberFormat("en", {
    style: "currency",
    currency: record.value.currency,
  });
  return format.format(
    record.value.amount / 10 ** format.resolvedOptions().maximumFractionDigits,
  );
});

function resetDecision() {
  decision.value = "";
  confirmed.value = false;
}

function clear() {
  clearTimeout(timer);
  record.value = null;
  resetDecision();
  signOut?.().catch(() => {});
  signOut = undefined;
}

async function signIn() {
  if (busy.value) return;
  busy.value = true;
  error.value = false;
  try {
    signOut = await $firebase.signInReviewer();
    timer = setTimeout(clear, 10 * 60_000);
    await load("view");
  } catch {
    clear();
    error.value = true;
    busy.value = false;
  }
}

async function load(action) {
  if (action !== "view" && busy.value) return;
  if (["approve", "reject"].includes(action) && !confirmed.value) return;
  busy.value = true;
  try {
    const { data } = await $firebase.callFunction("reviewRefund", {
      id: props.requestId,
      action,
      ...(action !== "view" ? { confirm: true } : {}),
    });
    if (signOut) record.value = data;
    resetDecision();
  } catch {
    clear();
    error.value = true;
  } finally {
    busy.value = false;
  }
}
onBeforeUnmount(clear);
</script>
