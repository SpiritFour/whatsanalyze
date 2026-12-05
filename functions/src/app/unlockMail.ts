/**
 * The email with the code that unlocks the iOS app for a website subscriber
 * (unlock.ts), in the site's six languages. Kept free of Firebase so it can
 * be tested on its own (test/entitlement.test.mjs).
 *
 * The code is in the subject too: iOS offers a code from Mail as AutoFill
 * above the keyboard, and a glance at the notification is enough.
 */

const COPY: Record<
  string,
  { subject: string; intro: string; validity: string; ignore: string }
> = {
  en: {
    subject: "Your WhatsAnalyze code: {code}",
    intro:
      "Enter this code in the WhatsAnalyze app to use your Pro subscription on your iPhone:",
    validity: "It works for 15 minutes.",
    ignore:
      "Didn't ask for it? Then ignore this email: nothing changes without the code.",
  },
  de: {
    subject: "Dein WhatsAnalyze-Code: {code}",
    intro:
      "Gib diesen Code in der WhatsAnalyze-App ein, um dein Pro-Abo auf deinem iPhone zu nutzen:",
    validity: "Er gilt 15 Minuten.",
    ignore:
      "Du hast ihn nicht angefordert? Dann ignoriere diese E-Mail: Ohne den Code ändert sich nichts.",
  },
  es: {
    subject: "Tu código de WhatsAnalyze: {code}",
    intro:
      "Introduce este código en la app de WhatsAnalyze para usar tu suscripción Pro en tu iPhone:",
    validity: "Es válido durante 15 minutos.",
    ignore:
      "¿No lo has pedido? Ignora este e-mail: sin el código no cambia nada.",
  },
  fr: {
    subject: "Ton code WhatsAnalyze : {code}",
    intro:
      "Saisis ce code dans l'app WhatsAnalyze pour utiliser ton abonnement Pro sur ton iPhone :",
    validity: "Il est valable 15 minutes.",
    ignore:
      "Tu ne l'as pas demandé ? Ignore cet e-mail : sans le code, rien ne change.",
  },
  pt: {
    subject: "Seu código do WhatsAnalyze: {code}",
    intro:
      "Digite este código no app WhatsAnalyze para usar sua assinatura Pro no seu iPhone:",
    validity: "Ele vale por 15 minutos.",
    ignore:
      "Não pediu este código? Ignore este e-mail: nada muda sem o código.",
  },
  it: {
    subject: "Il tuo codice WhatsAnalyze: {code}",
    intro:
      "Inserisci questo codice nell'app WhatsAnalyze per usare il tuo abbonamento Pro sul tuo iPhone:",
    validity: "Vale per 15 minuti.",
    ignore:
      "Non l'hai richiesto? Ignora questa e-mail: senza il codice non cambia nulla.",
  },
};

export const UNLOCK_MAIL_LANGUAGES = Object.keys(COPY);

/** The Trigger Email extension's `message`, for a `mail` document. */
export function unlockCodeMessage(
  code: string,
  language: string | undefined,
): { subject: string; text: string; html: string } {
  const copy = COPY[language ?? "en"] ?? COPY.en;
  const spaced = `${code.slice(0, 3)} ${code.slice(3)}`;
  return {
    subject: copy.subject.replace("{code}", code),
    text: `${copy.intro}\n\n${spaced}\n\n${copy.validity}\n\n${copy.ignore}\n\nWhatsAnalyze`,
    html:
      `<p>${copy.intro}</p>` +
      `<p style="font-size:28px;font-weight:700;letter-spacing:4px;font-family:ui-monospace,Menlo,monospace">${spaced}</p>` +
      `<p>${copy.validity}</p>` +
      `<p style="color:#888;font-size:12px">${copy.ignore}</p>` +
      `<p>WhatsAnalyze</p>`,
  };
}
