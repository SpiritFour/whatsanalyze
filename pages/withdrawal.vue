<template>
  <div>
    <LandingHero
      :breadcrumbs="[
        { label: 'WhatsAnalyze', to: localePath('/') },
        { label: $t('withdrawal.title') },
      ]"
      :title="$t('withdrawal.title')"
      :subtitle="$t('withdrawal.intro')"
    />
    <section class="withdrawal">
      <div class="withdrawal__inner">
        <!-- Three steps in one card: the form, the check with the button that
             withdraws, and the receipt. The form is only hidden, so going
             back keeps what was typed. -->
        <form
          v-show="step === 'form'"
          ref="form"
          class="withdrawal__card"
          data-withdrawal-form
          @submit.prevent="review"
        >
          <label class="withdrawal__field">
            <span>{{ $t("withdrawal.nameLabel") }}</span>
            <input
              name="name"
              type="text"
              autocomplete="name"
              maxlength="120"
              required
            />
          </label>

          <label class="withdrawal__field">
            <span>{{ $t("withdrawal.emailLabel") }}</span>
            <input
              name="email"
              type="email"
              autocomplete="email"
              maxlength="254"
              pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
              dir="ltr"
              required
            />
            <small>{{ $t("withdrawal.emailHint") }}</small>
          </label>

          <fieldset class="withdrawal__field">
            <legend>{{ $t("withdrawal.purchaseLabel") }}</legend>
            <label
              v-for="purchase in PURCHASES"
              :key="purchase"
              class="withdrawal__choice"
            >
              <input
                type="radio"
                name="purchase"
                :value="purchase"
                required
                @change="chosen = purchase"
              />
              {{ productName(purchase) }}
            </label>
            <small v-if="chosen === 'pdf'">{{
              $t("withdrawal.pdfNote")
            }}</small>
          </fieldset>

          <label class="withdrawal__field">
            <span>{{ $t("withdrawal.referenceLabel") }}</span>
            <input name="reference" type="text" maxlength="120" />
            <small>{{ $t("withdrawal.referenceHint") }}</small>
          </label>

          <!-- Not before the page is live: the browser would send the form
               itself, with name and email in the address. -->
          <UiButton type="submit" size="lg" block :disabled="!ready">
            {{ $t("withdrawal.next") }}
          </UiButton>
        </form>

        <div
          v-if="step === 'review'"
          class="withdrawal__card"
          data-withdrawal-review
        >
          <h2 ref="heading" tabindex="-1">
            {{ $t("withdrawal.reviewTitle") }}
          </h2>
          <p class="withdrawal__declaration">{{ declaration }}</p>
          <dl class="withdrawal__facts">
            <template v-for="[label, value] in facts" :key="label">
              <dt>{{ label }}</dt>
              <dd dir="auto">{{ value }}</dd>
            </template>
          </dl>
          <UiButton size="lg" block :loading="sending" @click="send">
            {{ sending ? $t("withdrawal.sending") : $t("withdrawal.confirm") }}
          </UiButton>
          <UiButton
            variant="ghost"
            class="mt-2"
            block
            :disabled="sending"
            @click="show('form')"
          >
            {{ $t("withdrawal.change") }}
          </UiButton>
          <i18n-t
            v-if="failed"
            keypath="withdrawal.error"
            tag="p"
            class="withdrawal__error"
            role="alert"
            scope="global"
          >
            <template #email>
              <a :href="mailto">{{ SELLER_EMAIL }}</a>
            </template>
          </i18n-t>
        </div>

        <div
          v-if="step === 'done'"
          class="withdrawal__card"
          data-withdrawal-done
        >
          <h2 ref="heading" tabindex="-1">{{ $t("withdrawal.doneTitle") }}</h2>
          <p>
            {{
              $t("withdrawal.doneText", {
                time: receivedAt,
                email: entered.email,
              })
            }}
          </p>
          <p class="withdrawal__declaration">{{ declaration }}</p>
          <p>{{ $t("withdrawal.doneNext") }}</p>
        </div>

        <p v-if="step !== 'done'" class="withdrawal__note">
          {{ $t("withdrawal.cancelNote") }}
          <NuxtLink :to="localePath('/subscribe')">{{
            $t("withdrawal.cancelLink")
          }}</NuxtLink>
        </p>
        <p class="withdrawal__note">
          <NuxtLink
            :to="localePath({ path: '/impressum', hash: '#widerruf' })"
            >{{ $t("withdrawal.infoLink") }}</NuxtLink
          >
        </p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from "vue";
import { analyticsEcommerce } from "~/composables/useAnalytics";
import { SELLER_EMAIL } from "~/functions/src/legal/withdrawalInfo";
import {
  PURCHASES,
  formatReceived,
  withdrawalDeclaration,
  type Purchase,
} from "~/functions/src/withdrawal/withdrawalMail";
import { useSubscriptionStore } from "~/stores/subscription";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const { $firebase } = useNuxtApp();

const title = () => `${t("withdrawal.title")} – WhatsAnalyze`;
useSeoMeta({
  title,
  description: () => t("withdrawal.metaDescription"),
  ogTitle: title,
  ogDescription: () => t("withdrawal.metaDescription"),
});

const productName = (purchase: Purchase) =>
  ({
    pro: "WhatsAnalyze Pro",
    ultra: "WhatsAnalyze Ultra",
    pdf: t("withdrawal.pdf"),
  })[purchase];

