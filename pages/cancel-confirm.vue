<template>
  <div>
    <LandingHero :title="$t('cancellation.confirmPage.title')" />
    <section class="confirm">
      <!-- Behind the link in the confirmation of a cancellation. Opening the
           page does nothing by itself: mail scanners open links, too. -->
      <div class="confirm__card" data-cancel-confirm>
        <template v-if="endsAt">
          <h2 ref="heading" tabindex="-1">
            {{ $t("cancellation.confirmPage.doneTitle") }}
          </h2>
          <p>{{ endsText(endsAt, locale) }}</p>
        </template>
        <template v-else-if="expired">
          <p role="status">{{ $t("cancellation.confirmPage.expired") }}</p>
          <NuxtLink :to="localePath('/cancel')">{{
            $t("cancellation.title")
          }}</NuxtLink>
        </template>
        <template v-else>
          <p>{{ $t("cancellation.confirmPage.text") }}</p>
          <UiButton size="lg" block :loading="sending" @click="confirm">
            {{ $t("cancellation.confirmPage.button") }}
          </UiButton>
          <p v-if="failed" class="confirm__error" role="alert">
            {{ $t("cancellation.confirmPage.error") }}
          </p>
        </template>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, ref } from "vue";
import { endsText } from "~/functions/src/cancellation/cancellationMail";
import { linkLogin } from "~/utils/subscription";

definePageMeta({ plain: true });

const { t, locale } = useI18n();
const localePath = useLocalePath();
const { $firebase } = useNuxtApp();

useHead({
  title: () => `${t("cancellation.confirmPage.title")} – WhatsAnalyze`,
  meta: [{ name: "robots", content: "noindex" }],
});

// Kept beyond this page, so that changing the language doesn't lose it.
const token = useState("cancelToken", () => "");
const heading = ref<HTMLElement | null>(null);
const sending = ref(false);
const failed = ref(false);
const expired = ref(false);
const endsAt = ref<Date | null>(null);

onMounted(() => {
  // The page's first script took it out of the address, before GA4 and Sentry.
  token.value = linkLogin().token || token.value;
  expired.value = !token.value;
});

const confirm = async () => {
  if (sending.value) return;
  sending.value = true;
  failed.value = false;
  try {
    const { data } = await $firebase.callFunction("confirmCancellation", {
      token: token.value,
    });
    endsAt.value = new Date((data as { endsAt: string }).endsAt);
    await nextTick();
    // Read out: the button that had the focus is gone.
    heading.value?.focus({ preventScroll: true });
  } catch (err: any) {
    // Not this link, too late, or the subscription has changed since.
    expired.value = /permission-denied|failed-precondition/.test(err?.code);
    failed.value = !expired.value;
  } finally {
    sending.value = false;
  }
};
</script>

<style lang="scss" scoped>
.confirm {
  padding: clamp(1.5rem, 5vw, 3rem) 1.25rem clamp(3rem, 7vw, 5rem);
  background: $wa-surface-light;
  color: $wa-ink;
}

.confirm__card {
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

    &:last-child {
      margin-bottom: 0;
    }
  }

  a {
    color: inherit;
    font-weight: 600;
    text-decoration: underline;
  }

  .confirm__error {
    margin-top: 1rem;
    color: #b3261e;
  }
}
</style>
