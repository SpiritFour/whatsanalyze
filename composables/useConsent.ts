import { readConsent, writeConsent } from "~/utils/consent";

export type ConsentChoice = "granted" | "denied";

/**
 * The analytics banner's state, shared by the banner, the layouts that show
 * it, the footer link that brings it back and the GA plugin that acts on the
 * answer. The answer itself lives in utils/consent.js.
 *
 * Both start empty on the server: the answer is in the browser, so the
 * banner can only be decided there, after hydration (the layouts wrap it in
 * <ClientOnly>).
 */
export function useConsent() {
  /** null until the visitor answers. */
  const choice = useState<ConsentChoice | null>(
    "analytics-consent",
    () => null,
  );
  const bannerOpen = useState<boolean>("analytics-consent-banner", () => false);

  return {
    choice,
    bannerOpen,

    /** Read the stored answer; show the banner if there is none. */
    restore() {
      choice.value = readConsent();
      bannerOpen.value = choice.value === null;
    },

    decide(next: ConsentChoice) {
      writeConsent(next);
      choice.value = next;
      bannerOpen.value = false;
    },

    /** The footer's "Cookie settings": ask again, whatever was answered. */
    openSettings() {
      bannerOpen.value = true;
    },

    close() {
      bannerOpen.value = false;
    },
  };
}
