<template>
  <!-- The way to a chat file behind "Try now" in the upload box: which app,
       how to export from it, then the upload itself (with the sample). Full
       screen on a phone, a dialog on bigger screens. Every step is shown,
       never skipped, and the apps always in the order they are used in the
       visitor's country. -->
  <Teleport to="body">
    <div
      class="upload-flow wa-scope"
      data-testid="upload-flow"
      @click.self="close"
    >
      <section
        ref="panel"
        class="upload-flow__panel"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="titleId"
        tabindex="-1"
        @keydown.esc="close"
      >
        <header class="upload-flow__bar">
          <button
            type="button"
            class="upload-flow__icon"
            :aria-label="t('uploadFlow.back')"
            :disabled="step === 1"
            @click="step -= 1"
          >
            <v-icon size="22">mdi-arrow-left</v-icon>
          </button>
          <div
            class="upload-flow__progress"
            role="progressbar"
            :aria-valuenow="step"
            aria-valuemin="1"
            :aria-valuemax="STEPS"
          >
            <span :style="{ width: `${(step / STEPS) * 100}%` }"></span>
          </div>
          <span class="upload-flow__count">{{
            t("uploadFlow.progress", { step, total: STEPS })
          }}</span>
          <button
            v-if="step < STEPS"
            type="button"
            class="upload-flow__skip"
            data-testid="upload-flow-skip"
            @click="skipToUpload"
          >
            {{ t("uploadFlow.skip") }}
          </button>
          <button
            type="button"
            class="upload-flow__icon"
            :aria-label="t('uploadFlow.close')"
            data-testid="upload-flow-close"
            @click="close"
          >
            <v-icon size="22">mdi-close</v-icon>
          </button>
        </header>

        <!-- 1 · Which app -->
        <div v-if="step === 1" class="upload-flow__body">
          <!-- What the file gets them, before the work of exporting it -->
          <p class="upload-flow__teaser">
            <strong>{{ t("uploadFlow.teaserLead") }}</strong>
            <span v-for="item in TEASER" :key="item.key">
              <v-icon size="14">{{ item.icon }}</v-icon>
              {{ t(`uploadFlow.teaser.${item.key}`) }}
            </span>
          </p>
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
                <v-icon size="22" class="upload-flow__chevron"
                  >mdi-chevron-right</v-icon
                >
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
            <ExportHelpSteps :messenger="chosen" :source="surface" />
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
              <v-icon size="18">mdi-play-circle-outline</v-icon>
              {{ t("uploadFlow.showSample") }}
            </button>
            <button
              type="button"
              class="upload-flow__primary"
              data-testid="upload-flow-have-file"
              @click="toUpload"
            >
              {{ t("uploadFlow.haveFile") }}
              <v-icon size="20">mdi-arrow-right</v-icon>
            </button>
          </footer>
        </template>

        <!-- 3 · The upload, with the sample beside it -->
        <div v-else class="upload-flow__body">
          <!-- The same reminder as on step 1 -->
          <p class="upload-flow__teaser">
            <strong>{{ t("uploadFlow.teaserLead") }}</strong>
            <span v-for="item in TEASER" :key="item.key">
              <v-icon size="14">{{ item.icon }}</v-icon>
              {{ t(`uploadFlow.teaser.${item.key}`) }}
            </span>
          </p>
          <h2 :id="titleId" class="upload-flow__title">
            {{ t("uploadFlow.pickTitle") }}
          </h2>
          <p class="upload-flow__text">{{ t("uploadFlow.pickText") }}</p>
          <div
            class="upload-flow__drop"
            :class="{ 'is-dragging': dragging }"
            @dragover.prevent="dragging = true"
            @dragleave.prevent="dragging = false"
            @drop.prevent="onDrop"
          >
            <span class="upload-flow__bubble">
              <v-icon size="28" color="#21a68d">mdi-tray-arrow-down</v-icon>
            </span>
            <p
              class="upload-flow__drop-title"
              :style="{ '--messenger-brand': chosen.color }"
            >
              <MessengerLabel
                label="messengerLanding.upload"
                :name="chosen.name"
              />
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
                <v-icon size="18">mdi-file-upload-outline</v-icon>
                {{ t("toolDropzone.selectFile") }}
              </label>
              <button
                v-if="offerSample"
                type="button"
                class="upload-flow__ghost"
                data-testid="upload-sample"
                @click="openSample('upload')"
              >
                <v-icon size="18">mdi-play-circle-outline</v-icon>
                {{ t("toolDropzone.trySample") }}
              </button>
            </div>
          </div>
          <button type="button" class="upload-flow__link" @click="step = 2">
            <v-icon size="16">mdi-arrow-left</v-icon>
            {{ t("uploadFlow.stepsAgain") }}
          </button>
          <p class="upload-flow__privacy">
            <v-icon size="16">mdi-lock-outline</v-icon>
            {{ t("uploadFlow.privacy") }}
          </p>
        </div>
      </section>
    </div>
  </Teleport>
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

