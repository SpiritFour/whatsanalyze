<template>
  <div ref="root" class="coach" :class="{ 'coach--reply-only': replyOnly }">
    <template v-if="!replyOnly">
      <h3 class="coach__title">{{ t("toolsAi.coachTitle") }}</h3>
      <p class="coach__text">{{ t("toolsAi.coachText") }}</p>
    </template>

    <div v-if="!replyOnly" class="coach__kinds" role="radiogroup">
      <button
        v-for="option in kinds"
        :key="option"
        type="button"
        role="radio"
        class="chip"
        :class="{ 'chip--on': kind === option }"
        :aria-checked="kind === option"
        @click="pickKind(option)"
      >
        {{ t(`toolsAi.coach_${option}`) }}
      </button>
    </div>

    <div
      v-for="(turn, i) in replyOnly ? [] : turns"
      :key="i"
      class="coach__turn"
    >
      <p class="coach__bubble coach__bubble--me">{{ turn.shown }}</p>
      <div
        v-if="turn.support"
        class="coach__bubble coach__bubble--support"
        role="alert"
      >
        <!-- Someone under 18 and an adult: different help than a crisis -->
        <strong>{{ t(supportKey("coachSupportTitle", turn.safety)) }}</strong>
        <p>{{ t(supportKey("coachSupportText", turn.safety)) }}</p>
      </div>
      <template v-else-if="turn.answer">
        <!-- The answer, each citation a chip that opens the chat there -->
        <p
          class="coach__bubble"
          :class="{ 'coach__bubble--declined': turn.declined }"
        >
          <template v-for="(part, k) in partsOf(turn)" :key="k">
            <template v-if="part.text !== undefined">{{ part.text }}</template>
            <template v-else>
              <button
                v-for="id in part.cite"
                :key="id"
                type="button"
                class="coach__cite"
                :aria-label="citeLabel(id, true)"
                @click="openCitation(id)"
              >
                {{ citeLabel(id) }}
              </button>
            </template>
          </template>
        </p>
        <!-- How much of the chat went to the cloud for it, and what -->
        <p v-if="turn.read" class="coach__read mono-label">
          {{
            t("toolsAi.coachRead", {
              messages: turn.read.messages.toLocaleString(locale),
              conversations: turn.read.conversations.toLocaleString(locale),
            })
          }}
          <template v-if="sentFor.has(i)">
            ·
            <button
              type="button"
              class="coach__link"
              :aria-expanded="showing === i"
              @click="showing = showing === i ? null : i"
            >
              {{ t("toolsAi.coachSeeSent") }}
            </button>
          </template>
        </p>
        <div v-if="showing === i" class="coach__sent">
          <p>{{ t("toolsAi.coachSentNote") }}</p>
          <p class="mono-label">{{ t("toolsAi.coachSentQuestion") }}</p>
          <pre>{{ turn.sent }}</pre>
          <template v-if="sentFor.get(i)?.excerpts">
            <p class="mono-label">{{ t("toolsAi.coachSentExcerpts") }}</p>
            <pre>{{ sentFor.get(i)?.excerpts }}</pre>
          </template>
          <template v-if="sentFor.get(i)?.known?.length">
            <p class="mono-label">{{ t("toolsAi.coachSentKnown") }}</p>
            <pre>{{ sentFor.get(i)?.known?.join("\n") }}</pre>
          </template>
          <p class="mono-label">{{ t("toolsAi.coachSentSample") }}</p>
          <pre class="coach__sent-sample">{{ sentFor.get(i)?.sample }}</pre>
        </div>
      </template>
    </div>

    <!-- After the last free question: the AI says so, and how to go on -->
    <div v-if="nudge" class="coach__bubble coach__nudge">
      <strong>{{
        daily ? questionFirst.freeNote.value : t("toolsAi.coachNudgeTitle")
      }}</strong>
      <p>{{ t("toolsAi.coachNudgeText") }}</p>
      <NuxtLink
        :to="subscribeLink"
        class="coach__send coach__nudge-cta"
        @click="analyticsEcommerce.pricingCtaClick('coach')"
      >
        {{ t("toolsAi.coachNudgeButton") }}
      </NuxtLink>
    </div>

    <div v-if="thinking && !replyOnly" class="coach__thinking" role="status">
      <UiProgress />
      <p>{{ t("toolsAi.coachThinking") }}</p>
    </div>
    <p
      v-if="errorKey && errorKey !== 'coach_free_used'"
      class="coach__error"
      role="alert"
    >
      <AppIcon name="mdi-alert-circle-outline" size="18" />
      {{ t(`toolsAi.error_${errorKey}`) }}
    </p>

    <!-- "Play it through" without Ultra: what it is and where to get it,
         in place of the box -->
    <div
      v-if="playLocked"
      class="coach__bubble coach__nudge"
      data-testid="coach-play-gate"
    >
      <strong>{{ t("toolsAi.coachPlayGateTitle") }}</strong>
      <p>{{ t("toolsAi.coachPlayGateText") }}</p>
      <NuxtLink
        :to="subscribeLink"
        class="coach__send coach__nudge-cta"
        @click="analyticsTools.ctaClick('ai', 'subscribe', null, 'coach_play')"
      >
        {{ t("subscribePage.ultraCta") }}
      </NuxtLink>
    </div>
    <p v-else-if="kind === 'play'" class="coach__text">
      {{ t("toolsAi.coachPlayIntro") }}
    </p>

    <!-- Before the first question: who the reader is, and that the chat
         is theirs. Not for the sample: its answers were made in advance. -->
    <div
      v-if="!sample && !confirmed && !replyOnly && !playLocked && !waits"
      class="coach__gate"
    >
      <!-- Reply help between two people: the message picked below says it. -->
      <template v-if="needsMe && !(kind === 'reply' && people.length === 2)">
        <p class="coach__label">{{ t("toolsAi.coachWhoAmI") }}</p>
        <div v-if="people.length <= MAX_PEOPLE_CHIPS" class="coach__kinds">
          <button
            v-for="person in people"
            :key="person"
            type="button"
            class="chip"
            @click="emit('update:me', person)"
          >
            {{ person }}
          </button>
        </div>
        <select
          v-else
          class="coach__select"
          :aria-label="t('toolsAi.coachWhoAmI')"
          @change="pickMe"
        >
          <option value="" disabled selected>
            {{ t("toolsAi.coachWhoAmI") }}
          </option>
          <option v-for="person in people" :key="person" :value="person">
            {{ person }}
          </option>
        </select>
      </template>
      <label class="coach__check">
        <input v-model="partOf" type="checkbox" />
        <span>{{ t("toolsAi.coachPartOf") }}</span>
      </label>
      <p class="coach__hint">{{ t("toolsAi.coachGateHint") }}</p>
    </div>
    <!-- The sample chat: its answers were made in advance. The box below
         takes a question of the visitor's own, for their own chat -->
    <div v-if="sample" class="coach__suggestions">
      <p class="coach__text">{{ t("toolsAi.coachSampleIntro") }}</p>
      <button
        v-for="turn in sampleTurns"
        :key="turn.id"
        type="button"
        class="coach__suggestion"
        :disabled="thinking || asked.has(turn.id)"
        @click="askSample(turn)"
      >
        <span v-if="turn.kind === 'reply' && turn.me" class="mono-label">
          {{ t("toolsAi.coachSampleDraft", { name: turn.me }) }}
        </span>
        {{ turn.prompt }}
      </button>
    </div>
    <!-- What to ask: three that follow from the reading's question and one
         about a topic it found; fixed and translated, no model call -->
    <div
      v-if="!sample && kind === 'ask' && suggestions.length && !nudge"
      class="coach__suggestions"
    >
      <p class="coach__label">{{ t("toolsAi.coachSuggestions") }}</p>
      <div class="coach__kinds">
        <button
          v-for="suggestion in suggestions"
          :key="suggestion.id"
          type="button"
          class="chip coach__suggest"
          :disabled="thinking"
          @click="suggest(suggestion)"
        >
          {{ suggestion.text }}
        </button>
      </div>
    </div>
    <!-- What should I reply?: who the reader is, asked right after the
         upload (or guessed from the messages picked: with two people,
         whoever didn't send them). Change asks again. -->
    <p
      v-if="replyOnly && people.length > 1"
      class="coach__you"
      data-testid="coach-you-are"
    >
      <template v-if="outsider || me">
        <span v-if="outsider">{{ t("toolsAi.coachNotInChat") }}</span>
        <span v-else>
          {{ t("toolsAi.coachYouAre") }} <strong>{{ me }}</strong>
        </span>
        <button
          type="button"
          class="coach__link"
          data-testid="coach-change-me"
          @click="emit('change-me')"
        >
          {{ t("situationWhatToReply.chatChange") }}
        </button>
      </template>
      <button
        v-else
        type="button"
        class="coach__link"
        data-testid="coach-change-me"
        @click="emit('change-me')"
      >
        {{ t("toolsAi.coachWhoAmI") }}
      </button>
    </p>
    <!-- Reply help: the message(s) it answers. Opens at the newest, like the
         chat; older ones 50 at a time. With two people the pick also says
         who the reader is; a group says it first on the AI page. -->
    <div
      v-if="
        !sample &&
        !waits &&
        kind === 'reply' &&
        (replyOnly || me || people.length === 2)
      "
      class="coach__suggestions"
    >
      <p class="coach__label">{{ t("toolsAi.coachReplyTo") }}</p>
      <!-- A group with nothing picked for it (AiCoach preselect). -->
      <p
        v-if="replyOnly && people.length > 2 && !picked.length"
        class="coach__hint"
        data-testid="coach-pick-hint"
      >
        {{ t("toolsAi.coachPickHint") }}
      </p>
      <div
        ref="pickList"
        class="coach__pick-list"
        data-testid="coach-pick-list"
      >
        <button
          v-if="shownFrom > 0"
          type="button"
          class="coach__link coach__older"
          @click="showOlder"
        >
          {{ t("toolsAi.coachOlder") }}
        </button>
        <template v-for="row in replyChoices" :key="row.i">
          <p v-if="row.day" class="coach__day mono-label">{{ row.day }}</p>
          <button
            type="button"
            class="coach__suggestion coach__reply-to"
            :aria-pressed="picked.includes(row.i)"
            :disabled="row.mine"
            @click="pickReplyTo(row.i)"
          >
            <span class="mono-label">
              {{ row.author
              }}{{ row.mine ? ` · ${t("toolsAi.coachYou")}` : "" }}
            </span>
            <span class="coach__reply-text">{{ row.message }}</span>
          </button>
        </template>
      </div>
    </div>
    <form
      v-if="!playLocked && !waits"
      class="coach__form"
      @submit.prevent="send()"
    >
      <button
        v-if="replyOnly && !draftOpen"
        type="button"
        class="coach__link coach__draft-toggle"
        @click="draftOpen = true"
      >
        + {{ t("situationWhatToReply.pasteDraftToggle") }}
      </button>
      <textarea
        v-else
        ref="draftBox"
        v-model="draft"
        class="coach__input"
        rows="3"
        :maxlength="MAX_COACH_CHARS"
        :aria-label="placeholder"
        :placeholder="placeholder"
      />
      <button
        type="submit"
        class="coach__send"
        data-testid="coach-send"
        :disabled="
          thinking ||
          (replyOnly
            ? !pickedReply.length
            : !draft.trim() && !pickedReply.length) ||
          (!sample && !confirmed) ||
          !!nudge
        "
      >
        {{
          replyOnly
            ? t("situationWhatToReply.pasteButton")
            : t("toolsAi.coachSend")
        }}
      </button>
    </form>
    <div v-if="sample && ownNeeded" class="coach__own" role="status">
      <p>{{ t("toolsAi.sampleCustom") }}</p>
      <button type="button" class="coach__send" @click="emit('own-chat')">
        {{ t("toolsAi.sampleOwnChat") }}
      </button>
    </div>
    <!-- What should I reply?: the latest answer only, as the paste box
         shows it, so both modes look the same. -->
    <div v-if="replyOnly" ref="answerBox" class="coach__answer">
      <div
        v-if="lastTurn?.support && !thinking"
        class="coach__bubble coach__bubble--support"
        role="alert"
      >
        <strong>{{
          t(supportKey("coachSupportTitle", lastTurn.safety))
        }}</strong>
        <p>{{ t(supportKey("coachSupportText", lastTurn.safety)) }}</p>
      </div>
      <p
        v-else-if="lastTurn?.declined && !thinking"
        class="coach__bubble coach__bubble--declined"
      >
        {{ lastTurn.answer }}
      </p>
      <ReplyAnswer
        v-else-if="thinking || lastAnswer"
        :reply="thinking && !lastAnswer ? '' : (lastAnswer?.reply ?? '')"
        :why="lastAnswer?.why"
        :thinking="thinking"
        mode="chat"
        @again="send()"
        @copied="analyticsTools.replyChatCopy()"
        @copied-manual="analyticsTools.replyChatCopyManual()"
        @copy-failed="analyticsTools.replyChatCopyFailed()"
      />
    </div>
    <p v-if="!playLocked" class="coach__note mono-label">
      {{ note }}
    </p>

    <!-- A cited message where it stands in the chat -->
    <UiDialog v-model="viewing" width="560">
      <div v-if="cited" class="coach__chat">
        <div class="coach__chat-head">
          <h4>{{ t("toolsAi.coachChatTitle") }}</h4>
          <button type="button" class="coach__link" @click="viewing = false">
            {{ t("toolsAi.coachClose") }}
          </button>
        </div>
        <ChatPreview
          :html="cited.html"
          :css="cited.css"
          :focus="cited.focus"
          :label="t('toolsAi.coachChatTitle')"
        />
      </div>
    </UiDialog>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowReactive,
  shallowRef,
  watch,
} from "vue";
import ChatPreview from "~/components/tools/ChatPreview.vue";
import { chatViewCss, chatViewHtml } from "~/utils/pdf/chatView";
import { DEFAULT_CHAT_VIEW_OPTIONS } from "~/utils/pdf/chatStyles";
import { useSubscribeLink } from "~/composables/useSubscribeLink";
import type { ChatMessage } from "~/composables/useChatTool";
import { useLibrary } from "~/composables/useLibrary";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import { rememberLocalAiFailure } from "~/utils/library/device";
import { localErrorKey } from "~/utils/ai/localErrors";
import { analyticsEcommerce, analyticsTools } from "~/composables/useAnalytics";
import { useSubscriptionStore } from "~/stores/subscription";
import { participantMessages } from "~/utils/utils";
import { guessReplyTo } from "~/utils/ai/pasteReply";
import { useReplyFor } from "~/composables/useReplyFor";
import {
  buildDigest,
  knownFacts,
  idLines,
  readerText,
  fullPlaceholders,
  restoreNames,
  sample as sampleLines,
} from "~/utils/ai/digest";
import {
  buildCoachHistory,
  coachKinds,
  isUnchangedRewrite,
  needsSupport,
  splitWhy,
} from "~/utils/ai/coach";
import ReplyAnswer from "~/components/situations/what-to-reply/ReplyAnswer.vue";
import {
  checkedReply,
  citationSegments,
  idLine,
  messageIndex,
  sentIds,
} from "~/utils/ai/ask/citations";
import { factLines } from "~/utils/ai/ask/facts";
import { suggestionsFor } from "~/utils/ai/ask/suggestions";
import {
  createChatSearch,
  GLOBAL_ONLY,
  type AskResult,
  type ChatSearch,
} from "~/utils/ai/ask/chatSearch";
import { conversations } from "~/utils/ai/onDevice/facts";
import {
  coachLocally,
  localCoachChars,
  reportLocalFailure,
  type LocalModel,
} from "~/utils/ai/localModel";
import { coachInCloud, type CloudAllowance } from "~/utils/ai/cloudModel";
import { SAMPLE_COACH_MS, type SampleCoachTurn } from "~/utils/ai/sample";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  CLOUD_TRANSCRIPT_CHARS,
  MAX_BACKGROUND_CHARS,
  MAX_KNOWN_CHARS,
  MAX_KNOWN_FACT_CHARS,
  MAX_KNOWN_FACTS,
  MAX_COACH_CHARS,
  MAX_COACH_REPLY_CHARS,
  MAX_COACH_TURNS,
  PREVIEW_TRANSCRIPT_CHARS,
  coachOutcome,
  type AiLanguage,
  type CoachKind,
  type CoachTurn,
  type SafetyReason,
} from "~/functions/src/ai/insights";
import { onDeviceLanguage } from "~/utils/ai/languages";

