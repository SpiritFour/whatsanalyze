<template>
  <!-- What the court PDF is made as: how much of the chat, in which language,
       on which paper. Locked while a PDF is being made, so the file is always
       the one these choices describe. -->
  <fieldset class="court-options" :disabled="disabled">
    <legend class="visually-hidden">{{ t("courtOptions.title") }}</legend>
    <div
      class="court-options__part"
      role="radiogroup"
      aria-labelledby="court-part"
    >
      <h3 id="court-part">{{ t("courtOptions.title") }}</h3>
      <label :class="['court-options__choice', { 'is-selected': !isPeriod }]">
        <input
          v-model="isPeriod"
          type="radio"
          name="court-part"
          :value="false"
        />
        <span>
          <strong>{{ t("courtOptions.whole") }}</strong>
          <span class="court-options__size">{{ size(whole) }}</span>
        </span>
      </label>
      <label :class="['court-options__choice', { 'is-selected': isPeriod }]">
        <input
          v-model="isPeriod"
          type="radio"
          name="court-part"
          :value="true"
        />
        <span>
          <strong>{{ t("courtOptions.period") }}</strong>
          <span class="court-options__size">{{ t("courtOptions.tip") }}</span>
        </span>
      </label>

      <div v-if="isPeriod" class="court-options__period">
        <DateRange
          v-model:from="from"
          v-model:to="to"
          :days="days"
          name="court"
        />
        <p
          role="status"
          data-court-count
          :class="{ 'is-problem': !selection.count }"
        >
          <template v-if="selection.status === 'reversed'">{{
            t("courtOptions.reversed")
          }}</template>
          <template v-else-if="selection.status === 'empty'">{{
            t("courtOptions.empty", {
              from: day(days.first),
              to: day(days.last),
            })
          }}</template>
          <template v-else>
            <strong>{{ size(selection) }}</strong>
            {{
              selection.status === "whole"
                ? t("courtOptions.all")
                : t("courtOptions.excerptNote")
            }}
          </template>
        </p>
      </div>
    </div>

    <div class="court-options__form">
      <label class="court-options__language">
        <span>{{ t("courtOptions.language") }}</span>
        <select
          v-model="language"
          name="court-language"
          aria-describedby="court-language-hint"
        >
          <option v-for="{ code, name } in languages" :key="code" :value="code">
            {{ name }}
          </option>
        </select>
      </label>
      <p id="court-language-hint" class="court-options__hint">
        {{ t("courtOptions.languageHint") }}
      </p>
      <!-- US courts and lawyers file on Letter; the rest of the world on A4. -->
      <div class="court-paper" role="radiogroup" aria-labelledby="court-paper">
        <span id="court-paper">{{ t("pdfTool.paper") }}</span>
        <div class="court-paper__options">
          <label
            v-for="option in ['a4', 'letter']"
            :key="option"
            :class="{ 'is-selected': paper === option }"
          >
            <input
              v-model="paper"
              type="radio"
              name="court-paper"
              :value="option"
              class="visually-hidden"
            />
            {{ t(`pdfTool.paperSize.${option}`) }}
          </label>
        </div>
      </div>
    </div>
  </fieldset>
</template>

<script setup>
import { computed } from "vue";
import DateRange from "~/components/tools/DateRange.vue";
import { COURT_LANGUAGES as languages } from "~/utils/courtDocument";
import { estimatePages, measureChat } from "~/utils/courtPages";
import { chatDays } from "~/utils/chatDays";

const props = defineProps({
  // the whole chat's messages, raw
  messages: { type: Array, required: true },
  attachments: { type: Array, default: () => [] },
  // what the days below select (utils/courtPeriod.js)
  selection: { type: Object, required: true },
  disabled: { type: Boolean, default: false },
});
const isPeriod = defineModel("isPeriod", { type: Boolean, default: false });
const from = defineModel("from", { type: String, default: "" });
const to = defineModel("to", { type: String, default: "" });
const language = defineModel("language", { type: String, required: true });
const paper = defineModel("paper", { type: String, required: true });

const { t, locale } = useI18n();
const days = computed(() => chatDays(props.messages));
const whole = computed(() => ({
  first: 0,
  last: props.messages.length - 1,
  count: props.messages.length,
}));

const measured = computed(() =>
  measureChat(props.messages, paper.value, props.attachments),
);

/** "1,779 messages, about 52 pages" */
function size(selected) {
  const messages =
    selected.count === 1
      ? t("courtOptions.countOne")
      : t("courtOptions.count", {
          count: selected.count.toLocaleString(locale.value),
        });
  const pages = estimatePages(measured.value, props.messages, selected);
  return pages === null
    ? messages
    : t("courtOptions.pages", {
        messages,
        pages: pages.toLocaleString(locale.value),
      });
}

function day(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale.value, { dateStyle: "long" }).format(
    new Date(y, m - 1, d),
  );
}
</script>

<style lang="scss" scoped>
.court-options {
  display: grid;
  gap: 1.5rem;
  min-width: 0;
  margin: 0 0 1.5rem;
  padding: 1.5rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
  color: $wa-ink;
  text-align: start;

  &:disabled {
    opacity: 0.6;
  }

  @media (min-width: 760px) {
    grid-template-columns: 1.6fr 1fr;
    gap: 2.5rem;
    padding: 2rem;
  }

  h3 {
    margin: 0 0 0.75rem;
    font-size: 1.15rem;
    font-weight: 700;
  }
}

.court-options__part {
  min-width: 0;
}

.court-options__choice {
  display: flex;
  gap: 0.7rem;
  align-items: flex-start;
  margin-top: 0.5rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-md;
  cursor: pointer;

  input {
    flex: none;
    margin: 0.25rem 0 0;
    accent-color: $wa-accent;
  }

  &.is-selected {
    border-color: $wa-accent;
    background: rgba(33, 166, 141, 0.06);
  }
}

.court-options__size {
  display: block;
  color: $wa-ink-muted;
  font-size: 0.875rem;
  line-height: 1.45;
}

.court-options__period {
  margin-top: 0.9rem;

  p {
    margin: 0.75rem 0 0;
    color: $wa-ink-muted;
    font-size: 0.875rem;
    line-height: 1.5;
  }

  strong {
    display: block;
    color: $wa-ink;
    font-size: 1rem;
  }

  .is-problem {
    color: #b42318;
  }
}

.court-options__form {
  font-size: 0.9rem;
}

.court-options__language {
  display: block;

  span {
    display: block;
    margin-bottom: 0.35rem;
    font-weight: 600;
  }

  select {
    width: 100%;
    padding: 0.5rem 0.6rem;
    border: 1px solid $wa-border;
    border-radius: $wa-radius-md;
    background: $wa-surface-white;
    color: $wa-ink;
    font: inherit;
    appearance: auto;
  }
}

.court-options__hint {
  margin: 0.4rem 0 1.25rem;
  color: $wa-ink-muted;
  font-size: 0.825rem;
  line-height: 1.45;
}

.court-paper > span {
  display: block;
  margin-bottom: 0.35rem;
  font-weight: 600;
}

.court-paper__options {
  display: inline-flex;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-md;
  overflow: hidden;

  label {
    position: relative;
    padding: 0.35rem 0.9rem;
    color: $wa-ink;
    cursor: pointer;

    &.is-selected {
      background: $wa-accent;
      color: #ffffff;
    }

    &:focus-within {
      outline: 2px solid $wa-accent;
      outline-offset: -2px;
    }
  }
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
