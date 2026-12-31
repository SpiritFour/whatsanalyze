<template>
  <div class="trial">
    <article>
      <h1>{{ t("trial.title") }}</h1>
      <ClientOnly>
        <template v-if="store.trial">
          <p role="status">
            {{
              store.active
                ? t("trial.until", { date: date(store.trial.expiresAt) })
                : t("trial.ended")
            }}
          </p>
          <NuxtLink class="action" :to="localePath('/')">{{
            t("subscribePage.openAnalyzer")
          }}</NuxtLink>
          <p v-if="store.trial.sent" role="status">{{ t("trial.thanks") }}</p>
          <form v-else @submit.prevent="send">
            <h2>{{ t("trial.feedback") }}</h2>
            <p>
              {{
                t("trial.deadline", { date: date(store.trial.feedbackUntil) })
              }}
            </p>
            <fieldset v-for="key in questions" :key="key">
              <legend>{{ t("trial." + key) }}</legend>
              <div class="scale" dir="ltr">
                <label v-for="n in 5" :key="n">
                  <input
                    v-model="ratings[key]"
                    type="radio"
                    :name="key"
                    :value="n"
                    required
                  />
                  <span>{{ n }}</span>
                </label>
              </div>
            </fieldset>
            <label
              >{{ t("trial.comment") }}
              <textarea
                v-model="comment"
                maxlength="1000"
                rows="3"
                aria-describedby="privacy"
              />
            </label>
            <p id="privacy">{{ t("trial.privacy") }}</p>
            <button type="submit" class="action" :disabled="store.busy">
              {{ t("trial.send") }}
            </button>
          </form>
        </template>
        <form v-else @submit.prevent="activate">
          <p>{{ t("trial.info") }}</p>
          <label
            >{{ t("trial.email") }}
            <input
              v-model.trim="email"
              type="email"
              required
              maxlength="254"
              autocomplete="email"
            />
          </label>
          <label
            >{{ t("trial.code") }}
            <input
              v-model.trim="code"
              type="password"
              required
              minlength="32"
              maxlength="32"
              autocomplete="off"
              dir="ltr"
            />
          </label>
          <button type="submit" class="action" :disabled="store.busy">
            {{ t("trial.start") }}
          </button>
        </form>
        <p v-if="store.failed" class="text-red-700" role="alert">
          {{ t("trial.error") }}
        </p>
      </ClientOnly>
    </article>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useTrialStore } from "~/stores/trial";
const { t, locale } = useI18n();
const localePath = useLocalePath();
useHead({
  title: () => t("trial.title"),
  meta: [{ name: "robots", content: "noindex" }],
});
const store = useTrialStore();
const email = ref("");
const code = ref("");
const comment = ref("");
const questions = ["useful", "easy"] as const;
const ratings = reactive({ useful: 0, easy: 0 });
function date(time: number) {
  return new Date(time).toLocaleString(locale.value, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}
async function activate() {
  await store.redeem(email.value, code.value);
  code.value = "";
}
async function send() {
  await store.submit("feedback", { ...ratings, comment: comment.value });
  if (store.trial?.sent) comment.value = "";
}
</script>

<style scoped>
.trial {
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
h2,
legend,
label {
  font-weight: 650;
}
h1 {
  font-size: 1.75rem;
  letter-spacing: -0.03em;
}
h2 {
  font-size: 1.25rem;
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
a + form {
  border-top: 1px solid #d5dad9;
  padding-top: 1.25rem;
  margin-top: 1.5rem;
}
input:not([type="radio"]),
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