/**
 * Follow-ups after an AI report: questions about the chat, or a draft reply
 * to make calmer and clearer. Runs where the report ran. Like the report,
 * the model only ever sees placeholders; real names come back on screen.
 */
const props = defineProps<{
  chat: ChatMessage[];
  mode: "local" | "cloud";
  language: AiLanguage;
  localModel: LocalModel | null;
  /** The reader's real name, if they said which participant they are. */
  me: string | null;
  /** The report's summary, with real names; anonymized before sending. */
  summary: string;
  /**
   * What the reader said the chat doesn't show, as typed for the report:
   * the coach is told the same, anonymized the same way.
   */
  background?: string;
  /**
   * What earlier readings of this saved chat found, with real names: sent
   * along with a cloud question, anonymized the same way.
   */
  known?: string[];
  /**
   * After a free cloud preview: no subscription, so each cloud reply is one
   * of the few free ones a visitor gets a day.
   */
  free?: boolean;
  /**
   * The sample chat's questions and drafts, answered in advance: offered to
   * try instead of the text box, and shown without asking the AI again.
   */
  sample?: SampleCoachTurn[] | null;
  /** Which kind is picked to start with: reply help, for "What should I reply?". */
  initialKind?: CoachKind;
  /**
   * Reply help alone, for What should I reply?: no title, kinds or "part
   * of this chat" box; the reader picks the message(s) and who they are,
   * and sees the latest suggestion the way the paste box shows it.
   */
  replyOnly?: boolean;
  /** With replyOnly: the reader said they aren't in the chat. */
  outsider?: boolean;
  /** With replyOnly: the message pasted before, picked in the chat if it's there. */
  pasted?: string;
  /** The preset the reading answered, for what to suggest asking next. */
  preset?: string | null;
  /** The reading's topics, real names in them: one makes a suggestion. */
  topics?: { title: string }[];
}>();
const emit = defineEmits<{
  allowance: [CloudAllowance];
  /** The reader said which participant they are, in the coach. */
  "update:me": [string];
  /** With replyOnly: the reader wants to say again who they are. */
  "change-me": [];
  /** A question of the visitor's own, typed on the sample: their chat next. */
  "own-chat": [];
}>();

