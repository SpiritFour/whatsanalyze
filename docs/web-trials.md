# Invite someone to try Pro on the website

The website uses the same email and ID pair as other web logins. A trial
has its own random ID, saved in the redeeming browser. It never creates
a customer, starts a checkout, renews or unlocks the native app. Paid
Pro or Ultra wins while active. A trial runs concurrently and never
extends a paid plan.

## Before the first invitation

Deploy the matching Functions, including webTrial and all AI callers, as
well as the website. A PR preview by itself only updates the website.
webTrial uses the existing APP_ENTITLEMENT_SECRET for its IP counter.
Keep Firestore's default deny rules. Configure TTL on expireAt in
trialInvites, trialGrants and trialFeedback (and appUnlockLimits for the
existing counters). Access checks use server time independently of TTL.
Without a TTL policy, expired documents stay in storage.

## Issue a code

Use a private terminal on a trusted machine with Node 22 and your own
authorized Google Application Default Credentials for the target project.
The Admin SDK needs Firestore create permission. Never distribute a key,
grant testers database access or run this in CI. Check the project and
the site together. The example uses the **development** backend.

```sh
npm --prefix functions ci
npm --prefix functions run build
node functions/scripts/invite.mjs whatsanalyze-wrapped
```

For the released website use project ID `whatsanalyze-80665`. The two
optional arguments after the project ID are trial days (default 3) and
days to redeem (default 7), each an integer from 1 to 14. For example,
append `5 2` for five days of access if redeemed within two days.

Enter the recipient's email at the prompt. Send the code privately to
that address with the deadline, duration and the site's `/trial/` page.
Keep the code out of URLs, logs and tickets. Possession of the code and
address is the proof, so deliver it only to that mailbox. Ask them to
open the site in the browser they will keep using. Redeeming consumes
the code once, even across simultaneous requests. Clearing site data or
changing browsers loses access. There is no email recovery for a trial.

## Read feedback

During the trial and for seven days afterwards the link below the header
opens the optional survey. Each grant accepts one response. In the
matching project's Firebase console, open Firestore Database → Data →
trialFeedback and sort by receivedAt descending. Only authorized database
readers should have access. useful and easy run from 1 (not at all) to
5 (very). comment is optional plain text, at most 1,000 characters.
Responses carry no login, invite, chat or grant identifiers. Treat the
text as private and untrusted. Keep raw responses in Firestore. Summarize
anonymously outside the public repo. The TTL target is 90 days after receipt.

## Verify locally

Run the Functions build above, then the same Firestore emulator check as CI
with Java 25. The browser test uses synthetic callable responses.

```sh
npx -y firebase-tools@16.0.1 emulators:exec --project demo-refunds --only firestore 'npm --prefix functions test'
pnpm test:e2e tests/e2e/trial.spec.js
```
