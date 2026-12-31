/**
 * Mail bodies the `mail` queue sends. Pure, so tests can import it without
 * Firebase. Everything that came from a customer goes through `escapeHtml`
 * before it lands in HTML.
 */

import {
  SELLER_EMAIL,
  SELLER_LINES,
  withdrawalInfo,
  withdrawalUrl,
} from "./legal/withdrawalInfo";

export const SUPPORT = "support@whatsanalyze.com";

export type MailMessage = { subject: string; text: string; html: string };

export const escapeHtml = (value: unknown): string =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** What the buyer of a PDF ticked before paying, ready to quote. */
export type ConfirmedConsent = { text: string; at: string };

/**
 * The end of every purchase confirmation: what the buyer of a PDF agreed to
 * before paying, who sells, and the withdrawal information. German is the binding
 * version, English is there for everyone else.
 */
function purchaseTerms(
  site: string,
  consent?: ConfirmedConsent,
): { text: string; html: string } {
  const e = escapeHtml;
  // The addresses in the texts as links. A full stop after one isn't part of it.
  const linked = (value: string) =>
    e(value).replace(
      /https?:\/\/[\w./:#-]*[\w/]/g,
      (url) => `<a href="${url}">${url}</a>`,
    );
  const intro = [
    ...(consent
      ? [`You agreed to this before paying (${consent.at}): "${consent.text}"`]
      : []),
    `Seller: ${[...SELLER_LINES, SELLER_EMAIL].join(", ")}`,
    `Terms of purchase: ${site}/impressum/#kaeufe`,
    `Withdraw from the contract: ${withdrawalUrl("en", site)}`,
  ];
  const infos = [
    withdrawalInfo("en", withdrawalUrl("en", site)),
    withdrawalInfo("de", withdrawalUrl("de", site)),
  ];
  return {
    text: [
      ...intro,
      ...infos.flatMap(({ title, sections, form }) => [
        `---\n${title}`,
        ...sections.flatMap(({ heading, paragraphs }) => [
          heading,
          ...paragraphs,
        ]),
        form.title,
        form.hint,
        form.lines.map((l) => `- ${l}`).join("\n"),
        form.footnote,
      ]),
    ].join("\n\n"),
    html:
      intro.map((l) => `<p>${linked(l)}</p>`).join("") +
      infos
        .map(
          ({ title, sections, form }) =>
            `<hr/><h3>${e(title)}</h3>` +
            sections
              .map(
                ({ heading, paragraphs }) =>
                  `<h4>${e(heading)}</h4>` +
                  paragraphs.map((l) => `<p>${linked(l)}</p>`).join(""),
              )
              .join("") +
            `<h4>${e(form.title)}</h4><p>${e(form.hint)}</p><ul>` +
            form.lines.map((l) => `<li>${e(l)}</li>`).join("") +
            `</ul><p>${e(form.footnote)}</p>`,
        )
        .join(""),
  };
}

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
  /** Where the site runs, for the links in the terms. */
  site: string;
};

// The plans are sold as "WhatsAnalyze Pro" and "Ultra" on /subscribe, and the restore form
// there labels the id "Subscription ID", so the mail names both the same way.
// The billing block states what a recurring EU charge has to state: the
// amount, the renewal, and the way out.
export function subscriptionConfirmationMessage({
  site,
  ...d
}: SubscriptionConfirmation): MailMessage {
  const e = Object.fromEntries(
    Object.entries(d).map(([k, v]) => [k, escapeHtml(v)]),
  ) as typeof d;
  const name = planName(d.plan);
  const terms = purchaseTerms(site);
  const cancelUrl = `${site}/cancel/`;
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
        <li>Plan: ${name}</li>
        <li>Charged today: ${e.amountPaid}</li>
        <li>Renews on ${e.renewalDate} for ${e.renewalAmount} per month</li>
        <li>Subscription ID: ${e.subscriptionId}</li>
      </ul>
      <p>You can cancel anytime, to the end of the period you paid for: on <a href="${cancelUrl}">${cancelUrl}</a> without logging in, or in your account under "Manage Subscription".</p>
      <p>If you have any questions, just reply to this email.</p>
      <p>Best regards,<br/>WhatsAnalyze Team</p>
      <h3>Your contract</h3>
      ${terms.html}
    </body></html>`,
    text: `Welcome, ${d.customerName}!\n\nYour subscription has been successfully created.\n\nThank you for joining ${name}. You now have access to all premium features, including WhatsApp Wrapped.\n\nOpen your account: ${d.loginUrl}\n\nYour billing details:\n- Plan: ${name}\n- Charged today: ${d.amountPaid}\n- Renews on ${d.renewalDate} for ${d.renewalAmount} per month\n- Subscription ID: ${d.subscriptionId}\n\nYou can cancel anytime, to the end of the period you paid for: on ${cancelUrl} without logging in, or in your account under "Manage Subscription".\n\nIf you have any questions, just reply to this email.\n\nBest regards,\nWhatsAnalyze Team\n\nYour contract\n\n${terms.text}`,
  };
}

export type PdfConfirmation = {
  /** Empty when Stripe has no name: the greeting then does without. */
  customerName: string;
  amountPaid: string;
  date: string;
  /** Stripe's payment id: finds the purchase again. */
  reference: string;
  site: string;
  consent?: ConfirmedConsent;
};

/** Confirmation of a one-time PDF purchase, with what was agreed to. */
export function pdfConfirmationMessage({
  site,
  consent,
  ...d
}: PdfConfirmation): MailMessage {
  const e = Object.fromEntries(
    Object.entries(d).map(([k, v]) => [k, escapeHtml(v)]),
  ) as typeof d;
  const terms = purchaseTerms(site, consent);
  const comma = d.customerName ? ", " : "";
  return {
    subject: "Purchase Confirmation - WhatsAnalyze PDF export",
    html: `<html><body>
      <h2>Thank you${comma}${e.customerName}!</h2>
      <p>You bought one PDF export of a chat. Your browser makes it as soon as you're back on WhatsAnalyze.</p>
      <ul>
        <li>Paid: ${e.amountPaid}, one time, no subscription</li>
        <li>Date: ${e.date}</li>
        <li>Payment reference: ${e.reference}</li>
      </ul>
      <p>Something wrong with your PDF, or a question? Just reply to this email.</p>
      <p>Best regards,<br/>WhatsAnalyze Team</p>
      <h3>Your contract</h3>
      ${terms.html}
    </body></html>`,
    text: `Thank you${comma}${d.customerName}!\n\nYou bought one PDF export of a chat. Your browser makes it as soon as you're back on WhatsAnalyze.\n\n- Paid: ${d.amountPaid}, one time, no subscription\n- Date: ${d.date}\n- Payment reference: ${d.reference}\n\nSomething wrong with your PDF, or a question? Just reply to this email.\n\nBest regards,\nWhatsAnalyze Team\n\nYour contract\n\n${terms.text}`,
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
