/**
 * The withdrawal information (Widerrufsbelehrung) and the model form, shown
 * on /impressum and sent with every purchase confirmation. One source, so the
 * page and the mails can't drift apart.
 *
 * The wording is the official one (Anlagen 1 and 2 to Art. 246a EGBGB, and
 * Annex I to Directive 2011/83/EU for English) with our details filled in:
 * change it only together with those. German is the binding version.
 */

export const SELLER_LINES = [
  "WhatsAnalyze GbR",
  "c/o Spirit Four",
  "Bavariafilmplatz 7, Gebäude 49",
  "82031 Grünwald",
];
export const SELLER_EMAIL = "info@whatsanalyze.com";
const SELLER = `${SELLER_LINES.join(", ")}, ${SELLER_EMAIL}`;

export const SITE_URL = "https://whatsanalyze.com";

/** Languages the page exists in; anything else gets the English one. */
export const withdrawalUrl = (
  locale: string = "en",
  site: string = SITE_URL,
): string => `${site}${locale === "en" ? "" : `/${locale}`}/withdrawal/`;

export type LegalSection = { heading: string; paragraphs: string[] };
export type WithdrawalInfo = {
  title: string;
  sections: LegalSection[];
  form: { title: string; hint: string; lines: string[]; footnote: string };
};

export function withdrawalInfo(
  language: "de" | "en",
  url: string = withdrawalUrl(language),
): WithdrawalInfo {
  if (language === "de") {
    return {
      title: "Widerrufsbelehrung",
      sections: [
        {
          heading: "Widerrufsrecht",
          paragraphs: [
            "Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.",
            `Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (${SELLER}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.`,
            `Sie können Ihr Widerrufsrecht auch online unter ${url} ausüben. Wenn Sie diese Online-Funktion nutzen, übermitteln wir Ihnen auf einem dauerhaften Datenträger (z. B. durch eine E-Mail) unverzüglich eine Eingangsbestätigung mit Informationen zum Inhalt der Widerrufserklärung sowie dem Datum und der Uhrzeit ihres Eingangs.`,
            "Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.",
          ],
        },
        {
          heading: "Folgen des Widerrufs",
          paragraphs: [
            "Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.",
            "Haben Sie verlangt, dass die Dienstleistungen während der Widerrufsfrist beginnen sollen, so haben Sie uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.",
          ],
        },
        {
          heading: "Vorzeitiges Erlöschen beim PDF-Export",
          paragraphs: [
            "Beim PDF-Export erlischt das Widerrufsrecht, sobald wir mit der Bereitstellung begonnen haben, wenn Sie dem vorher ausdrücklich zugestimmt und bestätigt haben, dass Sie dadurch Ihr Widerrufsrecht verlieren.",
          ],
        },
      ],
      form: {
        title: "Muster-Widerrufsformular",
        hint: "(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)",
        lines: [
          `An ${SELLER}:`,
          "Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)",
          "Bestellt am (*)/erhalten am (*)",
          "Name des/der Verbraucher(s)",
          "Anschrift des/der Verbraucher(s)",
          "Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)",
          "Datum",
        ],
        footnote: "(*) Unzutreffendes streichen.",
      },
    };
  }
  return {
    title: "Withdrawal information",
    sections: [
      {
        heading: "Right of withdrawal",
        paragraphs: [
          "You have the right to withdraw from this contract within 14 days without giving any reason. The withdrawal period will expire after 14 days from the day of the conclusion of the contract.",
          `To exercise the right of withdrawal, you must inform us (${SELLER}) of your decision to withdraw from this contract by an unequivocal statement (e.g. a letter sent by post or e-mail). You may use the attached model withdrawal form, but it is not obligatory.`,
          `You can also exercise your right of withdrawal online at ${url}. If you use this online feature, we will send you an acknowledgement of receipt of the withdrawal on a durable medium (e.g. by email), including its content and the date and time of its submission, without undue delay.`,
          "To meet the withdrawal deadline, it is sufficient for you to send your communication concerning your exercise of the right of withdrawal before the withdrawal period has expired.",
        ],
      },
      {
        heading: "Effects of withdrawal",
        paragraphs: [
          "If you withdraw from this contract, we shall reimburse to you all payments received from you, including the costs of delivery (with the exception of the supplementary costs resulting from your choice of a type of delivery other than the least expensive type of standard delivery offered by us), without undue delay and in any event not later than 14 days from the day on which we are informed about your decision to withdraw from this contract. We will carry out such reimbursement using the same means of payment as you used for the initial transaction, unless you have expressly agreed otherwise; in any event, you will not incur any fees as a result of such reimbursement.",
          "If you requested to begin the performance of services during the withdrawal period, you shall pay us an amount which is in proportion to what has been provided until you have communicated us your withdrawal from this contract, in comparison with the full coverage of the contract.",
        ],
      },
      {
        heading: "Early expiry for the PDF export",
        paragraphs: [
          "For the PDF export, the right of withdrawal expires as soon as we have begun to provide it, if you expressly agreed to this beforehand and confirmed that you lose your right of withdrawal as a result.",
        ],
      },
    ],
    form: {
      title: "Model withdrawal form",
      hint: "(complete and return this form only if you wish to withdraw from the contract)",
      lines: [
        `To ${SELLER}:`,
        "I/We (*) hereby give notice that I/We (*) withdraw from my/our (*) contract of sale of the following goods (*)/for the provision of the following service (*)",
        "Ordered on (*)/received on (*)",
        "Name of consumer(s)",
        "Address of consumer(s)",
        "Signature of consumer(s) (only if this form is notified on paper)",
        "Date",
      ],
      footnote: "(*) Delete as appropriate.",
    },
  };
}
