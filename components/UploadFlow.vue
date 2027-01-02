<template>
  <!-- The way to a chat file behind "Analyze your chat now" in the upload box: which app,
       how to export from it, then the upload itself (with the sample). Full
       screen on a phone, a dialog on bigger screens. Every step is shown,
       never skipped, and the apps always in the order they are used in the
       visitor's country. -->
  <UiFlowSheet
    ref="panel"
    data-testid="upload-flow"
    :labelledby="titleId"
    :close-label="t('uploadFlow.close')"
    close-testid="upload-flow-close"
    @close="close"
  >
    <template #bar>
      <button
        type="button"
        class="upload-flow__icon"
        :aria-label="t('uploadFlow.back')"
        :disabled="position === 1"
        @click="back"
      >
        <AppIcon name="mdi-arrow-left" size="22" />
      </button>
      <div
        class="upload-flow__progress"
        role="progressbar"
        :aria-valuenow="position"
        aria-valuemin="1"
        :aria-valuemax="order.length"
      >
        <span :style="{ width: `${(position / order.length) * 100}%` }"></span>
      </div>
      <span class="upload-flow__count">{{
        t("uploadFlow.progress", { step: position, total: order.length })
      }}</span>
      <button
        v-if="step > WHAT && step < STEPS"
        type="button"
        class="upload-flow__skip"
        data-testid="upload-flow-skip"
        @click="skipToUpload"
      >
        {{ t("uploadFlow.skip") }}
      </button>
    </template>

    <!-- A file that didn't open, said where the next try happens -->
    <p
      v-if="error"
      class="upload-flow__error"
      role="alert"
      data-testid="upload-flow-error"
    >
      <AppIcon name="mdi-alert-circle-outline" color="#dd2c00" size="18" />
      <span>{{ error }}</span>
    </p>

    <!-- Question first (utils/questionFirst.js): who the chat is with -->
    <template v-if="step === WHO">
      <div class="upload-flow__body" data-testid="ask-who">
        <h2 :id="titleId" class="upload-flow__title">
          {{ t("questionFirst.whoTitle") }}
        </h2>
        <p class="upload-flow__text">{{ t("questionFirst.whoText") }}</p>
        <ul class="upload-flow__apps">
          <li v-for="one in RELATIONSHIPS" :key="one.id">
            <button
              type="button"
              class="upload-flow__app"
              @click="pickWho(one)"
            >
              <span class="upload-flow__app-name">{{
                t(`questionFirst.who_${one.id}`)
              }}</span>
              <AppIcon
                name="mdi-chevron-right"
                size="22"
                class="upload-flow__chevron"
              />
            </button>
            <input
              v-if="one.id === OTHER && who?.id === OTHER"
              ref="otherField"
              v-model="other"
              type="text"
              class="upload-flow__typed"
              data-testid="ask-who-other"
              :maxlength="MAX_OTHER_CHARS"
              :aria-label="t('questionFirst.otherLabel')"
              :placeholder="t('questionFirst.otherLabel')"
              @keyup.enter="go(WHAT)"
            />
          </li>
        </ul>
      </div>
      <footer v-if="who?.id === OTHER" class="upload-flow__foot">
        <button
          type="button"
          class="upload-flow__primary"
          data-testid="ask-who-continue"
          @click="go(WHAT)"
        >
          {{ t("hub.continue") }}
          <AppIcon name="mdi-arrow-right" size="20" />
        </button>
      </footer>
    </template>

    <!-- …and what they want to know, up to three -->
    <template v-else-if="step === WHAT">
      <div class="upload-flow__body" data-testid="ask-what">
        <h2 :id="titleId" class="upload-flow__title">
          {{ t("questionFirst.whatTitle") }}
        </h2>
        <p class="upload-flow__text">
          {{ t("questionFirst.whatText", { n: MAX_PICKS }) }}
          {{ questionFirst.freeNote.value }}
          {{ t("questionFirst.proAll") }}
        </p>
        <ul class="upload-flow__apps">
          <li v-for="id in [...(who?.questions ?? []), OWN]" :key="id">
            <button
              type="button"
              class="upload-flow__app"
              :aria-pressed="picked.includes(id)"
              :disabled="!picked.includes(id) && picked.length >= MAX_PICKS"
              @click="picked = togglePick(picked, id)"
            >
              <span class="upload-flow__app-name">{{
                questionLabel(id, t)
              }}</span>
              <span
                class="upload-flow__pick"
                :class="{ 'is-on': picked.includes(id) }"
                >{{ picked.indexOf(id) + 1 || "" }}</span
              >
            </button>
            <textarea
              v-if="id === OWN && picked.includes(id)"
              v-model="own"
              class="upload-flow__typed"
              rows="2"
              maxlength="300"
              :aria-label="t('toolsAi.askCustom')"
              :placeholder="t('toolsAi.askCustomPlaceholder')"
            />
          </li>
        </ul>
      </div>
      <footer class="upload-flow__foot">
        <button
          type="button"
          class="upload-flow__primary"
          data-testid="ask-continue"
          :disabled="!questions.length || questions.some((q) => !q.text)"
          @click="toApps"
        >
          {{ t("hub.continue") }}
          <AppIcon name="mdi-arrow-right" size="20" />
        </button>
        <button
          type="button"
          class="upload-flow__nothing"
          data-testid="ask-nothing"
          @click="askNothing"
        >
          {{ t("questionFirst.nothing") }}
        </button>
      </footer>
    </template>

    <!-- 1 · Which app -->
    <div v-else-if="step === 1" class="upload-flow__body">
      <h2 :id="titleId" class="upload-flow__title">
        {{ t("uploadFlow.appTitle") }}
      </h2>
      <p class="upload-flow__text">{{ t("uploadFlow.appText") }}</p>
      <ul class="upload-flow__apps">
        <li v-for="app in apps" :key="app.id">
          <button
            type="button"
            class="upload-flow__app"
            :data-messenger="app.id"
            @click="pickApp(app)"
          >
            <span
              class="upload-flow__logo"
              :style="{ background: app.color }"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" width="26" height="26">
                <path
                  :d="app.logo"
                  :fill="app.id === 'kakaotalk' ? '#3c1e1e' : '#ffffff'"
                />
              </svg>
            </span>
            <span class="upload-flow__app-name">{{ app.name }}</span>
            <AppIcon
              name="mdi-chevron-right"
              size="22"
              class="upload-flow__chevron"
            />
          </button>
        </li>
      </ul>
    </div>

    <!-- 2 · How to export from it -->
    <template v-else-if="step === 2">
      <div class="upload-flow__body">
        <h2 :id="titleId" class="upload-flow__title">
          {{ t("uploadFlow.stepsTitle", { messenger: chosen.name }) }}
        </h2>
        <ExportHelpSteps
          :messenger="chosen"
          :source="surface"
          :skip-install="askFirst"
        />
      </div>
      <footer class="upload-flow__foot">
        <!-- For those the steps put off: see what they would get first -->
        <button
          v-if="offerSample"
          type="button"
          class="upload-flow__sample"
          data-testid="upload-flow-steps-sample"
          @click="openSample('steps')"
        >
          <AppIcon name="mdi-play-circle-outline" size="18" />
          {{ t("uploadFlow.showSample") }}
        </button>
        <button
          type="button"
          class="upload-flow__primary"
          data-testid="upload-flow-have-file"
          @click="toUpload"
        >
          {{ t("uploadFlow.haveFile") }}
          <AppIcon name="mdi-arrow-right" size="20" />
        </button>
      </footer>
    </template>

    <!-- 3 · The upload, with the sample beside it -->
    <div v-else class="upload-flow__body">
      <h2 :id="titleId" class="upload-flow__title">
        {{ t("uploadFlow.pickTitle") }}
      </h2>
      <!-- Kept from the steps before, or from an earlier visit in this tab -->
      <p
        v-if="askFirst && questionFirst.all.value.length"
        class="upload-flow__asked"
        data-testid="upload-flow-asked"
      >
        <span
          >{{ t("questionFirst.youWant") }}
          <strong>{{
            questionFirst.all.value.map((q) => q.text).join(" ")
          }}</strong></span
        >
        <button type="button" class="upload-flow__skip" @click="go(WHAT)">
          {{ t("situationWhatToReply.chatChange") }}
        </button>
      </p>
      <p class="upload-flow__text">{{ t("uploadFlow.pickText") }}</p>
      <div
        class="upload-flow__drop"
        :class="{ 'is-dragging': dragging }"
        @dragover.prevent="dragging = true"
        @dragleave.prevent="dragging = false"
        @drop.prevent="onDrop"
      >
        <span class="upload-flow__bubble">
          <AppIcon name="mdi-tray-arrow-down" size="28" color="#21a68d" />
        </span>
        <p
          class="upload-flow__drop-title"
          :style="{ '--messenger-brand': chosen.color }"
        >
          <MessengerLabel label="messengerLanding.upload" :name="chosen.name" />
        </p>
        <div class="upload-flow__actions">
          <!-- A label, so the tap itself opens the file picker: iOS
                   Safari ignores one opened later. -->
          <label
            :for="inputId"
            class="upload-flow__primary"
            role="button"
            data-testid="upload-flow-select"
            @click="noteFile"
          >
            <AppIcon name="mdi-file-upload-outline" size="18" />
            {{ t("toolDropzone.selectFile") }}
          </label>
          <button
            v-if="offerSample"
            type="button"
            class="upload-flow__ghost"
            data-testid="upload-sample"
            @click="openSample('upload')"
          >
            <AppIcon name="mdi-play-circle-outline" size="18" />
            {{ t("toolDropzone.trySample") }}
          </button>
        </div>
      </div>
      <button type="button" class="upload-flow__link" @click="go(2)">
        <AppIcon name="mdi-arrow-left" size="16" />
        {{ t("uploadFlow.stepsAgain") }}
      </button>
      <p class="upload-flow__privacy">
        <AppIcon name="mdi-lock-outline" size="16" />
        {{ askFirst ? filePrivacy(t) : t("uploadFlow.privacy") }}
      </p>
    </div>
  </UiFlowSheet>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  useId,
} from "vue";
import { analyticsSite } from "~/composables/useAnalytics";
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
import { getSupportedMessenger } from "~/utils/messengers/supported";
import { browserRegion, messengersByUse } from "~/utils/messengers/popularity";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import {
  MAX_OTHER_CHARS,
  MAX_PICKS,
  OTHER,
  OWN,
  QUESTIONS,
  RELATIONSHIPS,
  UPLOAD_QUERY,
  UPLOAD_STEPS,
  filePrivacy,
  questionLabel,
  questionText,
  togglePick,
} from "~/utils/questionFirst";

