<!--
  Reply help without an export: paste the message, optionally a draft, and
  get a suggested reply. The same cloud coach turn as under an AI reading
  (coachChatAi, kind "reply"), on a one-message chat (utils/ai/pasteReply.js),
  so the same anonymizer, safety handover and free replies per day apply.
-->
<template>
  <form class="paste-reply" @submit.prevent="send" @input.once="onStart">
    <label class="paste-reply__label" for="paste-reply-message">
      {{ t("situationWhatToReply.pasteMessageLabel") }}
    </label>
    <textarea
      id="paste-reply-message"
      v-model="message"
      class="paste-reply__field"
      rows="3"
      :maxlength="MAX_COACH_CHARS"
      :placeholder="t('situationWhatToReply.pasteMessagePlaceholder')"
      required
    />
    <label class="paste-reply__label" for="paste-reply-draft">
      {{ t("situationWhatToReply.pasteDraftLabel") }}
    </label>
    <textarea
      id="paste-reply-draft"
      v-model="draft"
      class="paste-reply__field"
      rows="2"
      :maxlength="MAX_COACH_CHARS"
      :placeholder="t('situationWhatToReply.pasteDraftPlaceholder')"
    />
    <button
      type="submit"
      class="paste-reply__send"
      :disabled="thinking || !message.trim()"
    >
      {{
        thinking
          ? t("situationWhatToReply.pasteThinking")
          : t("situationWhatToReply.pasteButton")
      }}
    </button>
    <p class="paste-reply__note">{{ t("situationWhatToReply.pasteNote") }}</p>

    <div
      v-if="support"
      class="paste-reply__answer paste-reply__answer--support"
    >
      <strong>{{ t(supportKey("coachSupportTitle")) }}</strong>
      <p>{{ t(supportKey("coachSupportText")) }}</p>
    </div>
    <div v-else-if="answer" class="paste-reply__answer" aria-live="polite">
      <p>{{ answer }}</p>
    </div>
    <p v-if="errorKey" class="paste-reply__error" role="alert">
      {{ t(`toolsAi.error_${errorKey}`) }}
    </p>

    <a
      v-if="answer || support || errorKey"
      href="#dropzone-slot"
      class="paste-reply__upgrade"
      @click.prevent="onUpgrade"
    >
      {{ t("situationWhatToReply.pasteUpgrade") }} ↓
    </a>
  </form>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { scrollToDropzone } from "~/composables/useToolPage";
import { useSubscriptionStore } from "~/stores/subscription";
import { needsSupport } from "~/utils/ai/coach";
import { pasteReplyRequest } from "~/utils/ai/pasteReply";
import { restoreNames } from "~/utils/ai/digest";
import { coachInCloud } from "~/utils/ai/cloudModel";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  AI_LANGUAGES,
  MAX_COACH_CHARS,
  coachOutcome,
  type AiLanguage,
  type CoachTurn,
  type SafetyReason,
} from "~/functions/src/ai/insights";

const { t, locale } = useI18n();
const subscriptionStore = useSubscriptionStore();

const message = ref("");
const draft = ref("");
const thinking = ref(false);
const answer = ref("");
const support = ref(false);
const safety = ref<SafetyReason | null>(null);
const errorKey = ref<string | null>(null);

/** Someone under 18 gets their own support text, as in AiCoach.vue. */
const supportKey = (key: string) =>
  `toolsAi.${key}${safety.value === "minor" ? "_minor" : ""}`;

const onStart = () => analyticsTools.replyPasteStart();

function onUpgrade() {
  scrollToDropzone();
  analyticsTools.ctaClick("landing_what_to_reply", "ai");
}

function showSupport(
  reason: SafetyReason | null,
  source: "keywords" | "model",
) {
  support.value = true;
  safety.value = reason;
  analyticsTools.aiCoachSafety(source, reason ?? "self_harm");
}

async function send() {
  if (thinking.value) return;
  answer.value = "";
  support.value = false;
  errorKey.value = null;
  const hasDraft = !!draft.value.trim();

  if (needsSupport(message.value) || needsSupport(draft.value)) {
    showSupport("self_harm", "keywords");
    analyticsTools.replyPasteShown("safety", hasDraft);
    return;
  }
  const request = pasteReplyRequest(
    message.value,
    draft.value,
    MAX_COACH_CHARS,
  );
  if (!request) return;

  const language = (
    locale.value in AI_LANGUAGES ? locale.value : "en"
  ) as AiLanguage;
  const email = subscriptionStore.getEmail;
  const subscriptionId = subscriptionStore.getSubscriptionId;
  thinking.value = true;
  try {
    const { reply } = await coachInCloud(
      useNuxtApp().$functions,
      email && subscriptionId ? { email, subscriptionId } : null,
      {
        digest: request.digest,
        language,
        kind: "reply",
        history: request.history as CoachTurn[],
      },
    );
    const outcome = coachOutcome(reply);
    if (outcome.kind === "safety") {
      showSupport(outcome.reason ?? null, "model");
    } else {
      answer.value = restoreNames(outcome.text, request.names);
    }
    analyticsTools.replyPasteShown(outcome.kind, hasDraft);
  } catch (err: any) {
    const code = callableErrorCode(String(err?.message ?? "unknown"));
    errorKey.value = ["coach_free_used", "preview_cap", "daily_limit"].includes(
      code,
    )
      ? code
      : "cloud";
    analyticsTools.error("ai", `reply_paste:${code}`);
  } finally {
    thinking.value = false;
  }
}
</script>

<style lang="scss" scoped>
.paste-reply {
  display: grid;
  gap: 0.6rem;
  max-width: 560px;
  margin: 2rem auto 0;
  padding: 1.4rem 1.2rem;
  border-radius: 20px;
  background: #f5f5f7;
  color: #1d1d1f;
  text-align: left;
}

.paste-reply__label {
  font-weight: 600;
  font-size: 0.95rem;
}

.paste-reply__field {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border: 1px solid rgba(29, 29, 31, 0.18);
  border-radius: 12px;
  background: #fff;
  color: inherit;
  font: inherit;
  line-height: 1.45;
  resize: vertical;
  margin-bottom: 0.4rem;
}

.paste-reply__send {
  justify-self: start;
  padding: 0.8em 1.8em;
  border: 0;
  border-radius: 999px;
  background: $c-blue-accent-dark;
  color: #fff;
  font: inherit;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
}

.paste-reply__note {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.65);
}

.paste-reply__answer {
  margin-top: 0.4rem;
  padding: 0.9rem 1.1rem;
  border-radius: 16px;
  background: #e7f6f2;
  line-height: 1.5;
  white-space: pre-line;
  overflow-wrap: anywhere;

  &--support {
    background: #fff;
    border-left: 4px solid #b45309;

    p {
      margin-top: 0.4rem;
    }
  }
}

.paste-reply__error {
  color: #b42318;
}

.paste-reply__upgrade {
  color: $c-blue-accent-dark;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
}
</style>
