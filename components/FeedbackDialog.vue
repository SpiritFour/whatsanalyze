<template>
  <UiDialog :model-value="true" width="500" @update:model-value="close">
    <div
      class="wa-scope overflow-hidden rounded-token-lg bg-white shadow-raised"
    >
      <div
        class="flex items-center justify-between gap-3 bg-wa-accent px-6 py-4 text-white"
      >
        <p class="m-0 text-xl font-bold">{{ $t("writeUs") }}</p>
        <button type="button" class="close" aria-label="Close" @click="close">
          <IconClose />
        </button>
      </div>

      <div class="px-6 pb-2 pt-5 text-sm">
        <p v-if="!message" class="m-0 text-sm text-wa-ink-muted">
          {{ $t("cardText") }}
        </p>
        <!-- Validated when Send is pressed, then as they type. -->
        <form v-if="!message" class="m-3" novalidate @submit.prevent="validate">
          <div v-for="field in fields" :key="field.key" class="mb-1">
            <label class="field" :class="{ 'field--error': errors[field.key] }">
              <span class="field__label">{{ field.label }}</span>
              <textarea
                v-if="field.key === 'text'"
                v-model="text"
                rows="4"
                class="field__input"
              ></textarea>
              <input
                v-else
                v-model="$data[field.key]"
                :type="field.type"
                :autocomplete="field.autocomplete"
                required
                class="field__input"
              />
            </label>
            <p
              v-if="errors[field.key]"
              role="alert"
              class="field-error m-0 px-4 pt-1 text-xs"
            >
              {{ errors[field.key] }}
            </p>
          </div>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <div>
              <div class="flex" role="group" aria-label="Rating">
                <button
                  v-for="n in 5"
                  :key="n"
                  type="button"
                  class="star"
                  :aria-label="`Rating ${n} of 5`"
                  :aria-pressed="starValue === n"
                  @click="starValue = n"
                  @mouseenter="hoverStar = n"
                  @mouseleave="hoverStar = 0"
                >
                  <AppIcon
                    :name="
                      n <= (hoverStar || starValue)
                        ? 'mdi-star'
                        : 'mdi-star-outline'
                    "
                    size="24"
                  />
                </button>
              </div>
              <p
                v-if="errors.rating"
                role="alert"
                class="field-error m-0 pt-1 text-xs"
              >
                {{ errors.rating }}
              </p>
            </div>

            <UiButton type="submit" class="ms-auto" :disabled="sending">
              Send
            </UiButton>
          </div>
        </form>
        <p v-else class="m-0 text-sm text-wa-ink">{{ message }}</p>
      </div>
    </div>
  </UiDialog>
</template>

<script>
export default {
  name: "FeedbackDialog",
  emits: ["close"],
  data() {
    return {
      sending: false,
      tried: false,
      name: "",
      email: "",
      text: "",
      starValue: 0,
      hoverStar: 0,
      message: null,
      fields: [
        { key: "name", label: "Name", type: "text", autocomplete: "name" },
        { key: "email", label: "E-mail", type: "email", autocomplete: "email" },
        { key: "text", label: "Text" },
      ],
    };
  },
  computed: {
    errors() {
      if (!this.tried) return {};
      return {
        name: !this.name && this.$t("name"),
        email: !/.+@.+\..+/.test(this.email) && this.$t("email"),
        rating: !this.starValue && this.$t("rating"),
      };
    },
  },
  methods: {
    close() {
      this.$emit("close");
    },
    async validate() {
      this.tried = true;
      if (!Object.values(this.errors).some(Boolean) && !this.sending) {
        this.sending = true;
        const mail = {
          // The frontend deploys first. Keep the recipient for the old rules
          // and mail extension until both retire. sendQueuedMail ignores it.
          toUids: ["sebastian"],
          template: {
            name: "feedback",
            data: {
              name: this.name,
              text: this.text,
              rating: this.starValue,
              locale: this.$i18n.locale,
              email: this.email,
            },
            created: new Date(),
          },
        };
        this.$firebase
          .addDoc("mail", mail)
          .then(() => {
            this.message = this.$t("messageReceived");
          })
          .catch((error) => {
            // Let them try again rather than leave Send greyed out.
            console.error("Feedback could not be sent", error);
            this.sending = false;
          });
      }
    },
  },
};
</script>

<style scoped>
.close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

.close:hover {
  background: rgba(0, 0, 0, 0.08);
}

.field {
  display: block;
  position: relative;
  border-bottom: 1px solid rgba(0, 0, 0, 0.42);
  border-radius: 4px 4px 0 0;
  background: rgba(0, 0, 0, 0.04);
  color: rgba(0, 0, 0, 0.6);
}

.field:focus-within {
  border-bottom: 2px solid var(--wa-accent);
  color: var(--wa-accent);
}

.field__label {
  position: absolute;
  top: 6px;
  left: 16px;
  font-size: 0.75rem;
}

.field__input {
  display: block;
  width: 100%;
  padding: 24px 16px 8px;
  color: rgba(0, 0, 0, 0.87);
  font-size: 1rem;
  outline: none;
  resize: vertical;
}

.field--error,
.field--error:focus-within {
  border-bottom-color: #dd2c00;
  color: #dd2c00;
}

.field-error {
  color: #dd2c00;
}

.star {
  display: inline-flex;
  padding: 4px;
  border-radius: 50%;
  color: #1976d2;
}

.star:focus-visible {
  outline: 2px solid #1976d2;
}
</style>