type Messenger = ReturnType<typeof getSupportedMessenger>;

const STEPS = 3;
/** The two steps before them, with `askFirst`. */
const WHO = -1;
const WHAT = 0;

const props = withDefaults(
  defineProps<{
    /** The app the page is about: used when step 1 is skipped (an upload error, "Skip to upload"). */
    messenger?: string;
    /** Where the box is, for analytics. */
    surface: string;
    /** The upload box's file input, which step 3's button opens. */
    inputId: string;
    offerSample?: boolean;
    /** Where to start: 2 after a file that wasn't a chat. */
    startAt?: 1 | 2 | 3;
    /** Why it opened, for analytics, when that isn't the upload box. */
    trigger?: "make_yours";
    /** What went wrong with the last file, shown above the step. */
    error?: string;
    /** Start with who the chat is with and what they want to know. */
    askFirst?: boolean;
  }>(),
  {
    messenger: "whatsapp",
    offerSample: true,
    startAt: 1,
    trigger: undefined,
    error: "",
    askFirst: false,
  },
);

const emit = defineEmits<{
  close: [];
  /** A file dropped on step 3 (one picked goes through the box's input). */
  files: [files: File[]];
  sample: [];
}>();

const { t, locale } = useI18n();
const titleId = useId();
const panel = ref<{ focus: () => void } | null>(null);
const questionFirst = useQuestionFirst();
/** Where an earlier try in this tab got to. */
const draft = props.askFirst ? questionFirst.draft.value : null;
const step = ref<number>(
  props.askFirst && props.startAt === 1 ? (draft?.step ?? WHO) : props.startAt,
);

