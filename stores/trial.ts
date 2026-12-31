import { defineStore } from "pinia";

interface Login {
  email: string;
  subscriptionId: string;
}
interface Trial {
  expiresAt: number;
  feedbackUntil: number;
  sent: boolean;
}

export const useTrialStore = defineStore(
  "trial",
  () => {
    // Persist only the login. A reload must get the grant from the server.
    const login = ref<Login>();
    const trial = ref<Trial>();
    const busy = ref(false);
    const failed = ref(false);
    const now = ref(Date.now());
    const active = computed(
      () => !!trial.value && trial.value.expiresAt > now.value,
    );
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      clearTimeout(timer);
      now.value = Date.now();
      const grant = trial.value;
      if (!grant) return;
      if (now.value >= grant.feedbackUntil) {
        trial.value = login.value = undefined;
        return;
      }
      const next = active.value ? grant.expiresAt : grant.feedbackUntil;
      timer = setTimeout(tick, next - now.value);
    }

    async function submit(
      action: "redeem" | "feedback" | "status",
      fields: Record<string, string | number> = {},
    ) {
      if (!login.value || busy.value) return;
      busy.value = true;
      failed.value = false;
      try {
        const result = await useNuxtApp().$firebase.callFunction("webTrial", {
          action,
          ...login.value,
          ...fields,
        });
        trial.value = result.data.trial ?? undefined;
        if (!trial.value) {
          login.value = undefined;
          failed.value = action !== "status";
        }
        tick();
      } catch {
        failed.value = true;
      } finally {
        busy.value = false;
      }
    }

    async function redeem(email: string, code: string) {
      if (busy.value || trial.value) return;
      // Save before sending. If only the reply was lost, status recovers the
      // grant without storing the single-use invite or consuming another.
      if (login.value) {
        await submit("status");
        if (login.value) return;
      }
      const secret = Array.from(
        crypto.getRandomValues(new Uint8Array(32)),
        (byte) => byte.toString(16).padStart(2, "0"),
      ).join("");
      login.value = { email, subscriptionId: "trial_" + secret };
      await submit("redeem", { code });
    }

    return { login, trial, busy, failed, active, tick, submit, redeem };
  },
  {
    persist: {
      pick: ["login"],
      storage: piniaPluginPersistedstate.localStorage(),
    },
  },
);
