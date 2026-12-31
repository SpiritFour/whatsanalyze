<template>
  <div class="tester">
    <article>
      <h1>{{ t("tester.feedback") }}</h1>
      <ClientOnly>
        <template v-if="tester">
          <p role="status">
            {{ tester.sent ? t("tester.thanks") : status }}
          </p>
          <form v-if="!tester.sent" @submit.prevent="send">
            <p>
              {{ t("tester.deadline", { date: date(tester.feedbackUntil) }) }}
            </p>
            <fieldset v-for="key in ratings" :key="key">
              <legend>{{ t("tester." + key) }}</legend>
              <div class="scale" dir="ltr">
                <label v-for="n in 5" :key="n">
                  <input
                    v-model="answers[key]"
                    type="radio"
                    :name="key"
                    :value="n"
                    required
                  />
                  <span>{{ n }}</span>
                </label>
              </div>
            </fieldset>
            <template v-for="key in choices" :key="key">
              <fieldset>
                <legend>{{ t("tester." + key) }}</legend>
                <div class="scale scale--choice">
                  <label v-for="yes in [true, false]" :key="String(yes)">
                    <input
                      v-model="answers[key]"
                      type="radio"
                      :name="key"
                      :value="yes"
                      required
                    />
                    <span>{{ yes ? t("tester.yes") : t("tester.no") }}</span>
                  </label>
                </div>
              </fieldset>
              <label v-if="key === 'realChat' && answers.realChat === false"
                >{{ t("tester.whyNoChat") }}
                <textarea
                  v-model="answers.whyNoChat"
                  maxlength="500"
                  rows="2"
                  aria-describedby="privacy"
                />
              </label>
            </template>
            <label
              >{{ t("tester.comment") }}
              <textarea
                v-model="answers.comment"
                maxlength="1000"
                rows="3"
                aria-describedby="privacy"
              />
            </label>
            <p id="privacy">{{ t("tester.privacy") }}</p>
            <button type="submit" class="action" :disabled="busy">
              {{ t("tester.send") }}
            </button>
          </form>
        </template>
        <template v-else-if="tester === null">
          <p>{{ t("tester.notTester") }}</p>
          <NuxtLink class="action" :to="localePath('/subscribe')">{{
            t("subscribePage.restoreTitle")
          }}</NuxtLink>
        </template>
        <p v-if="failed" class="text-red-700" role="alert">
          {{ t("tester.error") }}
        </p>
      </ClientOnly>
    </article>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useTesterFeedback } from "~/composables/useTesterFeedback";

const { t } = useI18n();
const localePath = useLocalePath();
useHead({
  title: () => t("tester.feedback"),
  meta: [{ name: "robots", content: "noindex" }],
});

// TesterBanner, in the layout around this page, asks where the login stands.
const { tester, busy, failed, status, date, call } = useTesterFeedback();
const ratings = ["useful", "easy"] as const;
const choices = ["realChat", "wouldPay"] as const;
const answers = reactive({
  useful: undefined as number | undefined,
  easy: undefined as number | undefined,
  realChat: undefined as boolean | undefined,
  whyNoChat: "",
  wouldPay: undefined as boolean | undefined,
  comment: "",
});
const send = () => call({ ...answers });
</script>

<style scoped>
.tester {
  padding: clamp(1rem, 5vw, 4rem) 1rem;
  background: var(--wa-surface-light);
  color: var(--wa-ink);
}
article {
  max-width: 32rem;
  margin: auto;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  background: white;
  border-radius: var(--wa-radius-xl);
  box-shadow: var(--wa-shadow-md);
}
h1,
legend,
label {
  font-weight: 650;
}
h1 {
  font-size: 1.75rem;
  letter-spacing: -0.03em;
}
p {
  margin: 0.5rem 0 1rem;
  line-height: 1.5;
}
form {
  display: grid;
  gap: 1rem;
}
form p {
  margin: 0;
  color: var(--wa-ink-muted);
}
textarea,
.scale span {
  display: block;
  width: 100%;
  font: inherit;
  font-weight: 400;
  font-size: 1rem;
  padding: 0.75rem;
  border: 1px solid #adbcb8;
  border-radius: 0.75rem;
  margin-top: 0.4rem;
  background: white;
  color: inherit;
}
.action,
.scale span {
  text-align: center;
  cursor: pointer;
  min-height: 44px;
}
.action {
  display: block;
  width: 100%;
  font-weight: 650;
  color: white;
  background: #096451;
  border-radius: 0.85rem;
  padding: 0.85rem;
  text-decoration: none;
}
.action:hover {
  background: #064f40;
}
.action:disabled {
  opacity: 0.55;
}
fieldset {
  min-width: 0;
  border: 0;
  padding: 0;
}
.scale {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.4rem;
}
.scale--choice {
  grid-template-columns: 1fr 1fr;
}
.scale label {
  position: relative;
}
.scale input {
  position: absolute;
  opacity: 0;
}
.scale input:focus-visible + span {
  outline: 2px solid currentColor;
}
.scale input:checked + span {
  background: #d3f7e6;
  border-color: #096451;
  color: #064f40;
  font-weight: bold;
}
#privacy {
  font-size: 0.875rem;
}
</style>
