# Product decisions

What the four of us have decided, so that nobody's agent reverses it by
accident. One line per decision, newest first within each area. To change
one, raise it in an issue or a PR and update the line once it's agreed.
Price changes, selling the product and new partners need three of the four
partners (GbR agreement, 2026-12-07).

## Home page and landing pages

| Date | Decision | Who |
| --- | --- | --- |
| 2026-12-07 | `/` stays a WhatsApp page: title, H1 and copy speak to WhatsApp. Other messengers get their own pages (`/signal-chat-analyzer`, `/telegram-chat-analyzer`, …) and one small "works with" row on `/`. Revisit merging when a messenger page earns real search traffic. | Adrian; the small row agreed with Moritz and Paul |
| 2026-12-07 | Every analyzer page offers the sample chat (Emma & Leo) next to the upload button, and a test guards it. | Adrian, Moritz |
| 2026-12-07 | The upload box stays on screen after an analysis, so a second chat can be loaded without a reload. | Adrian, Moritz |
| 2026-12-03 | Other messengers live under the WhatsAnalyze brand, not as separate products or domains. | Moritz, Adrian, Paul |

## Money and nudging

| Date | Decision | Who |
| --- | --- | --- |
| 2026-12-07 | The GbR starts as a Kleinunternehmer (§19 UStG): invoices carry no VAT until revenue passes the threshold. Set up Stripe invoices accordingly; App Store sales are invoiced by Apple. | Adrian, all four |
| 2026-12-04 | The AI features lead the nudging: they drive the subscription and retention. The PDF is a one-time cross-sell and its prompt is not moved to the top of the results. (Moritz sees the PDF as more important; revisit with the numbers.) | Adrian |
| 2026-12-03 | Wrapped stays free in December, without a per-day limit. Check mid-December whether Wrapped visitors go on to use the AI and subscribe; Sebastian wants a daily limit if not. | Adrian, open for Sebastian |
| 2026-11-03 | Prices: Pro €9.99/month with a €4.99 first month, full PDF €7.99 once. Every price lives in `utils/pricing.ts`. | Adrian |
| 2026-11 | Free cloud AI preview: 400 a day in production. Free coach replies: 3 per IP and 600 a day. | Adrian |
| 2026-11-03 | Never claim "zero retention" for the cloud AI: it uses OpenAI `store: false`, which is not zero data retention. Name the provider where the chat leaves the device. | Adrian |

## iOS app (SpiritFour/whatsanalyze-ios)

| Date | Decision | Who |
| --- | --- | --- |
| 2026-12-03 | Pro is sold through App Store in-app purchase. Web subscribers unlock the app with their email and a 6-digit code. No Stripe link-out for now. | Adrian |
| 2026-12-03 | App prices match the web, plus a yearly plan at €59.99. | Adrian |
| 2026-12-03 | The app gets cloud AI like the web, and every web tool. | Adrian |
| 2026-12-02 | No Android app until the iOS app has proven itself. | Adrian |
| 2026-12-02 | Release only once the app is solid and checked against Apple's guidelines. | Adrian, Moritz |

## How we work

| Date | Decision | Who |
| --- | --- | --- |
| 2026-12-08 | No code owners. Any partner may change any part and merge it, as long as the PR states the reasoning and the numbers. | Adrian |
| 2026-12-02 | Ideas and bugs go into GitHub issues, so they are in one place. | Moritz |
| 2026-12-02 | No standing meetings. | Moritz |
