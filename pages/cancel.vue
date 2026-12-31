<template>
  <div>
    <LandingHero :title="$t('cancellation.title')" />
    <section class="cancel">
      <!-- One page from the footer's link to "cancel now", with the fields the
           law names and nothing else: no login, no second step, no offer to
           stay, no other way out. `plain` keeps the site's own links and
           banners off it, too. -->
      <form
        v-if="!sent"
        ref="form"
        class="cancel__card"
        data-cancel-form
        @submit.prevent
      >
        <fieldset class="cancel__field">
          <legend>{{ $t("cancellation.contractLabel") }}</legend>
          <label
            v-for="contract in CONTRACTS"
            :key="contract"
            class="cancel__choice"
          >
            <input type="radio" name="contract" :value="contract" required />
            {{ CONTRACT_NAMES[contract] }}
          </label>
        </fieldset>

        <label class="cancel__field">
          <span>{{ $t("cancellation.referenceLabel") }}</span>
          <input
            name="reference"
            type="text"
            maxlength="120"
            autocapitalize="off"
            autocomplete="off"
            spellcheck="false"
            dir="ltr"
          />
          <small>{{ $t("withdrawal.referenceHint") }}</small>
        </label>

        <label class="cancel__field">
          <span>{{ $t("withdrawal.nameLabel") }}</span>
          <input
            name="name"
            type="text"
            autocomplete="name"
            maxlength="120"
            required
          />
        </label>

        <label class="cancel__field">
          <span>{{ $t("cancellation.emailLabel") }}</span>
          <input
            name="email"
            type="email"
            autocomplete="email"
            maxlength="254"
            pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
            dir="ltr"
            required
          />
          <small>{{ $t("cancellation.emailHint") }}</small>
        </label>

        <fieldset class="cancel__field">
          <legend>{{ $t("cancellation.kindLabel") }}</legend>
          <label class="cancel__choice">
            <input
              type="radio"
              name="kind"
              value="ordinary"
              checked
              @change="readChoices"
            />
            {{ $t("cancellation.ordinary") }}
          </label>
          <label class="cancel__choice">
            <input
              type="radio"
              name="kind"
              value="good_cause"
              @change="readChoices"
            />
            {{ $t("cancellation.goodCause") }}
          </label>
        </fieldset>
        <label v-if="kind === 'good_cause'" class="cancel__field">
          <span>{{ $t("cancellation.reasonLabel") }}</span>
          <textarea name="reason" rows="4" maxlength="1000" required></textarea>
        </label>

        <fieldset class="cancel__field">
          <legend>{{ $t("cancellation.endLabel") }}</legend>
          <label class="cancel__choice">
            <input
              type="radio"
              name="end"
              value="earliest"
              checked
              @change="readChoices"
            />
            {{ $t("cancellation.earliest") }}
          </label>
          <label class="cancel__choice">
            <input type="radio" name="end" value="date" @change="readChoices" />
            {{ $t("cancellation.onDate") }}
          </label>
        </fieldset>
        <label v-if="end === 'date'" class="cancel__field">
          <span>{{ $t("cancellation.dateLabel") }}</span>
          <input name="endDate" type="date" :min="berlinDay(now)" required />
        </label>

        <!-- Not a submit button: Enter in a field, or "Go" on a phone's
             keyboard, would cancel the contract. -->
        <UiButton size="lg" block :loading="sending" @click="send">
          {{ $t("cancellation.confirm") }}
        </UiButton>
        <i18n-t
          v-if="failed"
          keypath="cancellation.error"
          tag="p"
          class="cancel__error"
          role="alert"
          scope="global"
        >
          <template #email>
            <a :href="mailto">{{ SELLER_EMAIL }}</a>
          </template>
        </i18n-t>
      </form>

      <div v-else class="cancel__card" data-cancel-done>
        <h2 ref="heading" tabindex="-1">{{ $t("cancellation.doneTitle") }}</h2>
        <p>
          {{
            $t("cancellation.doneText", { time: sent.time, email: sent.email })
          }}
        </p>
        <p class="cancel__declaration">{{ record.declaration }}</p>
        <dl class="cancel__facts">
          <template v-for="[label, value] in record.facts" :key="label">
            <dt>{{ label }}</dt>
            <dd dir="auto">{{ value }}</dd>
          </template>
        </dl>
        <p>{{ record.via }}</p>
        <UiButton variant="secondary" block @click="save">
          {{ $t("cancellation.save") }}
        </UiButton>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from "vue";
import { analyticsEcommerce } from "~/composables/useAnalytics";
import {
  CONTRACTS,
  CONTRACT_NAMES,
  berlinDay,
  cancellationRecord,
  type Contract,
  type Kind,
} from "~/functions/src/cancellation/cancellationMail";
import { SELLER_EMAIL } from "~/functions/src/legal/withdrawalInfo";
import { formatReceived } from "~/functions/src/withdrawal/withdrawalMail";
import { useSubscriptionStore } from "~/stores/subscription";
import { downloadBase64File } from "~/utils/utils";

