<!--
  Reply help without an export: paste the message(s), optionally a draft,
  and get a reply to send. A cloud coach turn of its own kind (coachChatAi,
  kind "paste", functions/src/ai/insights.ts buildPastePrompt) on the pasted
  lines only (utils/ai/pasteReply.js): the same anonymizer and safety
  handover as under an AI reading, with free replies counted apart.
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
      :maxlength="PASTE_CHARS"
      :placeholder="t('situationWhatToReply.pasteMessagePlaceholder')"
      required
    />
    <!-- Without a draft the AI can't know whether it's a yes or a no. -->
    <fieldset class="paste-reply__intent">
      <legend class="paste-reply__label">
        {{ t("situationWhatToReply.pasteIntentLabel") }}
      </legend>
      <label
        v-for="option in PASTE_INTENTS"
        :key="option"
        class="paste-reply__chip"
      >
        <input
          v-model="intent"
          type="radio"
          name="paste-reply-intent"
          :value="option"
          class="paste-reply__radio"
          @click="intent === option && (intent = null)"
        />
        {{ t(`situationWhatToReply.pasteIntent_${option}`) }}
      </label>
    </fieldset>
    <template v-if="draftOpen">
      <label class="paste-reply__label" for="paste-reply-draft">
        {{ t("situationWhatToReply.pasteDraftLabel") }}
      </label>
      <textarea
        id="paste-reply-draft"
        ref="draftField"
        v-model="draft"
        class="paste-reply__field"
        rows="2"
        :maxlength="MAX_COACH_CHARS"
        :placeholder="t('situationWhatToReply.pasteDraftPlaceholder')"
      />
    </template>
    <button
      v-else
      type="button"
      class="paste-reply__link paste-reply__toggle"
      @click="openDraft"
    >
      + {{ t("situationWhatToReply.pasteDraftToggle") }}
    </button>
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

    <div ref="result" class="paste-reply__result" aria-live="polite">
      <div v-if="support" class="paste-reply__support">
        <strong>{{ t(supportKey("coachSupportTitle")) }}</strong>
        <p>{{ t(supportKey("coachSupportText")) }}</p>
      </div>
      <template v-else-if="answer">
        <div class="paste-reply__answer">
          <p class="paste-reply__text">{{ answer.reply }}</p>
          <div class="paste-reply__actions">
            <button type="button" class="paste-reply__chip" @click="copy">
              {{
                copied
                  ? t("situationWhatToReply.pasteCopied")
                  : t("situationWhatToReply.pasteCopy")
              }}
            </button>
            <button
              type="button"
              class="paste-reply__chip"
              :disabled="thinking"
              @click="send"
            >
              {{ t("situationWhatToReply.pasteAgain") }}
            </button>
          </div>
        </div>
        <p v-if="answer.why" class="paste-reply__why">{{ answer.why }}</p>
      </template>
      <template v-if="errorKey">
        <p class="paste-reply__error" role="alert">
          {{ t(`toolsAi.error_${errorKey}`) }}
        </p>
        <NuxtLink
          v-if="errorKey === 'coach_free_used'"
          :to="subscribeLink"
          class="paste-reply__send paste-reply__pro"
          @click="analyticsEcommerce.pricingCtaClick('reply_paste')"
        >
          {{ t("situationWhatToReply.pastePro") }}
        </NuxtLink>
      </template>
    </div>

    <a
      v-if="answer"
      href="#dropzone-slot"
      class="paste-reply__link"
      @click.prevent="onUpgrade"
    >
      {{ t("situationWhatToReply.pasteMore") }} ↓
    </a>
  </form>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue";
import { analyticsEcommerce, analyticsTools } from "~/composables/useAnalytics";
import { useSubscribeLink } from "~/composables/useSubscribeLink";
import { scrollToDropzone } from "~/composables/useToolPage";
import { useSubscriptionStore } from "~/stores/subscription";
import { needsSupport, splitWhy } from "~/utils/ai/coach";
import { PASTE_CHARS, pasteReplyRequest } from "~/utils/ai/pasteReply";
import { restoreNames } from "~/utils/ai/digest";
import { coachInCloud } from "~/utils/ai/cloudModel";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  AI_LANGUAGES,
  MAX_COACH_CHARS,
  PASTE_INTENTS,
  coachOutcome,
  type AiLanguage,
  type PasteIntent,
  type CoachTurn,
  type SafetyReason,
} from "~/functions/src/ai/insights";

const { t, locale } = useI18n();
const subscriptionStore = useSubscriptionStore();
const subscribeLink = useSubscribeLink();

const message = ref("");
const draft = ref("");
const draftOpen = ref(false);
const intent = ref<PasteIntent | null>(null);
const draftField = ref<HTMLTextAreaElement | null>(null);
const result = ref<HTMLElement | null>(null);
const thinking = ref(false);
const answer = ref<{ reply: string; why: string } | null>(null);
const copied = ref(false);
const support = ref(false);
const safety = ref<SafetyReason | null>(null);
const errorKey = ref<string | null>(null);

