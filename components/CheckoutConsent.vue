<template>
  <!--
    The box a buyer ticks before paying for a PDF. Never ticked for them. The
    button stays clickable without it: a greyed-out button doesn't say what is
    missing, this does (`read`). Subscriptions have no box, only the links
    (PurchaseLinks).
  -->
  <div
    class="consent"
    :class="{ 'consent--missing': missing }"
    data-checkout-consent="pdf"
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
    <PurchaseLinks class="consent__links" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useId } from "vue";
import { analyticsEcommerce } from "~/composables/useAnalytics";
import {
  consentText,
  type CheckoutConsent,
} from "~/functions/src/legal/checkoutConsent";

const props = defineProps<{
  /** The checkout's `source`, so a missing tick can be told apart by button. */
  source: string;
}>();

const { locale } = useI18n();

const box = ref<HTMLInputElement | null>(null);
const missing = ref(false);
const errorId = useId();

// The words the confirmation mail repeats, from the one place both read.
const text = computed(() => consentText(locale.value));

/**
 * For the buy button: what was agreed to, to send along with the checkout,
 * or null when the box isn't ticked. It then says so and takes the focus.
 */
const read = (): CheckoutConsent | null => {
  const given = Boolean(box.value?.checked);
  missing.value = !given;
  analyticsEcommerce.checkoutConsent({
    source: props.source,
    outcome: given ? "given" : "missing",
  });
  if (given) return { kind: "pdf", locale: locale.value };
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
  padding-inline-start: 1.85rem;
}
</style>
