<template>
  <!-- Full navigation keeps the fragment out of router history and opens the
       form separately, so a paid PDF or an automatic return can finish. -->
  <a
    v-if="token"
    :href="localePath('/refund') + '#purchase=' + token"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-block py-2 text-sm font-semibold underline underline-offset-4"
    >{{ $t("refund.title") }}</a
  >
</template>

<script setup>
defineProps({ token: { type: String, default: "" } });
const localePath = useLocalePath();
</script>