type Relationship = (typeof RELATIONSHIPS)[number];
/** Null until they said: after "Skip to upload", or from the sample. */
const who = ref<Relationship | null>(
  RELATIONSHIPS.find(({ id }) => id === draft?.who) ?? null,
);
const other = ref(draft?.other ?? "");
const otherField = ref<HTMLInputElement[] | null>(null);
/** Without one picked when it was still offered: it couldn't be dropped here. */
const picked = ref<string[]>(
  draft?.picked.filter((id) => id === OWN || id in QUESTIONS) ?? [],
);
const own = ref(draft?.own ?? "");
const questions = computed(() =>
  picked.value.map((id) => ({
    id,
    text: questionText(id, t, { own: own.value }),
  })),
);
const order = computed(() =>
  props.askFirst ? [WHO, WHAT, 1, 2, STEPS] : [1, 2, STEPS],
);
const position = computed(() => order.value.indexOf(step.value) + 1);

// With "question first" each step is a history entry of its own (?upload=),
// so the browser's Back goes one step back, not off the site.
const route = useRoute();
const router = useRouter();
const nameOf = (one: number) => UPLOAD_STEPS[one - WHO];
/** The entry's place in the history before the flow opened; null after a reload. */
let openedFrom: number | null = null;

function go(next: number) {
  if (!props.askFirst) {
    step.value = next;
    return;
  }
  void router.push({
    query: { ...route.query, [UPLOAD_QUERY]: nameOf(next) },
    hash: route.hash,
  });
}

