import { useSubscriptionStore } from "~/stores/subscription";

interface Tester {
  expiresAt: number;
  feedbackUntil: number;
  sent: boolean;
}

/**
 * The feedback of someone testing Pro with a login from us. Their ids start
 * with "tester-", which only spares everyone else the question: whether a
 * login is a tester's is the server's answer (functions/src/tester).
 */
export function useTesterFeedback() {
  const store = useSubscriptionStore();
  const { $firebase } = useNuxtApp();
  const { t, locale } = useI18n();
  // undefined: not answered yet, null: not a tester.
  const answer = useState<Tester | null | undefined>("tester");
  const busy = useState("testerBusy", () => false);
  const failed = useState("testerFailed", () => false);
  const tester = computed(() =>
    store.getSubscriptionId?.startsWith("tester-") ? answer.value : null,
  );

  const date = (time: number) =>
    new Date(time).toLocaleString(locale.value, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  const status = computed(() => {
    if (!tester.value) return "";
    const { expiresAt } = tester.value;
    return expiresAt > Date.now()
      ? t("tester.until", { date: date(expiresAt) })
      : t("tester.ended");
  });

  /** Asks where the login stands; with `answers`, sends them too. */
  async function call(answers?: Record<string, unknown>) {
    if (!store.getSubscriptionId?.startsWith("tester-") || busy.value) return;
    busy.value = true;
    failed.value = false;
    try {
      const { data } = await $firebase.callFunction("testerFeedback", {
        email: store.getEmail,
        subscriptionId: store.getSubscriptionId,
        answers,
      });
      answer.value = data.tester;
    } catch {
      failed.value = true;
    } finally {
      busy.value = false;
    }
  }

  return { tester, busy, failed, status, date, call };
}
