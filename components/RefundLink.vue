<template>
  <!-- Open help separately so the PDF or automatic return can finish.
       Full navigation keeps the fragment out of router history. -->
  <a
    v-if="token"
    :href="localePath('/refund') + '#purchase=' + token"
    target="_blank"
    rel="noopener noreferrer"
    class="inline-block self-start py-2 text-sm font-normal text-inherit underline underline-offset-4"
    >{{ $t("refund.help") }}</a
  >
</template>

<script setup>
defineProps({ token: { type: String, default: "" } });
const localePath = useLocalePath();
</script>