const step = ref<"form" | "review" | "done">("form");
const form = ref<HTMLFormElement | null>(null);
const heading = ref<HTMLElement | null>(null);
const chosen = ref("");
const ready = ref(false);
const sending = ref(false);
const failed = ref(false);
const receivedAt = ref("");
const entered = ref({
  name: "",
  email: "",
  purchase: "pro" as Purchase,
  reference: "",
});

onMounted(() => {
  // A subscriber logged in on this device needn't look anything up. What was
  // typed before the page was live stays.
  const store = useSubscriptionStore();
  const fields = form.value?.elements as any;
  if (fields && store.isSubscriptionValid) {
    fields.email.value ||= store.getEmail ?? "";
    fields.reference.value ||= store.getSubscriptionId ?? "";
    fields.purchase.value ||= store.isUltra ? "ultra" : "pro";
  }
  chosen.value = fields?.purchase.value ?? "";
  ready.value = true;
});

const show = async (next: typeof step.value) => {
  step.value = next;
  failed.value = false;
  await nextTick();
  // Read out, and in view: the next step is shorter than the form was.
  heading.value?.focus({ preventScroll: true });
  (heading.value ?? form.value)?.scrollIntoView({ block: "center" });
};

const review = () => {
  const data = new FormData(form.value!);
  const field = (name: string) => String(data.get(name) ?? "").trim();
  entered.value = {
    name: field("name"),
    email: field("email"),
    purchase: field("purchase") as Purchase,
    reference: field("reference"),
  };
  analyticsEcommerce.withdrawalForm("review");
  show("review");
};

const declaration = computed(() =>
  withdrawalDeclaration(entered.value.purchase, locale.value),
);
const facts = computed(() =>
  [
    [t("withdrawal.nameLabel"), entered.value.name],
    [t("withdrawal.emailLabel"), entered.value.email],
    [t("withdrawal.referenceLabel"), entered.value.reference],
  ].filter(([, value]) => value),
);

/** The same declaration as a mail, ready to send, should the form fail. */
const mailto = computed(() => {
  const body = [
    declaration.value,
    ...facts.value.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");
  return `mailto:${SELLER_EMAIL}?subject=${encodeURIComponent(
    t("withdrawal.title"),
  )}&body=${encodeURIComponent(body)}`;
});

const send = async () => {
  if (sending.value) return;
  sending.value = true;
  failed.value = false;
  try {
    const { data } = await $firebase.callFunction("submitWithdrawal", {
      ...entered.value,
      locale: locale.value,
    });
    // The time the server took it in, as the receipt says it.
    receivedAt.value = formatReceived(
      new Date((data as { receivedAt: string }).receivedAt),
      locale.value,
    );
    analyticsEcommerce.withdrawalForm("sent");
    await show("done");
  } catch (err: any) {
    failed.value = true;
    analyticsEcommerce.withdrawalForm(
      "failed",
      String(err?.code || err?.message || "unknown"),
    );
  } finally {
    sending.value = false;
  }
};
</script>

<style lang="scss" scoped>
.withdrawal {
  background: $wa-surface-light;
  color: $wa-ink;
}

.withdrawal__inner {
  max-width: 560px;
  margin: 0 auto;
  padding: clamp(1.5rem, 5vw, 3rem) 1.25rem clamp(3rem, 7vw, 5rem);
}

.withdrawal__card {
  padding: clamp(1.25rem, 5vw, 2rem);
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
  box-shadow: $wa-shadow-sm;

  h2 {
    margin: 0 0 0.75rem;
    font-size: 1.35rem;
    font-weight: 700;
    outline: none;
  }

  p {
    margin: 0 0 1rem;
    line-height: 1.55;
    overflow-wrap: anywhere;
  }
}

.withdrawal__field {
  display: block;
  margin: 0 0 1.25rem;
  padding: 0;
  border: 0;

  > span,
  legend {
    display: block;
    margin-bottom: 0.4rem;
    padding: 0;
    font-size: 0.95rem;
    font-weight: 600;
  }

  > input {
    width: 100%;
    padding: 0.75rem 0.9rem;
    border: 1px solid rgba(29, 29, 31, 0.25);
    border-radius: $wa-radius-md;
    background: $wa-surface-white;
    color: inherit;
    font: inherit;

    &:focus-visible {
      border-color: $wa-accent;
      outline: 2px solid $wa-accent;
      outline-offset: 0;
    }
  }

  small {
    display: block;
    margin-top: 0.35rem;
    font-size: 0.82rem;
    line-height: 1.45;
    color: $wa-ink-muted;
  }
}

.withdrawal__choice {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 44px;
  cursor: pointer;

  input {
    width: 1.2rem;
    height: 1.2rem;
    margin: 0;
    accent-color: $wa-accent;
  }
}

.withdrawal__declaration {
  padding: 0.9rem 1rem;
  border-inline-start: 3px solid $wa-accent;
  background: $wa-surface-light;
  font-weight: 600;
}

.withdrawal__facts {
  margin: 0 0 1.5rem;

  dt {
    font-size: 0.82rem;
    color: $wa-ink-muted;
  }

  dd {
    margin: 0 0 0.75rem;
    overflow-wrap: anywhere;
  }
}

.withdrawal__card .withdrawal__error {
  margin: 1rem 0 0;
  color: #b3261e;

  a {
    color: inherit;
  }
}

.withdrawal__note {
  margin: 1.25rem 0 0;
  font-size: 0.92rem;
  line-height: 1.55;
  color: $wa-ink-muted;

  a {
    color: $wa-accent-dark;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}
</style>
