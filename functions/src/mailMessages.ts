/**
 * Mail bodies the `mail` queue sends. Pure, so tests can import it without
 * Firebase. Everything that came from a customer goes through `escapeHtml`
 * before it lands in HTML.
 */

export type MailMessage = { subject: string; text: string; html: string };

export const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export type PurchaseHelp = { url: string; locale: string };

// Keep the receipt footer in the same language as the page it opens.
const helpLabels: Record<string, string> = {
  en: "Help with your purchase",
  de: "Hilfe zum Kauf",
  es: "Ayuda con tu compra",
  fr: "Aide pour votre achat",
  pt: "Ajuda com a sua compra",
  it: "Assistenza per il tuo acquisto",
  ja: "購入に関するヘルプ",
  ko: "구매 관련 도움말",
  "zh-hant": "購買相關協助",
  hi: "खरीदारी में मदद",
  he: "עזרה ברכישה",
};

function helpFooter(help?: PurchaseHelp) {
  if (!help) return { text: "", html: "" };
  const locale = Object.prototype.hasOwnProperty.call(helpLabels, help.locale)
    ? help.locale
    : "en";
  const label = helpLabels[locale];
  return {
    text: `\n\n${label}\n${help.url}`,
    html: `<p style="margin-top:24px"><a href="${escapeHtml(help.url)}" lang="${locale}" dir="auto" style="display:inline-block;font-size:14px;line-height:24px;color:#485856;text-decoration:underline">${escapeHtml(label)}</a></p>`,
  };
}

export function purchaseReceiptMessage(
  kind: "pdf" | "renewal",
  help: PurchaseHelp,
): MailMessage {
  const footer = helpFooter(help);
  const pdf = kind === "pdf";
  const body = pdf
    ? "We received your payment for the full chat PDF. Return to the tab where you paid to download it. If prompted, select the same chat export again. Please keep your chat private."
    : "Your WhatsAnalyze subscription has renewed. To cancel, open Manage Subscription on the subscription page.";
  return {
    subject: pdf
      ? "Your WhatsAnalyze PDF purchase"
      : "Your WhatsAnalyze subscription renewal",
    text: body + footer.text,
    html: `<p>${escapeHtml(body)}</p>${footer.html}`,
  };
}

export type SubscriptionConfirmation = {
  customerName: string;
  loginUrl: string;
  subscriptionId: string;
  amountPaid: string;
  renewalAmount: string;
  renewalDate: string;
};

// The plan is sold as "WhatsAnalyze Pro" on /subscribe, and the restore form
// there labels the id "Subscription ID", so the mail names both the same way.
// The billing block states what a recurring EU charge has to state: the
// amount, the renewal, and the way out.
export function subscriptionConfirmationMessage(
  d: SubscriptionConfirmation,
  help?: PurchaseHelp,
): MailMessage {
  const footer = helpFooter(help);
  const e = Object.fromEntries(
    Object.entries(d).map(([k, v]) => [k, escapeHtml(v)]),
  ) as SubscriptionConfirmation;
  return {
    subject: "Subscription Confirmation - WhatsAnalyze Pro",
    html: `<html><body>
      <h2>Welcome, ${e.customerName}!</h2>
      <p>Your subscription has been successfully created.</p>
      <p>Thank you for joining WhatsAnalyze Pro. You now have access to all premium features, including WhatsApp Wrapped.</p>
      <p><a href="${e.loginUrl}">Open your account</a></p>
      <p style="overflow-wrap:anywhere;word-wrap:break-word"><small>If the link doesn't work, copy and paste this URL into your browser:<br/>${e.loginUrl}</small></p>
      <h3>Your billing details</h3>
      <ul>
        <li>Charged today: ${e.amountPaid}</li>
        <li>Renews on ${e.renewalDate} for ${e.renewalAmount} per month</li>
        <li style="overflow-wrap:anywhere;word-wrap:break-word">Subscription ID: ${e.subscriptionId}</li>
      </ul>
      <p>You can cancel or pause anytime: open your account and choose "Manage Subscription" to reach the Stripe Customer Portal.</p>
      <p>If you have any questions, just reply to this email.</p>
      <p>Best regards,<br/>WhatsAnalyze Team</p>
      ${footer.html}
    </body></html>`,
    text: `Welcome, ${d.customerName}!\n\nYour subscription has been successfully created.\n\nThank you for joining WhatsAnalyze Pro. You now have access to all premium features, including WhatsApp Wrapped.\n\nOpen your account: ${d.loginUrl}\n\nYour billing details:\n- Charged today: ${d.amountPaid}\n- Renews on ${d.renewalDate} for ${d.renewalAmount} per month\n- Subscription ID: ${d.subscriptionId}\n\nYou can cancel or pause anytime: open your account and choose "Manage Subscription" to reach the Stripe Customer Portal.\n\nIf you have any questions, just reply to this email.\n\nBest regards,\nWhatsAnalyze Team${footer.text}`,
  };
}

/** The site's feedback form, written to `mail` by the browser. */
export function feedbackMessage(data: Record<string, unknown>): MailMessage {
  const name = String(data.name ?? "").slice(0, 200);
  const email = String(data.email ?? "").slice(0, 254);
  const text = String(data.text ?? "").slice(0, 10_000);
  const rating = String(data.rating ?? "").slice(0, 2);
  const locale = String(data.locale ?? "").slice(0, 10);
  return {
    subject: `WhatsAnalyze - New Feedback from ${name.replace(/[\r\n]+/g, " ")}`,
    text: `${name} wrote:\n\n${text}\n\nRating: ${rating}⭐️\nLanguage: ${locale}\nMail: ${email}`,
    html: `${escapeHtml(name)} wrote: <q>${escapeHtml(text)}</q><br> <b>Rating:</b> ${escapeHtml(rating)}⭐️<br> <b>Language:</b> ${escapeHtml(locale)}<br> <b>Mail:</b> ${escapeHtml(email)}`,
  };
}

/** A plain address, good enough to reply to; anything else is dropped. */
export const replyAddress = (value: unknown): string | undefined => {
  const s = String(value ?? "").trim();
  return /^[^@\s<>,;"]+@[^@\s<>,;"]+\.[^@\s<>,;"]+$/.test(s) && s.length <= 254
    ? s
    : undefined;
};
