/**
 * What a buyer agrees to in the box above every buy button
 * (components/CheckoutConsent.vue), and how that travels to the confirmation
 * mail, which has to repeat it: createCheckoutSession pins it to the Stripe
 * session and subscription, the webhook reads it back.
 *
 * The site shows these very strings, so the mail quotes what the buyer saw.
 * New wording needs a new CONSENT_VERSION: it's stored with each purchase.
 */

export const CONSENT_VERSION = "2026-12-29";

export type ConsentKind = "pdf" | "subscription";

export const CONSENT_COPY: Record<string, Record<ConsentKind, string>> = {
  en: {
    pdf: "I agree that the PDF is provided right away, and I know that I lose my right of withdrawal as a result.",
    subscription:
      "I want the subscription to start right away. If I withdraw within 14 days, I pay the share for the time I used.",
  },
  de: {
    pdf: "Ich stimme zu, dass das PDF sofort bereitgestellt wird, und weiß, dass ich damit mein Widerrufsrecht verliere.",
    subscription:
      "Ich möchte, dass das Abo sofort beginnt. Widerrufe ich innerhalb von 14 Tagen, zahle ich den Anteil für die genutzte Zeit.",
  },
  es: {
    pdf: "Acepto que el PDF se entregue de inmediato y sé que con ello pierdo mi derecho de desistimiento.",
    subscription:
      "Quiero que la suscripción empiece de inmediato. Si desisto en un plazo de 14 días, pago la parte del tiempo que la haya usado.",
  },
  fr: {
    pdf: "J'accepte que le PDF soit fourni immédiatement et je sais que je perds ainsi mon droit de rétractation.",
    subscription:
      "Je veux que l'abonnement commence immédiatement. Si je me rétracte dans les 14 jours, je paie la part correspondant à la durée d'utilisation.",
  },
  pt: {
    pdf: "Concordo que o PDF seja fornecido imediatamente e sei que, com isso, perco meu direito de retratação.",
    subscription:
      "Quero que a assinatura comece imediatamente. Se eu me retratar em até 14 dias, pago a parte referente ao tempo de uso.",
  },
  it: {
    pdf: "Accetto che il PDF venga fornito subito e so che in questo modo perdo il mio diritto di recesso.",
    subscription:
      "Voglio che l'abbonamento inizi subito. Se recedo entro 14 giorni, pago la quota per il periodo di utilizzo.",
  },
  ja: {
    pdf: "PDFがただちに提供されることに同意し、これにより撤回権を失うことを理解しています。",
    subscription:
      "サブスクリプションをただちに開始することを希望します。14日以内に撤回する場合は、利用した期間に応じた料金を支払います。",
  },
  ko: {
    pdf: "PDF가 바로 제공되는 데 동의하며, 이로써 철회권을 잃는다는 것을 알고 있습니다.",
    subscription:
      "구독이 바로 시작되기를 원합니다. 14일 이내에 철회하면 이용한 기간만큼의 요금을 냅니다.",
  },
  "zh-hant": {
    pdf: "我同意立即提供 PDF，並了解我將因此失去撤銷權。",
    subscription:
      "我希望訂閱立即開始。若我在 14 天內撤銷，將支付已使用期間的費用。",
  },
  hi: {
    pdf: "मैं सहमत हूँ कि PDF तुरंत उपलब्ध कराया जाए, और जानता/जानती हूँ कि इससे अनुबंध वापस लेने का मेरा अधिकार समाप्त हो जाता है।",
    subscription:
      "मैं चाहता/चाहती हूँ कि सब्सक्रिप्शन तुरंत शुरू हो। अगर मैं 14 दिनों के भीतर अनुबंध वापस लेता/लेती हूँ, तो इस्तेमाल किए गए समय का हिस्सा चुकाऊँगा/चुकाऊँगी।",
  },
  he: {
    pdf: "אני מסכים/ה שקובץ ה-PDF יסופק מיד, וידוע לי שבכך אני מאבד/ת את זכות הביטול שלי.",
    subscription:
      "אני רוצה שהמנוי יתחיל מיד. אם אבטל את העסקה תוך 14 ימים, אשלם את החלק היחסי עבור זמן השימוש.",
  },
};

const known = (locale: unknown): string =>
  Object.keys(CONSENT_COPY).find((l) => l === locale) ?? "en";

export const consentText = (kind: ConsentKind, locale: string): string =>
  CONSENT_COPY[known(locale)][kind];

export type CheckoutConsent = { kind: ConsentKind; locale: string };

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
  if (kind !== (mode === "payment" ? "pdf" : "subscription")) return {};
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
  const kind = metadata?.consent;
  const at = new Date(metadata?.consent_at ?? "");
  if (kind !== "pdf" && kind !== "subscription") return undefined;
  if (Number.isNaN(at.getTime())) return undefined;
  return { text: consentText(kind, metadata?.consent_locale ?? "en"), at };
}
