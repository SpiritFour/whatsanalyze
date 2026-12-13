import { readConsent, writeConsent } from "~/utils/consent";

export type ConsentChoice = "granted" | "denied";

/**
 * The banner, the footer and the GA plugin share this state.
 * The answer itself lives in utils/consent.js.
 *
 * Both values start empty on the server. SiteFooter wraps the banner in
 * <ClientOnly> so the browser can read the stored answer before showing it.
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
