<!--
  "Question first" (utils/questionFirst.js): next to what asks the AI with one
  tap, that this uses today's free answer. Nothing with the switch off.
-->
<template>
  <p v-if="shown" data-testid="ai-ask-note">
    {{ questionFirst.askNote.value }}
  </p>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import { useSubscriptionStore } from "~/stores/subscription";

/** `sample`: its readings are made already, and cost no free answer. */
const props = defineProps<{ sample?: boolean }>();
const questionFirst = useQuestionFirst();
const { isSubscriptionValid } = storeToRefs(useSubscriptionStore());
const shown = computed(
  () => questionFirst.on.value && !isSubscriptionValid.value && !props.sample,
);
</script>
