<template>
  <!-- The AI analyzer over the results, for a question picked there
       (AskAiCard, ResultsLenses): full screen on a phone, a big dialog on
       bigger screens. Open while the address has ?ai= (useAiFlow.ts), so
       back closes it and the results are still there, where they were. -->
  <UiFlowSheet
    v-if="ask"
    data-testid="ai-flow"
    :labelledby="titleId"
    :close-label="t('uploadFlow.close')"
    close-testid="ai-flow-close"
    :width="960"
    keep-scroll
    @close="close"
  >
    <template #bar>
      <AppIcon name="mdi-creation-outline" size="24" color="#21a68d" />
      <h2 :id="titleId" class="ai-flow__title">
        {{ t("askAiCard.title") }}
      </h2>
    </template>
    <div class="ai-flow__body">
      <AiChatAnalyzer
        :key="ask"
        embedded
        :ask="ask"
        :chat="chatData"
        :reader="me"
        @close="close"
        @own-chat="ownChat"
      />
    </div>
  </UiFlowSheet>
</template>

<script setup lang="ts">
import { defineAsyncComponent, useId } from "vue";
import { AI_FLOW_QUERY, useAiFlow } from "~/composables/useAiFlow";
import type { SharedChatState } from "~/composables/useChatTool";

defineProps<{ chatData: SharedChatState; me?: string | null }>();
const emit = defineEmits<{ ownChat: [] }>();

// The AI page itself, only fetched once someone asks.
const AiChatAnalyzer = defineAsyncComponent(
  () => import("~/pages/tools/ai-chat-analyzer.vue"),
);

const { t } = useI18n();
const titleId = useId();
const router = useRouter();
const route = useRoute();
const { ask } = useAiFlow();

/**
 * Back to the results: the history entry before this one when the flow
 * opened from them, otherwise (a reload, a shared link) the address
 * without ?ai=.
 */
function close() {
  const query = { ...route.query };
  delete query[AI_FLOW_QUERY];
  const results = router.resolve({ query, hash: route.hash }).fullPath;
  if (window.history.state?.back === results) router.back();
  else void router.replace({ query, hash: route.hash });
}

function ownChat() {
  close();
  emit("ownChat");
}
</script>

<style scoped lang="scss">
.ai-flow__title {
  flex: 1;
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
}

.ai-flow__body {
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
}
</style>