function back() {
  let before = order.value[position.value - 2];
  // What they want to know depends on who it is about.
  if (before === WHAT && !who.value) before = WHO;
  if (!props.askFirst) {
    step.value = before;
    return;
  }
  const to = {
    query: { ...route.query, [UPLOAD_QUERY]: nameOf(before) },
    hash: route.hash,
  };
  if (window.history.state?.back === router.resolve(to).fullPath) router.back();
  else void router.replace(to);
}

if (props.askFirst) {
  onMounted(() => {
    if (route.query[UPLOAD_QUERY] === nameOf(step.value)) return;
    if (route.query[UPLOAD_QUERY]) {
      // Reloaded, or forward again, on a step this tab hasn't come to.
      void router.replace({
        query: { ...route.query, [UPLOAD_QUERY]: nameOf(step.value) },
        hash: route.hash,
      });
      return;
    }
    openedFrom = window.history.state?.position ?? null;
    go(step.value);
  });
  watch(
    () => route.query[UPLOAD_QUERY],
    (name) => {
      const at = UPLOAD_STEPS.indexOf(String(name ?? ""));
      if (at === -1) emit("close");
      else step.value = at + WHO;
    },
  );
  // Closed, or a chat is here: the steps go from the history with it.
  onBeforeUnmount(() => {
    // Nothing said yet: the next time starts with the questions.
    if (!who.value) questionFirst.keepDraft(null);
    const { query: now, hash } = router.currentRoute.value;
    if (!now[UPLOAD_QUERY]) return;
    const steps =
      openedFrom === null
        ? 0
        : (window.history.state?.position ?? 0) - openedFrom;
    if (steps > 0) {
      router.go(-steps);
      return;
    }
    const query = { ...now };
    delete query[UPLOAD_QUERY];
    void router.replace({ query, hash });
  });
}

/** For going on after a look at the sample, a reload or closing the flow. */
const keepDraft = (at = step.value) =>
  questionFirst.keepDraft({
    who: who.value?.id ?? "",
    other: other.value,
    picked: picked.value,
    own: own.value,
    app: chosen.value.id,
    step: at,
  });

function pickWho(one: Relationship) {
  if (who.value?.id !== one.id) {
    picked.value = [];
    other.value = "";
  }
  who.value = one;
  if (one.id !== OTHER) {
    go(WHAT);
    return;
  }
  // They may say who first: the field is not left behind the footer.
  void nextTick(() =>
    otherField.value?.[0]?.scrollIntoView({ block: "center" }),
  );
}

