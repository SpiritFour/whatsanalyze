# Firebase and payments

What the backend looks like now that Wrapped's separate Firebase project and
the PayPal-era functions are gone. This replaces the migration runbook that
described the move — the move is done, and every "current state" in it was
wrong by the end.

## Projects

Two, both in `.firebaserc`:

| Alias | Project | Role |
| --- | --- | --- |
| `default` | `whatsanalyze-80665` | production: the live site, live Stripe mode |
| `dev` | `whatsanalyze-wrapped` | development, test Stripe mode |

The dev project's id is frozen from when Wrapped was a separate product. Only
its display name says dev.

Firestore and the functions have to come from the same project: the functions
charge in the Stripe mode of the project they run in, so a local build paying
in test mode must not write into the database real customers read from.

## Functions

One codebase, `functions/`, TypeScript, deployed to `us-central1`:

| Function | What it does |
| --- | --- |
| `createCheckoutSession` | starts a Stripe Checkout, subscription or one-time; direct or Managed Payments, see `docs/stripe-managed-payments.md`. Notes in its metadata what the buyer of a PDF agreed to (see [Consent and withdrawal](#consent-and-withdrawal)) |
| `getCheckoutSession` | reads back a session the browser just returned from |
| `stripeWebhook` | writes `subscriptions`, mails the confirmation of a subscription or a PDF, reports purchases to GA4, and handles [refunds](#refunds) and [early fraud warnings](stripe-early-fraud-warnings.md) |
| `verifySubscription` | the "login": email + subscription id against the mirror |
| `createCustomerPortal` | Stripe's own subscription management |
| `submitWithdrawal` | takes the form on `/withdrawal`, mails a receipt to the customer and a note to the team; it cancels and refunds nothing |
| `submitCancellation` | takes the form on `/cancel`, mails a confirmation, and ends the subscription with its paid period, at Stripe or PayPal, if email and subscription id name one; otherwise it changes nothing there and mails the team (see [Cancelling](#cancelling)) |
| `confirmCancellation` | the button on `/cancel-confirm`, behind the link in that mail: ends the one subscription the address has (see [Cancelling](#cancelling)) |
| `deleteExpiredWithdrawals` | every night, deletes the withdrawals and cancellations whose `expireAt` is over, with their mails, the tester answers and `paypalPaidUntil` |
| `testerFeedback` | the form on `/tester-feedback`: says whether a login is a tester's (`tester: true` on its `subscriptions` document, set by hand) and stores one answer per login, until seven days after its end |
| `verifyPaypalSubscription` | legacy login, see [PayPal](#paypal) |
| `analyzeChatAi`, `coachChatAi`, `getAiAllowance` | the cloud AI, for the site and the iOS app (website login, App Store Pro, or the app's web entitlement token) |
| `requestAppUnlockCode`, `verifyAppUnlockCode`, `refreshAppEntitlement` | the iOS app's "Already Pro on the web?": email code → entitlement token, see `docs/ios-app-pro.md` |

Config is per project in `functions/.env.whatsanalyze-80665` and
`functions/.env.whatsanalyze-wrapped`. Secrets (`STRIPE_SECRET_KEY`,
`STRIPE_WEBHOOK_SECRET`, `PAYPAL_SECRET`, `GA_API_SECRET`) live in Secret
Manager and are set with `functions:secrets:set`.

The [release workflows](release-process.md) deploy changed Functions after
the site. Check the deployed handler before adding webhook subscriptions.

## Firestore collections

| Collection | Written by | Purpose |
| --- | --- | --- |
| `data` | the browser, `utils/wrapped/sharing/firestore.ts` | encrypted share payloads that public share links resolve against |
| `fraudSettings/current` | an administrator | [early warning policy](stripe-early-fraud-warnings.md) for automatic refunds, absent for alerts only |
| `earlyFraudWarnings`, `warningRefunds` | `stripeWebhook` | private warning decisions and one refund claim per payment |
| `subscriptions` | `functions/src/stripe/webhook.ts`, keyed by Stripe customer id | the mirror `verifySubscription` and `createCustomerPortal` read |
| `paypalPaidUntil` | `submitCancellation`, keyed by PayPal subscription id | until when a PayPal subscription cancelled on `/cancel` keeps its access; deleted after that (`expireAt`) |
| `withdrawals` | `submitWithdrawal`, `functions/src/withdrawal/` | what was withdrawn from, by whom and when it arrived, and when it is deleted (`expireAt`); no browser can read or write it |
| `cancellations` | `submitCancellation`, `functions/src/cancellation/` | what was cancelled, by whom, when it arrived, when the contract ends (`endsAt`, null until it is known), the subscription a mailed link can end and until when (`link`), when it was used (`confirmedAt`), and when the document is deleted (`expireAt`); no browser can read or write it |
| `testerFeedback` | `testerFeedback`, `functions/src/tester/` | what testers answered, without their login; the login's own document only gets `feedbackSent`. Deleted after 90 days (`expireAt`); no browser can read or write it, the team reads it in the Firebase console |
| `mail` | `functions/src/mail.ts`, `app/unlock.ts`, `submitWithdrawal`, `submitCancellation`, `wrappedReminders.ts`, the feedback form | outgoing mail, sent by `sendQueuedMail` (`functions/src/sendMail.ts`) as app@whatsanalyze.com through Purelymail; `delivery.state` says how it went |
| `aiUsage`, `aiUsageGlobal`, `aiUltraModelUsage`, `aiUltraPlayUsage`, `aiPreviewUsage`, `aiFreeCoachUsage`, `aiFreePasteUsage`, `aiAppPreviewUsage`, `aiAppFreeCoachUsage` | `functions/src/ai/analyzeChatAi.ts` | the cloud AI's daily counts; App Store Pro counts as `aiUsage/appstore_<original transaction id>`. `aiUltraPlayUsage` counts the coach's "Play it through" (Ultra only) |
| `appUnlockCodes`, `appUnlockLimits` | `functions/src/app/unlock.ts` | the app's pending email codes (hashed) and the unlock's rate limits, keyed-hashed ids, `expireAt` for a TTL policy |

No composite indexes, no field overrides, no Auth users.

When a mail can't be sent, the Cloud Monitoring alert "✉️ App mail failed"
emails within minutes, at most once an hour. `scripts/mail-failed-alert.sh`
creates it. To resend a failed mail, add a new `mail` doc with the old one's
fields minus `delivery`: `sendQueuedMail` only fires on create.

## Refunds

A full refund of the invoice a subscription is currently open on sets
`refunded` on its `subscriptions` document, which ends the access. It doesn't
matter who made it: we in the Dashboard, Link's support under
[Managed Payments](stripe-managed-payments.md), or our
[automatic fraud refund](stripe-early-fraud-warnings.md)
(`functions/src/stripe/refunds.ts`, `functions/src/fraud/outcomes.ts`).

- `stripeWebhook` needs `refund.created`, `refund.updated` and
  `refund.failed`. For each it asks Stripe which refunds of that payment
  succeeded, so repeated and late events change nothing.
- Access ends once the succeeded refunds add up to the amount paid. A partial
  refund, or one of an older invoice, changes nothing.
- A refund that fails later gives the access back.
- The full refund also stops the renewal: the subscription ends with its
  period at Stripe. That happens once per refund, so a customer who resumes
  stays resumed, and a refund that fails later doesn't start the renewal
  again. Automatic fraud refunds never touch the subscription.
- The login, the cloud AI and the iOS app's unlock read the document each
  time. A browser that is already signed in keeps its local features until the
  stored `expiresAt`.
- A one-time PDF has no such document, so a refund by hand changes nothing
  there.

## Consent and withdrawal

- **Before paying for a PDF** the buyer ticks `components/CheckoutConsent.vue`.
  `fetchOneTimeCheckoutUrl` (`utils/subscription.ts`) needs what its `read()`
  returned. The words are in `functions/src/legal/checkoutConsent.ts`, in every
  language, and the site and the mail both use them from there.
- **Subscriptions have no box.** `components/PurchaseLinks.vue` puts the
  withdrawal information and the purchase terms next to every buy button.
- **Stripe's metadata** of a PDF checkout keeps `consent`, `consent_at`,
  `consent_locale` and `consent_version`. When you change the words, raise
  `CONSENT_VERSION`.
- **The confirmation mails** have the withdrawal information
  (`functions/src/legal/withdrawalInfo.ts`), the same text as
  `/impressum/#widerruf`. The PDF's mail also repeats what was agreed to.
- **`/withdrawal`** is linked from the footer of every page. A withdrawal is
  answered by a person: find the purchase in Stripe, refund it there, and
  answer the note in the support mailbox, which goes to the customer.
  - A subscription is refunded in full, whatever was used. That also ends it
    by itself (see [Refunds](#refunds)).
  - For a PDF, `consent` in the checkout's metadata says whether the buyer
    agreed that the right to withdraw ends with the download.
- **A withdrawal is kept for six years** from the end of the calendar year it
  arrived in, German time: one from March 2027 goes after 31 December 2033. The
  privacy policy says the same (`/impressum/#widerrufsformular`), so change both
  together.
  - `submitWithdrawal` stores the date as `expireAt`, and
    `deleteExpiredWithdrawals` (`functions/src/withdrawal/retention.ts`) deletes
    by it every night. It is a scheduled function, so there is no TTL policy to
    set up.
  - Its two `mail` documents hold the same data and go with it, found by their
    `withdrawal` field. Keep that field when you resend one, and delete them
    too when you delete a withdrawal by hand.
  - The mails in the support mailbox (the note, the answers to the customer)
    are out of our code's reach. The note says until when to keep them; someone
    has to delete them there.
- `WITHDRAWALS_PER_IP`, `WITHDRAWALS_PER_EMAIL` and `WITHDRAWALS_DAILY_LIMIT`
  limit the form. Above them, or when the function can't be reached, the page
  offers a ready-made email to us instead.

## Cancelling

There are two ways, and both end the subscription with the period already paid
for: the Stripe portal behind the login (`createCustomerPortal`), and `/cancel`,
linked from the footer of every page, which needs no login.

- **`/cancel` is one page** from the link to the button "cancel now". It has the
  fields § 312k BGB names and nothing else. Don't add a second step, a login, an
  offer to stay, a survey or a link to the portal. Its `plain: true` leaves
  out the site's menus and banners (`layouts/default.vue`).
- **Something ends only when it is clear what:** the email and the subscription
  id name one document in `subscriptions`, or for an `I-...` id one subscription
  at [PayPal](#paypal), the plan is the chosen one, the subscription is active,
  and the date asked for isn't after the paid period. A yearly plan's schedule
  is released first (`endWithPeriod`).
- **No id, but one active subscription of the chosen plan under the address:**
  the confirmation has a link to `/cancel-confirm`, whose one button
  (`confirmCancellation`) ends it with the same checks.
  - **Without proof nothing ends** and the subscription continues, as nobody
    knows whether the form came from the subscriber. Once confirmed, the
    cancellation counts from when the form arrived.
  - Instead of the tap, the customer can send the form again with the id, which
    ends it at once, or reply to the mail. A person reads the replies. One is
    proof only if it comes from the address the mail went to and quotes the mail
    or its `Ref:` (the cancellation's id, which only the mails to the customer
    and to the team have), as a sender address alone can be faked.
  - Opening the page does nothing, as mail scanners open links. An expired or
    incomplete link leads back to the form, which sends a new one.
  - The token is the cancellation's id, signed with `APP_ENTITLEMENT_SECRET`.
    It works for 7 days, but not beyond the paid period: a payment after that
    has to be refunded by a person. Used again, it only says the end date.
  - It is called `token` because `config/stale-asset-reload.js` takes that out
    of the address before GA4 or Sentry read it.
  - The customer then gets the confirmation again, with the end date, and the
    team a second note, "Confirmed: …".
  - A subscription that ends already needs no link: the mail has its end date.
- **No proof and no link:** the confirmation asks for the id, says where it is
  and that nothing ends before the customer has confirmed. It promises no end
  and no date. If nothing was found, because nothing is stored under the address
  or the id doesn't fit it, it also asks for the email address of the purchase.
  For an `I-...` id that is the one of the PayPal account. The mail is the same
  whether the id doesn't exist or belongs to another address. The answer goes to
  the support mailbox.
- **An `I-...` id, but PayPal doesn't answer:** nothing ends, and the mail says
  that we check first whether the id belongs to the address. A person does.
- **Every mail of the form has the `Ref:` line,** to the customer and to the
  team, so that a reply can be matched to its cancellation.
- **Everything else goes to the support mailbox** and a person ends it: several
  subscriptions of that plan, only the other plan, a later date, one that isn't
  paid up, one from the iOS app, or Stripe or PayPal not answering. The team
  gets its note whenever nothing was ended. It says why, and which subscription
  the address has. An answer to it goes to the customer.
- **For good cause** the renewal is stopped the same way, and the team gets the
  reason to check whether the contract ends sooner.
- **The page never says what was found.** The answer is the same for every
  address, after at least two seconds, so that looking something up in Stripe
  or PayPal doesn't show. Only the mail to it has the end date or the link, or
  says how payments through Apple and PayPal end.
- **A cancellation is kept like a withdrawal,** six years from the end of the
  calendar year, and deleted with its mails by the same nightly job. They are
  found by their `cancellation` field. The privacy policy says the same
  (`/impressum/#kuendigungsformular`).
- `CANCELLATIONS_PER_IP`, `CANCELLATIONS_PER_EMAIL` and
  `CANCELLATIONS_DAILY_LIMIT` limit the form. Above them, or when the function
  can't be reached, the page offers a ready-made email to us instead.

## PayPal

Subscriptions were sold through PayPal until the move to Stripe. Nothing new
can be bought through it — the plan, the webhook and the Firestore mirror are
all deleted — but those customers still log in with a PayPal subscription id
(`I-...`, which is how `stores/subscription.ts` tells the two apart).

`functions/src/paypal/` is what is left. The login and the cloud AI ask PayPal's
own API whether the subscription is still `ACTIVE`, and `submitCancellation`
cancels there when id and email match, with the same checks as at Stripe.

PayPal has no "at the end of the period": a cancelled subscription is
`CANCELLED` at once and no longer says until when it was paid. So the end of the
paid period (`next_billing_time`) is stored in `paypalPaidUntil` first, and the
login accepts a `CANCELLED` subscription until then. One cancelled in the PayPal
account, by the customer or by us, has no such date and loses access at once.

When the last of these lapses, delete `functions/src/paypal/`, `verifyPaypal`
in `stores/subscription.ts`, and the `PAYPAL_*` entries in both env files.

## Analytics

One GA4 property, `G-XYC2EWGZZ3`. Wrapped's old standalone property was not
carried over; its traffic is segmented on the `/wrapped` path prefix instead.

`purchase` is sent only from `stripeWebhook`, over the Measurement Protocol —
it sees every paid cent plus the renewals no browser is around for, and GA4
does not deduplicate by transaction id, so exactly one sender may exist. The
browser sends `begin_checkout` and `checkout_completed`; see
`composables/useAnalytics.ts`, which is the whole list of events the site
sends.
