/**
 * What a buyer of a PDF agrees to in the box above the buy button
 * (components/CheckoutConsent.vue), and how that travels to the confirmation
 * mail, which has to repeat it: createCheckoutSession pins it to the Stripe
 * session, the webhook reads it back. Subscriptions ask for nothing: whoever
 * withdraws from one gets everything back.
 *
 * The site shows these very strings, so the mail quotes what the buyer saw.
 * New wording needs a new CONSENT_VERSION: it's stored with each purchase.
 */

export const CONSENT_VERSION = "2026-12-29";

export const CONSENT_COPY: Record<string, string> = {
  en: "I agree that the PDF is provided right away, and I know that I lose my right of withdrawal as a result.",
  de: "Ich stimme zu, dass das PDF sofort bereitgestellt wird, und weiß, dass ich damit mein Widerrufsrecht verliere.",
  es: "Acepto que el PDF se entregue de inmediato y sé que con ello pierdo mi derecho de desistimiento.",
  fr: "J'accepte que le PDF soit fourni immédiatement et je sais que je perds ainsi mon droit de rétractation.",
  pt: "Concordo que o PDF seja fornecido imediatamente e sei que, com isso, perco meu direito de retratação.",
  it: "Accetto che il PDF venga fornito subito e so che in questo modo perdo il mio diritto di recesso.",
  ja: "PDFがただちに提供されることに同意し、これにより撤回権を失うことを理解しています。",
  ko: "PDF가 바로 제공되는 데 동의하며, 이로써 철회권을 잃는다는 것을 알고 있습니다.",
  "zh-hant": "我同意立即提供 PDF，並了解我將因此失去撤銷權。",
  hi: "मैं सहमत हूँ कि PDF तुरंत उपलब्ध कराया जाए, और जानता/जानती हूँ कि इससे अनुबंध वापस लेने का मेरा अधिकार समाप्त हो जाता है।",
  he: "אני מסכים/ה שקובץ ה-PDF יסופק מיד, וידוע לי שבכך אני מאבד/ת את זכות הביטול שלי.",
};

const known = (locale: unknown): string =>
  Object.keys(CONSENT_COPY).find((l) => l === locale) ?? "en";

export const consentText = (locale: string): string =>
  CONSENT_COPY[known(locale)];

export type CheckoutConsent = { kind: "pdf"; locale: string };

/**
 * The consent as Stripe metadata. Empty when none came along, as from a page
 * cached before the box existed: the purchase goes through, and the mail then
 * claims no consent. The time is the server's, not the browser's.
 */
export function consentMetadata(
  consent: unknown,
  mode: "payment" | "subscription",
  now: Date = new Date(),
): Record<string, string> {
  const { kind, locale } = (consent ?? {}) as Partial<CheckoutConsent>;
  if (mode !== "payment" || kind !== "pdf") return {};
  return {
    consent: kind,
    consent_at: now.toISOString(),
    consent_locale: known(locale),
    consent_version: CONSENT_VERSION,
  };
}

export type GivenConsent = { text: string; at: Date };

/** The consent pinned to a purchase, in the words and at the time it was given. */
export function consentFromMetadata(
  metadata: Record<string, string> | null | undefined,
): GivenConsent | undefined {
  const at = new Date(metadata?.consent_at ?? "");
  if (metadata?.consent !== "pdf" || Number.isNaN(at.getTime()))
    return undefined;
  return { text: consentText(metadata.consent_locale ?? "en"), at };
}
