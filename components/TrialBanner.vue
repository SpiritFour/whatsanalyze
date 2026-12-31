<template>
  <NuxtLink
    v-if="
      store.trial &&
      (store.active || !store.trial.sent) &&
      route.path !== localePath('/trial')
    "
    :to="localePath('/trial')"
    class="block bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-900"
  >
    {{
      store.active
        ? t("trial.until", {
            date: new Date(store.trial.expiresAt).toLocaleString(locale, {
              dateStyle: "medium",
              timeStyle: "short",
            }),
          })
        : t("trial.ended")
    }}
    <strong v-if="!store.trial.sent" class="mx-2 underline">{{
      t("trial.feedback")
    }}</strong>
  </NuxtLink>
</template>

<script setup lang="ts">
import { useTrialStore } from "~/stores/trial";
const store = useTrialStore();
const route = useRoute();
const localePath = useLocalePath();
const { t, locale } = useI18n();
</script>
