<template>
  <div
    class="export-guide mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 text-gray-950 md:grid-cols-2 md:gap-12 md:px-6 md:py-4"
  >
    <div>
      <h2
        class="mb-3 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl"
      >
        <template v-if="titleParts">
          {{ titleParts[0] }}<i>WhatsApp</i>{{ titleParts[1] }}
        </template>
        <template v-else>{{ title }}</template>
      </h2>
      <p class="mb-6 text-base text-gray-950/75 md:text-lg">
        {{ t("exportGuide.subtitle") }}
      </p>

      <div
        role="tablist"
        :aria-label="t('exportGuide.systemLabel')"
        class="mb-5 inline-flex rounded-full bg-gray-950 p-1 shadow-lg shadow-gray-950/20"
      >
        <button
          v-for="system in SYSTEMS"
          :id="`export-guide-tab-${system}`"
          :key="system"
          role="tab"
          type="button"
          :aria-selected="selectedSystem === system"
          aria-controls="export-guide-steps"
          :tabindex="selectedSystem === system ? 0 : -1"
          :class="
            selectedSystem === system
              ? 'bg-white text-gray-950'
              : 'text-white/75 hover:text-white'
          "
          class="rounded-full px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          @click="changeSystemTo(system)"
          @keydown.left.prevent="switchSystemByKey"
          @keydown.right.prevent="switchSystemByKey"
        >
          {{
            system === "iOS" ? t("exportGuide.ios") : t("exportGuide.android")
          }}
        </button>
      </div>

      <div
        id="export-guide-steps"
        role="tabpanel"
        :aria-labelledby="`export-guide-tab-${selectedSystem}`"
      >
        <ol class="space-y-1">
          <li
            v-for="(step, idx) in steps"
            :id="`export-guide-step-${idx}`"
            :key="`${selectedSystem}-${idx}`"
            :class="
              idx === selectedStep
                ? 'bg-white/45 shadow-sm'
                : 'hover:bg-white/20'
            "
            class="rounded-2xl transition-colors"
          >
            <button
              type="button"
              :aria-current="idx === selectedStep ? 'step' : undefined"
              :class="{ 'font-semibold': idx === selectedStep }"
              class="flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-950"
              @click="goTo(idx)"
            >
              <span
                :class="
                  idx === selectedStep
                    ? 'bg-gray-950 text-white'
                    : 'border-2 border-gray-950/35'
                "
                class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums"
              >
                {{ idx + 1 }}
              </span>
              <span>{{ step.text }}</span>
            </button>

            <!-- Phones: the screenshot opens under its step, with the way on
               right below it, so nobody has to scroll to the arrows. -->
            <div v-if="idx === selectedStep" class="px-3 pb-4 pt-1 md:hidden">
              <div class="mx-auto max-w-[260px]">
                <WrappedExportGuidePhone
                  :system="selectedSystem"
                  :src="step.img"
                  :alt="screenshotAlt"
                  :pointer="step.pointer"
                />
              </div>
              <div class="mt-4">
                <ExportGuideNav />
              </div>
            </div>
          </li>
        </ol>
      </div>

      <div
        class="mt-6 rounded-2xl bg-white/60 p-4 text-sm leading-relaxed text-gray-900 md:hidden"
      >
        <p class="mb-1 text-base font-semibold">
          {{ t("exportGuide.info.title") }}
        </p>
        <p>{{ t("exportGuide.info.description") }}</p>
      </div>

      <div class="mt-6 hidden md:block">
        <ExportGuideNav />
      </div>
    </div>

    <div class="hidden justify-center md:flex">
      <div class="w-full max-w-[320px]">
        <WrappedExportGuidePhone
          :system="selectedSystem"
          :src="activeStep.img"
          :alt="screenshotAlt"
          :pointer="activeStep.pointer"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  defineComponent,
  h,
  nextTick,
  onMounted,
  ref,
  watch,
} from "vue";
import { useI18n } from "#imports";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
} from "@heroicons/vue/20/solid";
import {
  GUIDE_SCREENS,
  GUIDE_SYSTEMS,
  type GuideSystem,
} from "~/utils/wrapped/exportGuide";

const { t } = useI18n();

const SYSTEMS = GUIDE_SYSTEMS;