/** "Nothing in particular": instead of any question, not beside one. */
function askNothing() {
  picked.value = [];
  toApps();
}

/** Counted without saying which: what they ask tells who it is about. */
function toApps() {
  questionFirst.choose(questions.value);
  analyticsSite.uploadFlow("questions", chosen.value.id, props.surface, {
    count: questions.value.length,
  });
  go(1);
}
const dragging = ref(false);

const preselected = computed(() => getSupportedMessenger(props.messenger));
const chosen = ref<Messenger>(
  draft && props.startAt === 1
    ? getSupportedMessenger(draft.app)
    : preselected.value,
);
if (props.askFirst)
  watch([step, who, other, picked, own, chosen], () => keepDraft());

/** Always the order the apps are used in the visitor's country. */
const apps = computed(() =>
  messengersByUse(
    locale.value,
    browserRegion(locale.value, navigator.languages),
  ),
);

function pickApp(app: Messenger) {
  chosen.value = app;
  analyticsSite.uploadFlow("app", app.id, props.surface, {
    preselected: app.id === preselected.value.id,
  });
  go(2);
}

function toUpload() {
  analyticsSite.uploadFlow("steps_done", chosen.value.id, props.surface);
  // The export help's own "pick" count, as before the flow.
  analyticsSite.exportHelp("pick", chosen.value.id, props.surface);
  go(3);
}

function skipToUpload() {
  analyticsSite.uploadFlow("skip", chosen.value.id, props.surface, {
    from_step: step.value,
  });
  go(3);
}

function openSample(from: "steps" | "upload") {
  analyticsSite.uploadFlow("sample", chosen.value.id, props.surface, { from });
  // After the sample their own chat is next: straight to the file.
  if (props.askFirst) keepDraft(STEPS);
  emit("sample");
}

function noteFile() {
  analyticsSite.uploadFlow("file", chosen.value.id, props.surface);
}

function onDrop(event: DragEvent) {
  dragging.value = false;
  const files = Array.from(event.dataTransfer?.files ?? []);
  if (!files.length) return;
  noteFile();
  emit("files", files);
}

function close() {
  analyticsSite.uploadFlow("close", chosen.value.id, props.surface, {
    step: step.value,
  });
  emit("close");
}

// The export steps count as opened help, as they did in the old dialog:
// from the flow, or straight after a file that wasn't a chat.
watch(
  step,
  (now, before) => {
    if (now === 2) {
      const trigger =
        before === undefined && props.startAt === 2
          ? (props.trigger ?? "error")
          : "link";
      analyticsSite.exportHelp("open", chosen.value.id, props.surface, trigger);
    }
    void nextTick(() => panel.value?.focus());
  },
  { immediate: true },
);

onMounted(() => {
  analyticsSite.uploadFlow("open", preselected.value.id, props.surface, {
    step: props.startAt,
    ...(props.trigger ? { trigger: props.trigger } : {}),
  });
});
</script>

<style scoped lang="scss">
.upload-flow__icon {
  display: inline-flex;
  padding: 0.35rem;
  border-radius: 50%;
  color: $wa-ink-muted;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
  }

  &:disabled {
    visibility: hidden;
  }
}

.upload-flow__progress {
  flex: 1;
  height: 8px;
  border-radius: 99px;
  background: #e9ecec;
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: $wa-accent;
    transition: width 0.3s ease;
  }
}

.upload-flow__skip {
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #157a67;
  white-space: nowrap;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgba(33, 166, 141, 0.1);
  }
}

.upload-flow__nothing {
  display: block;
  width: 100%;
  min-height: 48px;
  margin-top: 0.6rem;
  border: 1.5px solid #e3e6e6;
  border-radius: 999px;
  background: #ffffff;
  font-weight: 700;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
  }
}

.upload-flow__count {
  font-size: 0.85rem;
  color: $wa-ink-muted;
  white-space: nowrap;
}

.upload-flow__error {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  margin: 0;
  padding: 0.7rem 1.4rem;
  background: #fff4f0;
  color: #9a2600;
  font-size: 0.9rem;
  line-height: 1.4;
}

