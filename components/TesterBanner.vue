<template>
  <NuxtLink
    v-if="tester && !tester.sent && route.path !== link"
    :to="link"
    class="block !no-underline bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-900"
  >
    {{ status }}
    <strong class="mx-2 underline">{{ t("tester.feedback") }}</strong>
  </NuxtLink>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { useTesterFeedback } from "~/composables/useTesterFeedback";
import { useSubscriptionStore } from "~/stores/subscription";

const store = useSubscriptionStore();
const route = useRoute();
const localePath = useLocalePath();
const { t } = useI18n();
const { tester, status, call } = useTesterFeedback();
const link = computed(() => localePath("/tester-feedback"));

watch(
  () => store.getSubscriptionId,
  () => void call(),
  { immediate: true },
);
</script>