definePageMeta({ plain: true });

const { t, locale } = useI18n();
const { $firebase } = useNuxtApp();

const title = () => `${t("cancellation.title")} – WhatsAnalyze`;
useSeoMeta({
  title,
  description: () => t("cancellation.metaDescription"),
  ogTitle: title,
  ogDescription: () => t("cancellation.metaDescription"),
});

const form = ref<HTMLFormElement | null>(null);
const heading = ref<HTMLElement | null>(null);
const kind = ref("ordinary");
const end = ref("earliest");
const now = ref(new Date());
const sending = ref(false);
const failed = ref(false);
const sent = ref<{ at: Date; time: string; email: string } | null>(null);
const entered = ref({
  kind: "ordinary" as Kind,
  reason: "",
  name: "",
  email: "",
  contract: "pro" as Contract,
  reference: "",
  endDate: "",
});

/** The two choices that open another field. */
const readChoices = () => {
  const fields = form.value?.elements as any;
  kind.value = fields.kind.value;
  end.value = fields.end.value;
};

onMounted(() => {
  // The page was built on another day.
  now.value = new Date();
  // A subscriber logged in on this device needn't look anything up. What was
  // typed before the page was live stays.
  const store = useSubscriptionStore();
  const fields = form.value?.elements as any;
  if (store.isSubscriptionValid) {
    fields.email.value ||= store.getEmail ?? "";
    fields.reference.value ||= store.getSubscriptionId ?? "";
    fields.contract.value ||= store.isUltra ? "ultra" : "pro";
  }
  readChoices();
});

const record = computed(() =>
  cancellationRecord({
    ...entered.value,
    locale: locale.value,
    receivedAt: sent.value?.at,
  }),
);
const recordText = () =>
  [
    record.value.declaration,
    record.value.facts.map(([label, value]) => `${label}: ${value}`).join("\n"),
  ].join("\n\n");

/** The same declaration as a mail, ready to send, should the form fail. */
const mailto = computed(
  () =>
    `mailto:${SELLER_EMAIL}?subject=${encodeURIComponent(
      t("cancellation.title"),
    )}&body=${encodeURIComponent(recordText())}`,
);

const send = async () => {
  if (sending.value || !form.value?.reportValidity()) return;
  const data = new FormData(form.value);
  const field = (name: string) => String(data.get(name) ?? "").trim();
  entered.value = {
    kind: field("kind") as Kind,
    reason: field("reason"),
    name: field("name"),
    email: field("email"),
    contract: field("contract") as Contract,
    reference: field("reference"),
    endDate: field("endDate"),
  };
  sending.value = true;
  failed.value = false;
  try {
    const { data: answer } = await $firebase.callFunction(
      "submitCancellation",
      { ...entered.value, locale: locale.value },
    );
    // The time the server took it in, as the confirmation says it.
    const at = new Date((answer as { receivedAt: string }).receivedAt);
    sent.value = {
      at,
      time: formatReceived(at, locale.value),
      email: entered.value.email,
    };
    analyticsEcommerce.cancellationForm("sent", entered.value.kind);
    await nextTick();
    // Read out, and in view: this is shorter than the form was.
    heading.value?.focus({ preventScroll: true });
    heading.value?.scrollIntoView({ block: "center" });
  } catch (err: any) {
    failed.value = true;
    analyticsEcommerce.cancellationForm(
      "failed",
      entered.value.kind,
      String(err?.code || err?.message || "unknown"),
    );
  } finally {
    sending.value = false;
  }
};

const save = () =>
  downloadBase64File(
    new Blob([`${recordText()}\n\n${record.value.via}\n`], {
      type: "text/plain;charset=utf-8",
    }),
    `whatsanalyze-${berlinDay(sent.value!.at)}.txt`,
  );
</script>

<style lang="scss" scoped>
.cancel {
  padding: clamp(1.5rem, 5vw, 3rem) 1.25rem clamp(3rem, 7vw, 5rem);
  background: $wa-surface-light;
  color: $wa-ink;
}

.cancel__card {
  max-width: 520px;
  margin: 0 auto;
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

.cancel__field {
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

  > input,
  > textarea {
    display: block;
    width: 100%;
    min-height: 3rem;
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

.cancel__choice {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 44px;
  cursor: pointer;

  input {
    flex: none;
    width: 1.2rem;
    height: 1.2rem;
    margin: 0;
    accent-color: $wa-accent;
  }
}

.cancel__card .cancel__error {
  margin: 1rem 0 0;
  color: #b3261e;

  a {
    color: inherit;
  }
}

.cancel__declaration {
  padding: 0.9rem 1rem;
  border-inline-start: 3px solid $wa-accent;
  background: $wa-surface-light;
  font-weight: 600;
}

.cancel__facts {
  margin: 0 0 1rem;

  dt {
    font-size: 0.82rem;
    color: $wa-ink-muted;
  }

  dd {
    margin: 0 0 0.75rem;
    overflow-wrap: anywhere;
    white-space: pre-line;
  }
}
</style>