const selectedSystem = ref<GuideSystem>("iOS");
const selectedStep = ref(0);

const title = computed(() => t("exportGuide.title"));
// "WhatsApp" is set in italics; a translation without it renders plain.
const titleParts = computed(() => {
  const parts = title.value.split("WhatsApp");
  return parts.length === 2 ? parts : null;
});

const steps = computed(() => {
  const key =
    selectedSystem.value === "iOS"
      ? "exportGuide.iosSteps"
      : "exportGuide.androidSteps";
  return GUIDE_SCREENS[selectedSystem.value].map((screen, idx) => ({
    ...screen,
    text: t(`${key}.${idx}`),
  }));
});

const activeStep = computed(() => steps.value[selectedStep.value]);
const isFirst = computed(() => selectedStep.value === 0);
const isLast = computed(() => selectedStep.value === steps.value.length - 1);

const screenshotAlt = computed(() =>
  t("exportGuide.screenshotAlt", {
    step: selectedStep.value + 1,
    system: selectedSystem.value,
  }),
);

function changeSystemTo(system: GuideSystem) {
  if (system === selectedSystem.value) return;
  selectedSystem.value = system;
  selectedStep.value = 0;
}

// Arrow keys move between the two tabs, as in any tablist.
function switchSystemByKey() {
  const other = selectedSystem.value === "iOS" ? "Android" : "iOS";
  changeSystemTo(other);
  nextTick(() => document.getElementById(`export-guide-tab-${other}`)?.focus());
}

function goTo(idx: number) {
  selectedStep.value = Math.min(Math.max(idx, 0), steps.value.length - 1);
  // On a phone the open step moves as the steps above it close: keep it in
  // view. On a desktop the list does not move, so this does nothing.
  nextTick(() =>
    document
      .getElementById(`export-guide-step-${selectedStep.value}`)
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" }),
  );
}

// Fetch the next screenshot ahead, so "Next" never shows a blank phone.
watch(
  [selectedSystem, selectedStep],
  () => {
    if (!import.meta.client) return;
    const next = steps.value[selectedStep.value + 1];
    if (next) new Image().src = next.img;
  },
  { immediate: true },
);

onMounted(() => {
  // Open the guide for the phone the visitor is holding. After mount, so the
  // prerendered page and the first client render agree.
  if (/android/i.test(navigator.userAgent)) changeSystemTo("Android");
});

// `overflow-wrap: normal`: a row this tight would shrink Korean labels to one
// syllable a line (assets/variables.scss).
const navButton =
  "[overflow-wrap:normal] inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-950";

// Back · Step x of n · Next — and on the last step, the way to the upload.
// Rendered twice (under the open step on phones, under the list on
// desktops), so it is a small local component rather than a copy.
const ExportGuideNav = defineComponent({
  setup() {
    return () =>
      h("div", { class: "flex items-center justify-between gap-3" }, [
        h(
          "button",
          {
            type: "button",
            class: `${navButton} bg-gray-950/10 text-gray-950 enabled:hover:bg-gray-950/20 disabled:opacity-40`,
            disabled: isFirst.value,
            onClick: () => goTo(selectedStep.value - 1),
          },
          [
            h(ArrowLeftIcon, { class: "h-4 w-4", "aria-hidden": "true" }),
            t("exportGuide.back"),
          ],
        ),
        h(
          "span",
          {
            class: "text-sm font-semibold tabular-nums text-gray-950/70",
            "aria-live": "polite",
          },
          t("exportGuide.step", {
            current: selectedStep.value + 1,
            total: steps.value.length,
          }),
        ),
        isLast.value
          ? h(
              "a",
              {
                href: "#top",
                class: `${navButton} bg-gray-950 text-white no-underline hover:bg-gray-800`,
              },
              [
                t("exportGuide.upload"),
                h(ArrowUpIcon, { class: "h-4 w-4", "aria-hidden": "true" }),
              ],
            )
          : h(
              "button",
              {
                type: "button",
                class: `${navButton} bg-gray-950 text-white hover:bg-gray-800`,
                onClick: () => goTo(selectedStep.value + 1),
              },
              [
                t("exportGuide.next"),
                h(ArrowRightIcon, { class: "h-4 w-4", "aria-hidden": "true" }),
              ],
            ),
      ]);
  },
});
</script>