/** Someone under 18 gets their own support text, as in AiCoach.vue. */
const supportKey = (key: string) =>
  `toolsAi.${key}${safety.value === "minor" ? "_minor" : ""}`;

const hasDraft = () => !!draft.value.trim();
const onStart = () => analyticsTools.replyPasteStart();

async function openDraft() {
  draftOpen.value = true;
  await nextTick();
  draftField.value?.focus();
}

function onUpgrade() {
  scrollToDropzone();
  analyticsTools.ctaClick("landing_what_to_reply", "ai");
}

async function copy() {
  if (!answer.value) return;
  try {
    await navigator.clipboard.writeText(answer.value.reply);
    copied.value = true;
    analyticsTools.replyPasteCopy(hasDraft());
  } catch {
    // No clipboard (an old browser, a denied permission): the text is
    // there to select by hand.
  }
}

function showSupport(
  reason: SafetyReason | null,
  source: "keywords" | "model",
) {
  support.value = true;
  safety.value = reason;
  analyticsTools.aiCoachSafety(source, reason ?? "self_harm");
}

// On a phone the answer lands below the fold.
const reveal = () =>
  nextTick(() =>
    result.value?.scrollIntoView({ behavior: "smooth", block: "nearest" }),
  );

async function send() {
  if (thinking.value) return;
  answer.value = null;
  copied.value = false;
  support.value = false;
  errorKey.value = null;

  if (needsSupport(message.value) || needsSupport(draft.value)) {
    showSupport("self_harm", "keywords");
    analyticsTools.replyPasteShown("safety", hasDraft());
    reveal();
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
        kind: "paste",
        history: request.history as CoachTurn[],
        intent: intent.value ?? undefined,
      },
    );
    const outcome = coachOutcome(reply);
    if (outcome.kind === "safety") {
      showSupport(outcome.reason ?? null, "model");
    } else {
      // The prompt asks for no placeholders; a sender named in a pasted
      // header gets their name back if one slips through.
      answer.value = splitWhy(restoreNames(outcome.text, request.names));
    }
    analyticsTools.replyPasteShown(outcome.kind, hasDraft());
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
  reveal();
}
</script>

<style lang="scss" scoped>
// White like the upload box below it, the two ways in side by side.
.paste-reply {
  display: grid;
  gap: 0.6rem;
  max-width: 560px;
  margin: 2rem auto 0;
  padding: clamp(1rem, 3vw, 1.6rem);
  border-radius: 20px;
  background: #ffffff;
  color: #1d1d1f;
  text-align: left;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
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
}

// The upload box's main button (ChatUploadBox.vue): this is the page's
// main action.
.paste-reply__send {
  justify-self: center;
  min-width: min(100%, 15rem);
  margin-top: 0.4rem;
  padding: 0.9em 2.2em;
  border: 0;
  border-radius: 999px;
  background: #21a68d;
  color: #ffffff;
  font: inherit;
  font-size: 1.05rem;
  font-weight: 700;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(33, 166, 141, 0.35);
  transition: all 0.2s ease;

  &:hover:not(:disabled),
  &:focus-visible {
    background: #2ab89c;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.55;
    cursor: default;
  }
}

.paste-reply__note {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.65);
  text-align: center;
}

.paste-reply__result {
  display: grid;
  gap: 0.6rem;

  &:empty {
    display: none;
  }
}

.paste-reply__answer {
  padding: 0.9rem 1.1rem;
  border-radius: 16px;
  background: #e7f6f2;
  line-height: 1.5;
}

.paste-reply__text {
  white-space: pre-line;
  overflow-wrap: anywhere;
}

.paste-reply__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.8rem;
}

.paste-reply__chip {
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

.paste-reply__why {
  font-size: 0.88rem;
  line-height: 1.45;
  color: rgba(29, 29, 31, 0.65);
  white-space: pre-line;
}

.paste-reply__support {
  padding: 0.9rem 1.1rem;
  border-left: 4px solid #b45309;
  border-radius: 16px;
  background: #f5f5f7;
  line-height: 1.5;

  p {
    margin-top: 0.4rem;
  }
}

.paste-reply__error {
  color: #b42318;
}

.paste-reply__link {
  justify-self: start;
  padding: 0;
  border: 0;
  background: none;
  color: $c-blue-accent-dark;
  font: inherit;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}

.paste-reply__intent {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  border: 0;

  // Above the chips, so they stay on one line on a phone.
  legend {
    float: left;
    width: 100%;
  }

  // The chip is the radio: picked is dark, as in the coach's kind chips.
  .paste-reply__chip:has(:checked) {
    background: #1d1d1f;
    border-color: #1d1d1f;
    color: #fff;
  }

  .paste-reply__chip:has(:focus-visible) {
    outline: 2px solid $c-blue-accent-dark;
    outline-offset: 2px;
  }
}

.paste-reply__radio {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.paste-reply__toggle {
  font-size: 0.92rem;
}
</style>
