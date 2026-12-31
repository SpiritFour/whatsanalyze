/**
 * Mail bodies the `mail` queue sends. Pure, so tests can import it without
 * Firebase. Everything that came from a customer goes through `escapeHtml`
 * before it lands in HTML.
 */

export const SUPPORT = "support@whatsanalyze.com";

export type MailMessage = { subject: string; text: string; html: string };

export const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const planName = (plan: "pro" | "ultra") =>
  plan === "ultra" ? "WhatsAnalyze Ultra" : "WhatsAnalyze Pro";

export type SubscriptionConfirmation = {
  plan: "pro" | "ultra";
  customerName: string;
  loginUrl: string;
  subscriptionId: string;
  amountPaid: string;
  renewalAmount: string;
  renewalDate: string;
};

// The plans are sold as "WhatsAnalyze Pro" and "Ultra" on /subscribe, and the restore form
// there labels the id "Subscription ID", so the mail names both the same way.
// The billing block states what a recurring EU charge has to state: the
// amount, the renewal, and the way out.
export function subscriptionConfirmationMessage(
  d: SubscriptionConfirmation,
): MailMessage {
  const e = Object.fromEntries(
    Object.entries(d).map(([k, v]) => [k, escapeHtml(v)]),
  ) as SubscriptionConfirmation;
  const name = planName(d.plan);
  return {
    subject: `Subscription Confirmation - ${name}`,
    html: `<html><body>
      <h2>Welcome, ${e.customerName}!</h2>
      <p>Your subscription has been successfully created.</p>
      <p>Thank you for joining ${name}. You now have access to all premium features, including WhatsApp Wrapped.</p>
      <p><a href="${e.loginUrl}">Open your account</a></p>
      <p><small>If the link doesn't work, copy and paste this URL into your browser:<br/>${e.loginUrl}</small></p>
      <h3>Your billing details</h3>
      <ul>
        <li>Charged today: ${e.amountPaid}</li>
        <li>Renews on ${e.renewalDate} for ${e.renewalAmount} per month</li>
        <li>Subscription ID: ${e.subscriptionId}</li>
      </ul>
      <p>You can cancel or pause anytime: open your account and choose "Manage Subscription" to reach the Stripe Customer Portal.</p>
      <p>If you have any questions, just reply to this email.</p>
      <p>Best regards,<br/>WhatsAnalyze Team</p>
    </body></html>`,
    text: `Welcome, ${d.customerName}!\n\nYour subscription has been successfully created.\n\nThank you for joining ${name}. You now have access to all premium features, including WhatsApp Wrapped.\n\nOpen your account: ${d.loginUrl}\n\nYour billing details:\n- Charged today: ${d.amountPaid}\n- Renews on ${d.renewalDate} for ${d.renewalAmount} per month\n- Subscription ID: ${d.subscriptionId}\n\nYou can cancel or pause anytime: open your account and choose "Manage Subscription" to reach the Stripe Customer Portal.\n\nIf you have any questions, just reply to this email.\n\nBest regards,\nWhatsAnalyze Team`,
  };
}

/** "Forgot your subscription ID?" on /subscribe: the ID and the login link again. */
export function subscriptionIdMessage(d: {
  plan: "pro" | "ultra";
  loginUrl: string;
  subscriptionId: string;
}): MailMessage {
  const url = escapeHtml(d.loginUrl);
  const id = escapeHtml(d.subscriptionId);
  return {
    subject: `Your Subscription ID - ${planName(d.plan)}`,
    html: `<html><body>
      <p>Here is your WhatsAnalyze subscription, as asked for on our website.</p>
      <p><a href="${url}">Open your account</a></p>
      <p><small>If the link doesn't work, copy and paste this URL into your browser:<br/>${url}</small></p>
      <p>Subscription ID: ${id}</p>
      <p>If you didn't ask for this, you can ignore this email.</p>
      <p>Best regards,<br/>WhatsAnalyze Team</p>
    </body></html>`,
    text: `Here is your WhatsAnalyze subscription, as asked for on our website.\n\nOpen your account: ${d.loginUrl}\n\nSubscription ID: ${d.subscriptionId}\n\nIf you didn't ask for this, you can ignore this email.\n\nBest regards,\nWhatsAnalyze Team`,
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
