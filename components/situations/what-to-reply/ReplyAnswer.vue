<!--
  A suggested reply with Copy and Another version, and why it fits. Both
  modes of What should I reply? show it: pasted message and whole chat.
  While the next version is on its way this one stays, dimmed, so nothing
  shifts; before the first, a card where it will be.
-->
<template>
  <div
    v-if="!reply"
    class="reply-answer reply-answer__box reply-answer__pending"
    role="status"
  >
    <UiProgress />
    <p>{{ t("situationWhatToReply.pasteThinking") }}</p>
  </div>
  <div v-else class="reply-answer">
    <div
      class="reply-answer__box"
      :class="{ 'reply-answer__box--busy': thinking }"
      :aria-busy="thinking"
    >
      <UiProgress v-if="thinking" class="reply-answer__busy-bar" />
      <p ref="text" class="reply-answer__text">{{ reply }}</p>
      <div class="reply-answer__actions">
        <button type="button" class="reply-answer__chip" @click="copy">
          {{
            copied
              ? t("situationWhatToReply.pasteCopied")
              : t("situationWhatToReply.pasteCopy")
          }}
        </button>
        <button
          type="button"
          class="reply-answer__chip"
          :disabled="thinking"
          data-testid="reply-again"
          @click="emit('again')"
        >
          {{ t("situationWhatToReply.pasteAgain") }}
        </button>
      </div>
    </div>
    <p v-if="why" class="reply-answer__why">{{ why }}</p>
    <!-- Optional, nothing picked: it goes with the next reply as context. -->
    <div
      class="reply-answer__for"
      role="group"
      :aria-label="t('situationWhatToReply.forLabel')"
      data-testid="reply-for"
    >
      <span>{{ t("situationWhatToReply.forLabel") }}</span>
      <button
        v-for="option in REPLY_FOR"
        :key="option"
        type="button"
        class="reply-answer__for-chip"
        :aria-pressed="replyFor === option"
        @click="pick(option)"
      >
        {{ t(`situationWhatToReply.for_${option}`) }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useReplyFor } from "~/composables/useReplyFor";
import { REPLY_FOR, type ReplyFor } from "~/functions/src/ai/insights";

const props = defineProps<{
  /** Empty while the first one is on its way. */
  reply: string;
  why?: string;
  thinking?: boolean;
  /** Which mode it is in, for analytics. */
  mode: "paste" | "chat";
}>();
const emit = defineEmits<{
  again: [];
  /** By the button or by hand: at most one of the two per reply shown. */
  copied: [];
  "copied-manual": [];
  "copy-failed": [];
}>();

const { t } = useI18n();
const text = ref<HTMLElement | null>(null);
const copied = ref(false);
/** This reply's copy is counted already. */
let counted = false;
watch(
  () => props.reply,
  () => {
    copied.value = false;
    counted = false;
  },
);

function countCopy(how: "copied" | "copied-manual") {
  if (counted) return;
  counted = true;
  if (how === "copied") emit("copied");
  else emit("copied-manual");
}

// On the document: with "select all", or the Copy button focused, the event
// doesn't come from the reply. offsetParent: not the page's hidden mode.
function onCopy() {
  const selection = document.getSelection();
  if (
    text.value?.offsetParent &&
    selection &&
    !selection.isCollapsed &&
    selection.containsNode(text.value, true)
  ) {
    countCopy("copied-manual");
  }
}
onMounted(() => document.addEventListener("copy", onCopy));
onBeforeUnmount(() => document.removeEventListener("copy", onCopy));

const replyFor = useReplyFor();
/** Tapped again, it's unpicked. */
function pick(option: ReplyFor) {
  replyFor.value = replyFor.value === option ? null : option;
  if (replyFor.value) analyticsTools.replyFor(option, props.mode);
}

async function copy() {
  try {
    await navigator.clipboard.writeText(props.reply);
    copied.value = true;
    countCopy("copied");
  } catch {
    // No clipboard (an old browser, a denied permission): the text is
    // selected, ready to copy by hand.
    if (text.value) document.getSelection()?.selectAllChildren(text.value);
    emit("copy-failed");
  }
}
</script>

<style lang="scss" scoped>
.reply-answer {
  display: grid;
  gap: 0.6rem;
}

.reply-answer__box {
  padding: 0.9rem 1.1rem;
  border-radius: 16px;
  background: #e7f6f2;
  line-height: 1.5;
}

.reply-answer__box--busy {
  position: relative;

  .reply-answer__text {
    opacity: 0.45;
  }
}

.reply-answer__busy-bar {
  position: absolute;
  inset: 0 1.1rem auto;
}

.reply-answer__pending {
  display: grid;
  gap: 0.8rem;
  min-height: 7rem;
  align-content: center;
  color: rgba(29, 29, 31, 0.65);
}

.reply-answer__text {
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.reply-answer__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

.reply-answer__chip {
  padding: 0.45rem 0.95rem;
  border: 1px solid rgba(29, 29, 31, 0.18);
  border-radius: 100px;
  background: #fff;
  color: #1d1d1f;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
}

// Quiet and one line where it fits: it mustn't push the card down much.
.reply-answer__for {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.3rem 0.35rem;
  font-size: 0.8rem;
  color: rgba(29, 29, 31, 0.6);

  > span {
    margin-inline-end: 0.15rem;
  }
}

.reply-answer__for-chip {
  padding: 0.15rem 0.6rem;
  border: 1px solid rgba(29, 29, 31, 0.15);
  border-radius: 100px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;

  &[aria-pressed="true"] {
    border-color: #21a68d;
    background: #e7f6f2;
    color: #1f7a6d;
    font-weight: 600;
  }
}

.reply-answer__why {
  font-size: 0.88rem;
  line-height: 1.45;
  color: rgba(29, 29, 31, 0.65);
  white-space: pre-line;
}
</style>