const { t, locale } = useI18n();
const subscriptionStore = useSubscriptionStore();
const subscribeLink = useSubscribeLink();

/** Everyone who wrote, most active first, for "Which one is you?". */
const people = computed(() => {
  const counts = new Map<string, number>();
  for (const m of participantMessages(props.chat) as ChatMessage[]) {
    counts.set(m.author, (counts.get(m.author) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
});
/** A big group gets a list to pick from instead of a wall of chips. */
const MAX_PEOPLE_CHIPS = 8;

/**
 * Before the first question, the reader says which participant they are and
 * that the chat is theirs. Without "me", reply help guesses whose side a
 * draft is from (it guessed wrong in testing) and answers can't say "you".
 * The coach is for people's own chats: one that isn't theirs is something
 * it declines (insights.ts), and asking up front says so before anything is
 * sent. A conversation already going was confirmed when it started.
 */
const needsMe = computed(() => !props.me && people.value.length > 1);
const partOf = ref(false);
/** What should I reply?: the reader said they aren't in the chat. */
const outsider = computed(() => !!props.outsider);
// What should I reply? asks no "part of this chat": it lets the reader say
// they aren't, and the prompt allows that for reply help (insights.ts).
const confirmed = computed(() =>
  props.replyOnly
    ? !needsMe.value || outsider.value
    : turns.value.length > 0 || (partOf.value && !needsMe.value),
);
const mine = (i: number) =>
  !outsider.value && anonymized.value.sources[i].author === props.me;

/** Messages offered to reply to, newest last; older ones on request. */
const PICK_PAGE = 50;
const pages = ref(1);
const shownFrom = computed(() =>
  Math.max(0, anonymized.value.sources.length - PICK_PAGE * pages.value),
);
const replyChoices = computed(() => {
  const { sources } = anonymized.value;
  const day = (i: number) =>
    new Date(sources[i].date).toLocaleDateString(locale.value, {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const rows = [];
  for (let i = shownFrom.value; i < sources.length; i++) {
    rows.push({
      i,
      author: sources[i].author,
      message: sources[i].message,
      mine: mine(i),
      // A date line where the day changes, as in the chat.
      day: i === shownFrom.value || day(i) !== day(i - 1) ? day(i) : "",
    });
  }
  return rows;
});
const pickList = ref<HTMLElement | null>(null);
// Opens at the newest message, like the chat.
onMounted(() => {
  if (pickList.value) pickList.value.scrollTop = pickList.value.scrollHeight;
  if (props.replyOnly) void preselect();
});
/**
 * What should I reply?: the message to answer, picked already (the pasted
 * one, else the newest not the reader's), so the reply is one tap away. In
 * a group or with no "me" it can be wrong: an ordinary pick, easy to undo.
 */
async function preselect() {
  const { sources } = anonymized.value;
  // A group's newest message is a guess too far: people sent the reply to
  // the wrong one without noticing. There they tap it themselves.
  const i = guessReplyTo(
    sources,
    props.pasted,
    mine,
    people.value.length === 2,
  );
  if (i < 0) return;
  // As a tap: with two people, it says who the reader is too.
  picked.value = [];
  pickReplyTo(i);
  pages.value = Math.max(
    pages.value,
    Math.ceil((sources.length - i) / PICK_PAGE),
  );
  await nextTick();
  const list = pickList.value;
  const row = list?.querySelector<HTMLElement>("[aria-pressed=true]");
  if (list && row) {
    list.scrollTop = row.offsetTop - (list.clientHeight - row.offsetHeight) / 2;
  }
}
/** 50 older ones above, keeping what was on screen in place. */
async function showOlder() {
  const list = pickList.value;
  const before = list?.scrollHeight ?? 0;
  pages.value++;
  await nextTick();
  if (list) list.scrollTop += list.scrollHeight - before;
}

/** The messages picked to answer, in chat order. */
const picked = ref<number[]>([]);
const pickedReply = computed(() =>
  kind.value === "reply" ? picked.value : [],
);
function pickReplyTo(i: number) {
  picked.value = picked.value.includes(i)
    ? picked.value.filter((k) => k !== i)
    : [...picked.value, i].sort((a, b) => a - b);
  // Two people: whoever sent them, the reader is the other one.
  const from = new Set(
    picked.value.map((k) => anonymized.value.sources[k].author),
  );
  const [sender] = from;
  const other = people.value.find((person) => person !== sender);
  if (
    !outsider.value &&
    people.value.length === 2 &&
    from.size === 1 &&
    other &&
    props.me !== other
  ) {
    emit("update:me", other);
  }
}
// The reader said who they are: not their own message to answer.
watch(
  () => props.me,
  () => {
    picked.value = picked.value.filter((i) => !mine(i));
    if (props.replyOnly && !picked.value.length) void preselect();
  },
);
const placeholder = computed(() =>
  pickedReply.value.length
    ? t("situationWhatToReply.pasteDraftLabel")
    : t(`toolsAi.coachPlaceholder_${kind.value}`),
);

function pickMe(event: Event) {
  const name = (event.target as HTMLSelectElement).value;
  if (name) emit("update:me", name);
}

const answerBox = ref<HTMLElement | null>(null);
function earlierReplies(shown: string) {
  const earlier = turns.value
    .filter((turn) => turn.shown === shown && turn.reply && !turn.declined)
    .map((turn) => (splitWhy(turn.reply!) as { reply: string }).reply)
    .slice(-3);
  return earlier.length ? earlier : undefined;
}
const replyFor = useReplyFor();
/** What should I reply?: the latest suggestion, split from its "Why:". */
const lastTurn = computed(() => turns.value.at(-1));
const lastAnswer = computed(() => {
  const turn = lastTurn.value;
  return turn?.answer && !turn.declined && !turn.support
    ? (splitWhy(turn.answer) as { reply: string; why: string })
    : null;
});

/** Translation keys: someone under 18 gets their own support text. */
const supportKey = (key: string, reason?: SafetyReason | null) =>
  `toolsAi.${key}${reason === "minor" ? "_minor" : ""}`;

/** Free replies left today, once the first free reply has said. */
const freeLeft = ref<number | null>(null);
/** Play-throughs left today, once the first one has said. */
const playsLeft = ref<number | null>(null);
/**
 * "Question first": an answer here is one of the free answers too, one a day
 * and three in total (utils/questionFirst.js).
 */
const questionFirst = useQuestionFirst();
const daily = computed(
  () =>
    questionFirst.on.value &&
    props.mode === "cloud" &&
    !!props.free &&
    !props.replyOnly,
);
const note = computed(() => {
  if (props.sample) return t("toolsAi.coachNoteSample");
  // Nothing can be sent: the nudge above says when again.
  if (waits.value) return "";
  if (props.mode !== "cloud") return t("toolsAi.coachNoteLocal");
  let cloud = !props.free
    ? t("toolsAi.coachNoteCloud")
    : freeLeft.value === null
      ? t("toolsAi.coachNoteFree")
      : t("toolsAi.coachNoteFreeLeft", { n: freeLeft.value });
  if (kind.value === "play") {
    cloud =
      playsLeft.value === null
        ? t("toolsAi.coachNotePlay")
        : t("toolsAi.coachNotePlayLeft", { n: playsLeft.value });
  } else if (daily.value) cloud = questionFirst.askNote.value;
  // Said before a question goes: earlier findings are sent along with it.
  return props.known?.length
    ? `${cloud} ${t("toolsAi.cloudConsentKnown")}`
    : cloud;
});

const { coachPlay } = useRuntimeConfig().public;
const kinds = computed(
  () =>
    coachKinds({
      coachPlay,
      mode: props.mode,
      sample: !!props.sample,
    }) as CoachKind[],
);
const kind = ref<CoachKind>(props.initialKind ?? "ask");
/**
 * The function said the subscription isn't Ultra. The browser only has the
 * plan from the last login, and the function looks it up each time.
 */
const notUltra = ref(false);
/** "Play it through" is picked by someone who doesn't have Ultra. */
const playLocked = computed(
  () =>
    kind.value === "play" &&
    (notUltra.value ||
      !subscriptionStore.isSubscriptionValid ||
      !subscriptionStore.isUltra),
);
let playOpened = false;
function pickKind(option: CoachKind) {
  // A play-through's errors are about its own limits: gone with it.
  if (kind.value === "play") errorKey.value = null;
  kind.value = option;
  if (option !== "play" || playOpened) return;
  playOpened = true;
  analyticsTools.aiCoachPlayOpen(playLocked.value ? "gate" : "open");
}
const draft = ref("");
/** What should I reply?: the draft box opens on "I already have a draft". */
const draftOpen = ref(false);
const thinking = ref(false);
/** They typed a question of their own on the sample, which can't answer it. */
const ownNeeded = ref(false);
const errorKey = ref<string | null>(null);

interface Turn {
  shown: string;
  /** What the model saw and said, in placeholders, for the next turn. */
  sent: string;
  reply?: string;
  answer?: string;
  support?: boolean;
  /** Why the model handed over, when it said. */
  safety?: SafetyReason | null;
  /** The model declined (insights.ts DECLINE_REASONS); its words say why. */
  declined?: string;
  /** Message IDs the answer cites, all of them sent with it. */
  cited?: string[];
  /** How much of the chat the cloud read for it. */
  read?: AskResult["read"];
}
const turns = ref<Turn[]>([]);

let unmounted = false;
onBeforeUnmount(() => {
  unmounted = true;
});

// A saved chat keeps the conversation that goes with each reading, so it is
// still here after a reload or on the next visit.
const library = useLibrary();
onMounted(async () => {
  if (props.replyOnly) return;
  const kept = await library.coachTurns(props.chat, props.summary);
  if (!unmounted && kept?.length && !turns.value.length) {
    turns.value = kept as Turn[];
  }
});
// What should I reply? starts fresh: an old suggestion isn't an answer.
const keepTurns = () =>
  props.replyOnly ||
  void library.keepCoachTurns(props.chat, props.summary, turns.value);

// Built once per chat: the same excerpts and placeholders every turn, so
// the cloud's prompt cache applies from the second turn on.
const anonymized = computed(() =>
  buildDigest(
    props.chat,
    props.mode === "cloud"
      ? props.free
        ? PREVIEW_TRANSCRIPT_CHARS
        : CLOUD_TRANSCRIPT_CHARS
      : localCoachChars(props.localModel!),
  ),
);

/**
 * Of the budget, what a question's own excerpts may take; the even sample
 * gets the rest. Fixed rather than "what's left", so the sample is the same
 * every turn and the cloud's prompt cache keeps applying.
 */
const EXCERPT_SHARE = 0.2;

/**
 * What the cloud reads for every question: the whole chat when it fits the
 * budget, else the same even sample as the report, each line starting with
 * its message ID so answers can cite it. `reserve` is what's left for the
 * question's own excerpts.
 */
const cloudPlan = computed(() => {
  if (props.mode !== "cloud") return null;
  const budget = props.free ? PREVIEW_TRANSCRIPT_CHARS : CLOUD_TRANSCRIPT_CHARS;
  const lines = idLines(anonymized.value.messages);
  const size = lines.reduce((n, line) => n + line.length + 1, 0);
  const whole = size <= budget;
  const transcript = sampleLines(
    lines,
    whole ? budget : Math.floor(budget * (1 - EXCERPT_SHARE)),
  );
  const inSample = [...sentIds(transcript)].map(messageIndex);
  const convs = conversations(anonymized.value.messages);
  const talks = new Set<number>();
  let c = 0;
  for (const i of inSample) {
    while (c < convs.length - 1 && convs[c].end <= i) c++;
    talks.add(c);
  }
  return {
    transcript,
    inSample,
    whole,
    reserve: whole ? 0 : budget - transcript.length,
    read: { messages: inSample.length, conversations: talks.size },
  };
});

/** Counted over every message, sent with every question (utils/ai/ask/facts.js). */
const facts = computed(() => {
  if (props.mode !== "cloud") return undefined;
  const { digest, messages, counts } = anonymized.value;
  return (
    factLines(
      messages,
      digest.participants.map((p) => p.alias),
      counts,
    ) || undefined
  );
});

/**
 * The on-device search, in a worker: started with the coach, so the index
 * is ready by the first question. Only for a chat bigger than the budget;
 * a smaller one is sent whole.
 */
let search: ChatSearch | null = null;
onMounted(() => {
  const plan = cloudPlan.value;
  if (!plan || plan.whole) return;
  search = createChatSearch(
    anonymized.value.messages,
    plan.inSample,
    plan.read,
  );
});
onBeforeUnmount(() => search?.dispose());

/**
 * What was sent for a turn this visit, by its place in `turns` (turns are
 * only ever added), for "see what was sent". Not kept with the chat.
 */
const sentFor = shallowReactive(
  new Map<number, { sample: string; excerpts: string; known?: string[] }>(),
);
const showing = ref<number | null>(null);

/** Suggested questions, translated, topic filled in. */
const suggestions = computed(() =>
  suggestionsFor(props.preset, props.topics ?? [])
    .map((s) => ({
      ...s,
      text: t(s.key, { topic: s.topic ?? "" }),
    }))
    .filter((s) => !turns.value.some((turn) => turn.shown === s.text)),
);

/** A suggestion asks straight away, once the reader said who they are. */
function suggest(suggestion: { id: string; text: string }) {
  analyticsTools.aiCoachSuggestionClick(props.mode, suggestion.id);
  draft.value = suggestion.text;
  if (confirmed.value) void send();
}

/**
 * The free questions are used up for today: the AI says so, with Pro. Not
 * under a play-through, which is never one of them.
 */
const nudge = computed(
  () =>
    props.mode === "cloud" &&
    !!props.free &&
    (freeLeft.value === 0 ||
      (daily.value && questionFirst.free.value !== "free")) &&
    kind.value !== "play",
);

/** "Question first" and none free now: nothing to type that can't be sent. */
const waits = computed(() => daily.value && nudge.value);

/**
 * An answer in parts: text with names back, and the citations between it.
 * An answer kept from before citations, or from the device, is one text.
 */
function partsOf(turn: Turn): { text?: string; cite?: string[] }[] {
  if (!turn.reply || !turn.cited?.length) return [{ text: turn.answer }];
  const { names } = anonymized.value;
  return citationSegments(turn.reply, new Set(turn.cited)).segments.map(
    (part) =>
      "text" in part
        ? { text: restoreNames(part.text, names) as string }
        : { cite: part.cite },
  );
}

/** A citation's chip: who wrote it and when ("Anna · 12 Mar 2024"). */
function citeLabel(id: string, long = false) {
  const source = anonymized.value.sources[messageIndex(id)];
  if (!source) return id;
  const date = new Date(source.date).toLocaleDateString(locale.value, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const name = long ? source.author : source.author.split(/\s+/)[0];
  return long ? t("toolsAi.coachCite", { name, date }) : `${name} · ${date}`;
}

/** Messages shown either side of a cited one. */
const AROUND = 20;
const viewing = ref(false);
const cited = shallowRef<{ html: string; css: string; focus: number } | null>(
  null,
);

/**
 * Open the chat view at a cited message, the way the PDF tool draws it.
 * The reading's quotes open it too (the page calls this), counted there.
 */
function openCitation(id: string, fromReading = false) {
  const source = anonymized.value.sources[messageIndex(id)];
  const at = source ? props.chat.indexOf(source) : -1;
  if (at < 0) return;
  if (!fromReading) analyticsTools.aiCoachCitationOpen(props.mode);
  const from = Math.max(0, at - AROUND);
  const shown = props.chat.slice(from, at + AROUND + 1);
  const options = {
    ...DEFAULT_CHAT_VIEW_OPTIONS,
    me: props.me ?? "",
    showNames: people.value.length > 2,
  };
  const palette = ["#1f7a6d", "#7c3aed", "#b45309", "#0369a1", "#be185d"];
  const colors = Object.fromEntries(
    people.value.map((name, k) => [name, palette[k % palette.length]]),
  );
  const messages = shown.map((m) => ({
    author: m.author ?? "",
    message: String(m.message ?? ""),
    date: m.date,
    isSystem: !m.author,
  }));
  cited.value = {
    html: chatViewHtml(
      {
        title: "",
        labels: { subtitle: "", notice: "" },
        messages,
        colors,
        locale: locale.value,
      },
      options,
      new Map(),
      { header: false },
    ),
    css: chatViewCss(options, "screen"),
    // Bubbles only: system lines get no .cv-msg.
    focus: messages.slice(0, at - from).filter((m) => !m.isSystem).length,
  };
  viewing.value = true;
}

const root = ref<HTMLElement | null>(null);
const draftBox = ref<HTMLTextAreaElement | null>(null);
/**
 * A reading's "Ask the coach": its question in the box, the coach in view.
 * The sample has no box: its question is one answered in advance.
 */
function prefill(text: string) {
  pickKind("ask");
  if (props.sample) {
    const turn = props.sample.find((t) => t.prompt === text);
    if (turn && !asked.value.has(turn.id)) void askSample(turn);
  } else {
    draft.value = text.slice(0, MAX_COACH_CHARS);
  }
  void nextTick(() => {
    root.value?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (!props.sample) draftBox.value?.focus({ preventScroll: true });
  });
}
defineExpose({ openCitation, prefill });

/** The sample's suggestions for the kind picked, and which were tried. */
const sampleTurns = computed(
  () => props.sample?.filter((turn) => turn.kind === kind.value) ?? [],
);
const asked = ref(new Set<string>());

/** A sample suggestion: asked, a moment to think, its answer. */
async function askSample(turn: SampleCoachTurn) {
  if (thinking.value) return;
  errorKey.value = null;
  analyticsTools.aiCoachMessage(
    props.mode === "local" ? "sample_local" : "sample",
    turn.kind,
    false,
  );
  asked.value.add(turn.id);
  const index = turns.value.push({ shown: turn.prompt, sent: "" }) - 1;
  thinking.value = true;
  await new Promise((resolve) => setTimeout(resolve, SAMPLE_COACH_MS));
  thinking.value = false;
  turns.value[index].answer = turn.reply;
}

/**
 * The picked messages as the transcript has them; when they don't all fit,
 * the newest ones, which the reply answers first.
 */
function replyLines(messages: unknown[], picked: number[]) {
  const lines: string[] = [];
  let size = 0;
  for (const i of [...picked].reverse()) {
    const line = idLine(messages[i], i).slice(0, MAX_COACH_CHARS);
    size += line.length + 1;
    if (lines.length && size > MAX_COACH_CHARS + 1) break;
    lines.unshift(line);
  }
  return lines.join("\n");
}

async function send() {
  const text = draft.value.trim();
  // As picked now: another can be picked while this one is on its way.
  const sentKind = kind.value;
  const picked = pickedReply.value;
  if (
    (!text && !picked.length) ||
    thinking.value ||
    (!props.sample && !confirmed.value) ||
    nudge.value ||
    playLocked.value
  )
    return;
  errorKey.value = null;
  if (props.sample && !needsSupport(text)) {
    ownNeeded.value = true;
    return;
  }
  analyticsTools.aiCoachMessage(
    props.sample ? "sample" : props.mode,
    sentKind as Exclude<CoachKind, "paste">,
    !!props.background?.trim(),
  );

  if (needsSupport(text)) {
    turns.value.push({
      shown: text,
      sent: "",
      support: true,
    });
    keepTurns();
    draft.value = "";
    analyticsTools.aiCoachSafety("keywords", "self_harm");
    return;
  }

  const { digest, names, anonymize, messages, sources } = anonymized.value;
  // No draft with a picked message: "" asks for a reply (insights.ts).
  const sent = text ? readerText(anonymize, text, MAX_COACH_CHARS) : "";
  if (text && !sent) return;
  const shown = [
    ...picked.map((i) => `↩ ${sources[i].author}: ${sources[i].message}`),
    text,
  ]
    .filter(Boolean)
    .join("\n\n");
  const turn: Turn = { shown, sent: sent ?? "" };
  // Earlier exchanges that got an answer; a support handover is left out.
  const history: CoachTurn[] = buildCoachHistory(
    turns.value,
    turn.sent,
    MAX_COACH_TURNS,
  ) as CoachTurn[];
  const options = {
    me: outsider.value
      ? undefined
      : Object.keys(names).find((alias) => names[alias] === props.me),
    outsider: outsider.value || undefined,
    context: readerText(anonymize, props.summary, MAX_COACH_REPLY_CHARS),
    background: readerText(anonymize, props.background, MAX_BACKGROUND_CHARS),
    replyTo: picked.length ? replyLines(messages, picked) : undefined,
    // What should I reply?: who it's from, if the reader said.
    for: (props.replyOnly && replyFor.value) || undefined,
    // "Another version": the replies to this same input, to differ from
    // (in placeholders, as the model wrote them).
    previous: props.replyOnly ? earlierReplies(shown) : undefined,
  };

  thinking.value = true;
  let found: AskResult | null = null;
  let sentNow: { sample: string; excerpts: string; known?: string[] } | null =
    null;
  try {
    let reply: string;
    let sent = new Set<string>();
    if (props.mode === "cloud") {
      const plan = cloudPlan.value!;
      const transcript = plan.transcript;
      // Global or specific, and the conversations a specific one is about.
      found = plan.whole
        ? GLOBAL_ONLY(plan.read, "whole")
        : await (search?.ask(turn.sent, plan.reserve) ??
            GLOBAL_ONLY(plan.read));
      const excerpts = found.excerpts || undefined;
      sent = sentIds(transcript, excerpts);
      turn.read = found.read;
      // shortcut: cloud only, like the reading (the on-device model's
      // context has no room for them).
      const known = knownFacts(anonymize, props.known, {
        count: MAX_KNOWN_FACTS,
        chars: MAX_KNOWN_FACT_CHARS,
        total: MAX_KNOWN_CHARS,
      });
      const cloud = await coachInCloud(
        useNuxtApp().$functions,
        // An Ultra subscriber looking back at a free preview: a play-through
        // is theirs there too.
        props.free && sentKind !== "play"
          ? null
          : {
              email: subscriptionStore.getEmail!,
              subscriptionId: subscriptionStore.getSubscriptionId!,
            },
        {
          digest: { ...digest, transcript },
          language: props.language,
          kind: sentKind,
          history,
          cite: true,
          facts: facts.value,
          excerpts,
          known,
          ...options,
        },
      );
      // Before it is cut at its citations, and goes back with the next turn.
      reply = questionFirst.on.value
        ? fullPlaceholders(cloud.reply, names, props.language)
        : cloud.reply;
      sentNow = { sample: transcript, excerpts: excerpts ?? "", known };
      if (cloud.free) freeLeft.value = cloud.allowance.remaining;
      else emit("allowance", cloud.allowance);
      if (cloud.playsLeft !== undefined) playsLeft.value = cloud.playsLeft;
    } else {
      reply = await coachLocally(
        props.localModel!,
        digest,
        onDeviceLanguage(props.language) as AiLanguage,
        sentKind,
        history,
        options,
        () => {},
      );
      // The small model can hand the draft back word for word and explain a
      // change it never made: say so, and keep the draft to try again.
      if (
        sentKind === "reply" &&
        coachOutcome(reply).kind === "answer" &&
        isUnchangedRewrite(reply, turn.sent)
      ) {
        errorKey.value = "coach_local_unchanged";
        analyticsTools.error("ai", "coach_local:unchanged");
        return;
      }
    }
    const outcome = coachOutcome(reply);
    let dropped = 0;
    if (outcome.kind === "safety") {
      turn.support = true;
      turn.safety = outcome.reason;
      analyticsTools.aiCoachSafety("model", outcome.reason);
    } else {
      // Only citations of messages that were sent stay: on screen as chips,
      // and in the next turn's history.
      const checked = citationSegments(outcome.text, sent);
      dropped = checked.dropped;
      turn.reply = checkedReply(outcome.text, sent).slice(
        0,
        MAX_COACH_REPLY_CHARS,
      );
      turn.cited = checked.cited;
      turn.answer = restoreNames(
        checked.segments.map((s) => ("text" in s ? s.text : "")).join(""),
        names,
      );
      if (outcome.kind === "decline") turn.declined = outcome.reason ?? "other";
    }
    if (props.replyOnly) {
      analyticsTools.replyChatShown(outcome.kind);
      // For the hub: that reply help was given, not what it said.
      if (!turn.support && !turn.declined) {
        void library.recordActivity(props.chat, "reply");
      }
    }
    analyticsTools.aiCoachAnswer({
      mode: props.mode,
      outcome: outcome.kind,
      scope: found?.scope ?? "local",
      read: found?.read.messages ?? 0,
      cited: turn.cited?.length ?? 0,
      dropped,
    });
    if (daily.value && sentKind !== "play" && outcome.kind === "answer")
      questionFirst.countFree();
    const at = turns.value.push(turn) - 1;
    if (sentNow) sentFor.set(at, sentNow);
    keepTurns();
    // What should I reply? keeps the draft for "Another version".
    if (!props.replyOnly) draft.value = "";
    // On a phone the reply lands below the fold, as in the paste box.
    else {
      await nextTick();
      answerBox.value?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  } catch (err: any) {
    const message = String(err?.message ?? "unknown");
    // The page went mid-reply and stopped the model: abandoned, not failed.
    if (unmounted || message === "stopped") return;
    const known = [
      "not_subscribed",
      "daily_limit",
      "coach_free_used",
      "preview_cap",
      "play_daily_limit",
      "play_cap",
    ];
    const code = callableErrorCode(message);
    // The box makes way for what Ultra is; what they wrote stays in it.
    if (code === "ultra_only") notUltra.value = true;
    else errorKey.value = known.includes(code) ? code : props.mode;
    if (code === "coach_free_used") {
      freeLeft.value = 0;
      if (daily.value) questionFirst.countFree(0);
    }
    if (code === "play_daily_limit") playsLeft.value = 0;
    analyticsTools.error("ai", `coach_${props.mode}:${message}`);
    if (props.mode === "local") {
      reportLocalFailure(message, props.localModel?.id, "coach");
      rememberLocalAiFailure({
        reason: localErrorKey(message),
        model: props.localModel?.id,
        phase: "coach",
      });
    }
  } finally {
    thinking.value = false;
  }
}
</script>

<style scoped lang="scss">
.coach {
  text-align: start;
  display: grid;
  gap: 0.8rem;
  margin-top: 1.5rem;
  color: #1d1d1f;

  &__title {
    font-size: 1.2rem;
    font-weight: 700;
  }

  &__kinds {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__turn {
    display: grid;
    gap: 0.5rem;
  }

  &__bubble {
    background: #fff;
    border-radius: 16px;
    padding: 0.9rem 1.1rem;
    box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    max-width: 90%;

    &--me {
      justify-self: end;
      background: #e7f6f2;
    }

    &--declined {
      background: #f5f5f7;
    }

    &--support {
      border-inline-start: 4px solid #b45309;

      p {
        margin-top: 0.4rem;
      }
    }
  }

  &__thinking p,
  &__note {
    font-size: 0.85rem;
    color: rgba(29, 29, 31, 0.65);
  }

  &__hint {
    font-size: 0.9rem;
    color: #b45309;
  }

  &__cite {
    display: inline-block;
    margin: 0 0.15rem;
    padding: 0.05rem 0.5rem;
    border-radius: 100px;
    background: #e7f6f2;
    color: #1f7a6d;
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap;
    vertical-align: baseline;

    &:hover,
    &:focus-visible {
      background: #c9ece3;
    }
  }

  &__read {
    font-size: 0.8rem;
    color: rgba(29, 29, 31, 0.6);
    margin-top: -0.3rem;
  }

  &__link {
    color: #1f7a6d;
    text-decoration: underline;
    font: inherit;
  }

  &__sent {
    display: grid;
    gap: 0.4rem;
    font-size: 0.85rem;
    padding: 0.8rem 1rem;
    border-radius: 12px;
    background: #f5f5f7;

    pre {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      max-height: 14rem;
      overflow-y: auto;
      font-size: 0.75rem;
    }
  }

  &__nudge {
    display: grid;
    gap: 0.5rem;
    border-inline-start: 4px solid #21a68d;
  }

  &__nudge-cta {
    text-decoration: none;
  }

  &__suggest {
    text-align: start;
  }

  &__chat {
    background: #fff;
    border-radius: 16px;
    padding: 1rem;
    display: grid;
    gap: 0.6rem;
  }

  &__chat-head {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h4 {
      font-weight: 700;
    }
  }

  &__gate {
    display: grid;
    gap: 0.6rem;
    padding: 0.9rem 1.1rem;
    border-radius: 16px;
    background: #f5f5f7;
  }

  &__label {
    font-weight: 600;
  }

  &__select {
    border: 1px solid rgba(29, 29, 31, 0.2);
    border-radius: 12px;
    padding: 0.6rem 0.8rem;
    background: #fff;
    color: #1d1d1f;
  }

  &__check {
    display: flex;
    gap: 0.5rem;
    align-items: center;
    cursor: pointer;

    input {
      width: 1.1rem;
      height: 1.1rem;
      accent-color: #21a68d;
    }
  }

  &__error {
    color: #b91c1c;
  }

  &__reply-to[aria-pressed="true"] {
    border-color: #21a68d;
    box-shadow: 0 0 0 1px #21a68d;
    background: #e7f6f2;
  }

  // The reader's own messages: there for context, not to pick.
  &__reply-to:disabled {
    opacity: 0.7;
    background: #f5f5f7;
  }

  &__reply-text {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__hint {
    margin-top: -0.3rem;
    font-size: 0.9rem;
    color: rgba(29, 29, 31, 0.65);
  }

  // Nothing in it before the first reply: no gap for it.
  &__answer:empty {
    display: none;
  }

  &__pick-list {
    // The rows' offsetTop, for scrolling to the one picked.
    position: relative;
    display: grid;
    gap: 0.4rem;
    max-height: min(22rem, 55vh);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 0.5rem;
    border-radius: 16px;
    background: #f5f5f7;
  }

  &__older {
    justify-self: center;
    font-size: 0.85rem;
  }

  &__day {
    justify-self: center;
    margin-top: 0.3rem;
    font-size: 0.72rem;
    color: rgba(29, 29, 31, 0.55);
  }

  &__you {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.6rem;
  }

  &__draft-toggle {
    justify-self: start;
    font-size: 0.92rem;
    font-weight: 600;
    text-decoration: none;
  }

  &--reply-only {
    margin-top: 0;

    // The paste box's button (PasteReply.vue): the same action.
    .coach__send {
      justify-self: center;
      min-width: min(100%, 15rem);
      padding: 0.9em 2.2em;
      background: #21a68d;
      font-size: 1.05rem;
      font-weight: 700;
      box-shadow: 0 8px 24px rgba(33, 166, 141, 0.35);
    }
  }

  &__own,
  &__form,
  &__suggestions {
    display: grid;
    gap: 0.6rem;
  }

  &__suggestion {
    display: grid;
    gap: 0.2rem;
    text-align: start;
    border: 1px solid rgba(29, 29, 31, 0.18);
    border-radius: 14px;
    padding: 0.7rem 0.9rem;
    background: #fff;
    color: #1d1d1f;

    &:disabled {
      opacity: 0.5;
    }
  }

  &__input {
    width: 100%;
    border: 1px solid rgba(29, 29, 31, 0.2);
    border-radius: 12px;
    padding: 0.7rem 0.9rem;
    font: inherit;
    color: #1d1d1f;
    background: #fff;
  }

  &__send {
    justify-self: start;
    background: #1d1d1f;
    color: #fff;
    font-weight: 600;
    border-radius: 100px;
    padding: 0.8rem 1.4rem;

    &:disabled {
      opacity: 0.5;
    }
  }
}

.chip {
  border: 1px solid rgba(29, 29, 31, 0.18);
  border-radius: 100px;
  padding: 0.45rem 0.9rem;
  font-size: 0.9rem;
  color: #1d1d1f;
  background: #fff;

  &--on {
    background: #1d1d1f;
    border-color: #1d1d1f;
    color: #fff;
  }
}
</style>
