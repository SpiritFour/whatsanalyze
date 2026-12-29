<template>
  <!--
    The box a buyer ticks before a checkout starts; one above every buy
    button. Never ticked for them. The button stays clickable without it: a
    greyed-out button doesn't say what is missing, this does (`read`).
    Text colors come from around it: it's on white cards and on Wrapped's dark.
  -->
  <div
    class="consent"
    :class="{ 'consent--missing': missing }"
    :data-checkout-consent="kind"
  >
    <label class="consent__label">
      <!-- Not bound to state: this is prerendered, and hydrating a bound
           box would undo a tick made before. -->
      <input
        ref="box"
        type="checkbox"
        class="consent__box"
        :aria-invalid="missing ? 'true' : undefined"
        :aria-describedby="missing ? errorId : undefined"
        @change="missing = false"
      />
      <span>{{ text }}</span>
    </label>
    <p v-if="missing" :id="errorId" class="consent__error" role="alert">
      {{ $t("checkoutConsent.missing") }}
    </p>
    <!-- A new tab: the chat loaded on this page would be gone otherwise. -->
    <p class="consent__links">
      <NuxtLink
        v-for="{ hash, label } in links"
        :key="hash"
        :to="localePath({ path: '/impressum', hash })"
        target="_blank"
        >{{ $t(`checkoutConsent.${label}`) }}</NuxtLink
      >
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { analyticsEcommerce } from "~/composables/useAnalytics";
import {
  consentText,
  type CheckoutConsent,
  type ConsentKind,
} from "~/functions/src/legal/checkoutConsent";

const props = defineProps<{
  kind: ConsentKind;
  /** The checkout's `source`, so a missing tick can be told apart by button. */
  source: string;
}>();

const { locale } = useI18n();
const localePath = useLocalePath();

const box = ref<HTMLInputElement | null>(null);
const missing = ref(false);
const errorId = useId();

// The words the confirmation mail repeats, from the one place both read.
const text = computed(() => consentText(props.kind, locale.value));

const links = [
  { hash: "#widerruf", label: "withdrawalInfo" },
  { hash: "#kaeufe", label: "terms" },
];

/**
 * For the buy button: what was agreed to, to send along with the checkout,
 * or null when the box isn't ticked. It then says so and takes the focus.
 */
const read = (): CheckoutConsent | null => {
  const given = Boolean(box.value?.checked);
  missing.value = !given;
  analyticsEcommerce.checkoutConsent({
    checkoutType: props.kind === "pdf" ? "one_time" : "subscription",
    source: props.source,
    outcome: given ? "given" : "missing",
  });
  if (given) return { kind: props.kind, locale: locale.value };
  box.value?.focus();
  return null;
};

defineExpose({ read });
</script>

<style lang="scss" scoped>
.consent {
  text-align: start;
  font-size: 0.8rem;
  line-height: 1.45;
}

.consent__label {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  // With the text's own height this is a comfortable tap on a phone.
  padding: 0.35rem 0;
  cursor: pointer;
}

.consent__box {
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  margin: 0;
  accent-color: $wa-accent;
  // White on Wrapped's dark page too: dark gray on black is easily missed.
  color-scheme: light;
  cursor: pointer;
}

.consent--missing .consent__box {
  outline: 2px solid #d93b3b;
  outline-offset: 1px;
  border-radius: 3px;
}

.consent__error {
  margin: 0 0 0.35rem;
  padding-inline-start: 1.85rem;
  color: #d93b3b;
  font-weight: 600;
}

.consent__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin: 0;
  padding-inline-start: 1.85rem;
  font-size: 0.72rem;

  a {
    color: inherit;
    opacity: 0.8;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}
</style>
