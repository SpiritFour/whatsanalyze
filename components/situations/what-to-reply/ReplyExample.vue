<!--
  Reply help on a whole chat (components/ai/AiCoach.vue), drawn rather than
  run: the message that came in, the reader's draft, and the calmer version
  with its "Why:" line, each labelled. The people are
  made up, and the caption says so.
-->
<template>
  <figure class="reply-example">
    <div class="reply-example__chat">
      <p class="reply-example__from">{{ FROM }}</p>
      <p class="reply-example__incoming">
        {{ t("situationWhatToReply.exampleIncoming") }}
      </p>
    </div>

    <div class="reply-example__coach">
      <!-- Each bubble says what it is: her draft, then the suggestion. -->
      <p class="reply-example__label reply-example__label--me">
        {{ t("toolsAi.coachSampleDraft", { name: ME }) }}
      </p>
      <p class="bubble bubble--me">
        {{ t("situationWhatToReply.exampleDraft") }}
      </p>
      <!-- Mia's side too: what she would send, written by the AI. -->
      <p class="reply-example__label reply-example__label--me">
        <AppIcon name="mdi-robot-outline" size="16" />
        {{ t("situationWhatToReply.exampleReplyLabel") }}
      </p>
      <div class="bubble bubble--me bubble--ai">
        <p>{{ t("situationWhatToReply.exampleReply") }}</p>
        <p class="bubble__why">{{ t("situationWhatToReply.exampleWhy") }}</p>
      </div>
      <!-- The reply above knows the whole chat: an offer to get one like it. -->
      <WholeChatGains
        class="reply-example__gains"
        :title="t('situationWhatToReply.exampleCtaTitle')"
      >
        <button
          type="button"
          class="reply-example__upload"
          data-testid="example-upload"
          @click="emit('upload')"
        >
          <AppIcon name="mdi-file-upload-outline" size="18" />
          {{ t("situationWhatToReply.exampleCtaButton") }}
        </button>
      </WholeChatGains>
    </div>

    <figcaption class="reply-example__caption mono-label">
      {{ t("situationWhatToReply.exampleBadge") }}
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import WholeChatGains from "./WholeChatGains.vue";

const { t } = useI18n();
const emit = defineEmits<{ upload: [] }>();

/** The same in every language, like the names in a real chat. */
const FROM = "Tom";
const ME = "Mia";
</script>

<style lang="scss" scoped>
.reply-example {
  max-width: 560px;
  margin: 0 auto;
  text-align: left;
}

.reply-example__chat {
  background: #efeae2;
  border-radius: 20px 20px 0 0;
  padding: 1.2rem 1.2rem 1.6rem;
}

.reply-example__from {
  font-size: 0.8rem;
  font-weight: 700;
  color: $c-blue-accent-dark;
  margin-bottom: 0.3rem;
}

.reply-example__incoming {
  display: inline-block;
  max-width: 85%;
  background: #fff;
  border-radius: 0 14px 14px 14px;
  padding: 0.6rem 0.9rem;
  line-height: 1.45;
  color: #1d1d1f;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.08);
}

// Laid out like AiCoach.vue's panel, which sits under the AI reading.
.reply-example__coach {
  display: grid;
  gap: 0.8rem;
  background: #f5f5f7;
  border-radius: 0 0 20px 20px;
  padding: 1.4rem 1.2rem;
  color: #1d1d1f;
}

.reply-example__label {
  margin-bottom: -0.45rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: rgba(29, 29, 31, 0.6);

  &--me {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    justify-self: end;
  }
}

.bubble {
  background: #fff;
  border-radius: 16px;
  padding: 0.9rem 1.1rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
  line-height: 1.5;
  max-width: 90%;
  overflow-wrap: anywhere;

  &--me {
    justify-self: end;
    background: #e7f6f2;
  }

  // The AI's version: white, so it stands apart from her draft.
  &--ai {
    background: #fff;
    border: 1.5px solid rgba(33, 166, 141, 0.45);
  }
}

.reply-example__gains {
  justify-self: end;
  max-width: 90%;
  padding: 0.8rem 1rem;
  border: 1.5px dashed rgba(33, 166, 141, 0.5);
  border-radius: 14px;
  font-size: 0.92rem;
}

.reply-example__upload {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.8rem;
  padding: 0.6em 1.3em;
  border: 0;
  border-radius: 999px;
  background: #21a68d;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover,
  &:focus-visible {
    background: #2ab89c;
  }
}

.bubble__why {
  margin-top: 0.7rem;
  font-size: 0.92rem;
  color: rgba(29, 29, 31, 0.72);
}

.reply-example__caption {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  // On the hero's dark ground.
  color: rgba(255, 255, 255, 0.55);
}
</style>