type Messenger = ReturnType<typeof getSupportedMessenger>;

const STEPS = 3;

/** The free results, named on step 1. */
const TEASER = [
  { key: "charts", icon: "mdi-chart-box-outline" },
  { key: "activity", icon: "mdi-clock-time-four-outline" },
  { key: "words", icon: "mdi-message-text-outline" },
  { key: "facts", icon: "mdi-star-four-points-outline" },
];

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
  }>(),
  { messenger: "whatsapp", offerSample: true, startAt: 1 },
);

const emit = defineEmits<{
  close: [];
  /** A file dropped on step 3 (one picked goes through the box's input). */
  files: [files: File[]];
  sample: [];
}>();

const { t, locale } = useI18n();
const titleId = useId();
const panel = ref<HTMLElement | null>(null);
const step = ref<number>(props.startAt);
const dragging = ref(false);

const preselected = computed(() => getSupportedMessenger(props.messenger));
const chosen = ref<Messenger>(preselected.value);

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
  step.value = 2;
}

function toUpload() {
  analyticsSite.uploadFlow("steps_done", chosen.value.id, props.surface);
  // The export help's own "pick" count, as before the flow.
  analyticsSite.exportHelp("pick", chosen.value.id, props.surface);
  step.value = 3;
}

function skipToUpload() {
  analyticsSite.uploadFlow("skip", chosen.value.id, props.surface, {
    from_step: step.value,
  });
  step.value = 3;
}

function openSample(from: "steps" | "upload") {
  analyticsSite.uploadFlow("sample", chosen.value.id, props.surface, { from });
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
        before === undefined && props.startAt === 2 ? "error" : "link";
      analyticsSite.exportHelp("open", chosen.value.id, props.surface, trigger);
    }
    void nextTick(() => panel.value?.focus());
  },
  { immediate: true },
);

// The page behind stays where it is.
let overflow = "";
onMounted(() => {
  overflow = document.documentElement.style.overflow;
  document.documentElement.style.overflow = "hidden";
  analyticsSite.uploadFlow("open", preselected.value.id, props.surface, {
    step: props.startAt,
  });
});
onBeforeUnmount(() => {
  document.documentElement.style.overflow = overflow;
});
</script>

<style scoped lang="scss">
.upload-flow {
  position: fixed;
  inset: 0;
  z-index: 2400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(5, 8, 9, 0.72);
}

.upload-flow__panel {
  display: flex;
  flex-direction: column;
  width: min(100%, 600px);
  max-height: min(100%, 860px);
  border-radius: 22px;
  background: #ffffff;
  color: $wa-ink;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  outline: none;
}

// A phone gets the whole screen, like an app's own setup.
@media (max-width: 599px) {
  .upload-flow {
    padding: 0;
  }

  .upload-flow__panel {
    width: 100%;
    height: 100%;
    max-height: none;
    border-radius: 0;
  }
}

.upload-flow__bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  padding-top: calc(0.75rem + env(safe-area-inset-top));
  border-bottom: 1px solid $wa-border;
}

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

.upload-flow__teaser {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0.75rem;
  margin: 0 0 0.9rem;
  white-space: nowrap;
  font-size: 0.8rem;
  color: $wa-ink-muted;

  strong {
    color: #157a67;
    font-weight: 600;
  }

  strong,
  span {
    line-height: 1;
  }

  span {
    display: inline-flex;
    align-items: center;
    gap: 0.2rem;
  }

  .v-icon {
    display: block;
  }

  // One row on phones too: smaller text, tighter gaps
  @media (max-width: 599px) {
    gap: 0.35rem;
    font-size: 0.7rem;

    span {
      gap: 0.12rem;
    }
  }

  // Small phones: the words without their icons
  @media (max-width: 379px) {
    .v-icon {
      display: none;
    }
  }
}

.upload-flow__count {
  font-size: 0.85rem;
  color: $wa-ink-muted;
  white-space: nowrap;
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