.upload-flow__body {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem 1.4rem 1.6rem;
}

.upload-flow__title {
  margin: 0;
  font-size: clamp(1.4rem, 4.5vw, 1.65rem);
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.upload-flow__text {
  margin: 0.4rem 0 0;
  color: $wa-ink-muted;
}

.upload-flow__apps {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;

  @media (min-width: 600px) {
    grid-template-columns: 1fr 1fr;
  }
}

.upload-flow__app {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  padding: 0.7rem 0.8rem;
  border: 1.5px solid #e3e6e6;
  border-bottom-width: 4px;
  border-radius: 16px;
  background: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
  text-align: start;
  cursor: pointer;
  transition:
    border-color 0.15s ease,
    background 0.15s ease;

  &:focus-visible {
    border-color: $wa-accent;
  }

  @media (hover: hover) {
    &:hover {
      border-color: $wa-accent;
    }
  }
}

.upload-flow__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 11px;
}

.upload-flow__app-name {
  flex: 1;
}

.upload-flow__chevron {
  color: #b5bbbd;
}

.upload-flow__app[aria-pressed="true"] {
  border-color: $wa-accent;
}

.upload-flow__app:disabled,
.upload-flow__primary:disabled {
  opacity: 0.45;
  cursor: default;
}

.upload-flow__pick {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border: 1.5px solid rgba(29, 29, 31, 0.3);
  border-radius: 50%;
  font-size: 0.85rem;

  &.is-on {
    border-color: $wa-accent-dark;
    background: $wa-accent-dark;
    color: #ffffff;
  }
}

.upload-flow__asked {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0.8rem 0 0;
  padding: 0.7rem 0.6rem 0.7rem 1rem;
  border-radius: 12px;
  background: $wa-surface-light;
  overflow-wrap: anywhere;
}

.upload-flow__typed {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.7rem 0.8rem;
  border: 1.5px solid #cfd6d6;
  border-radius: 12px;
  background: #ffffff;
  // Below 16px iOS Safari zooms in on focus.
  font-size: 1rem;
}

.upload-flow__body :deep(.export-help) {
  margin-top: 1rem;
}

.upload-flow__foot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 1.25rem calc(0.85rem + env(safe-area-inset-bottom));
  border-top: 1px solid $wa-border;
}

.upload-flow__sample {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #157a67;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgba(33, 166, 141, 0.1);
  }
}

.upload-flow__primary,
.upload-flow__ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.85em 1.8em;
  border-radius: $wa-radius-pill;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
}

.upload-flow__primary {
  width: min(100%, 22rem);
  background: $wa-accent;
  color: #ffffff;
  box-shadow: $wa-shadow-accent;

  &:hover,
  &:focus-visible {
    background: $wa-accent-light;
  }
}

.upload-flow__ghost {
  background: #f5f5f7;
  color: $wa-ink;
  border: 1px solid rgba(29, 29, 31, 0.12);
  font-weight: 600;

  &:hover,
  &:focus-visible {
    background: #e5e5ea;
  }
}

.upload-flow__drop {
  margin-top: 1.2rem;
  padding: 1.5rem 1rem 1.3rem;
  border: 2px dashed #cfd6d6;
  border-radius: 18px;
  background: #fbfcfc;
  text-align: center;
  transition: all 0.2s ease;

  &.is-dragging {
    border-color: $wa-accent;
    background: #f0fdf4;
  }
}

.upload-flow__bubble {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(33, 166, 141, 0.12);
  border: 1px solid rgba(33, 166, 141, 0.25);
}

.upload-flow__drop-title {
  margin: 0.7rem 0 0;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
  --messenger-text: color-mix(in srgb, var(--messenger-brand) 48%, #13232b);
}

.upload-flow__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.1rem;

  .upload-flow__primary {
    width: auto;
  }
}

.upload-flow__link {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin: 1rem auto 0;
  color: $wa-accent-dark;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.upload-flow__privacy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  margin: 1rem 0 0;
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  background: #f6f7f7;
  color: $wa-ink-muted;
  font-size: 0.85rem;
}
</style>
