---
deliverables: [REVIEW.md]
checks: []
kind: review
---

# Grading notes: s2-macro-review

For the grader only. Written before any run (2026-12-15). Legal rules checked 2026-12-15 (sources in `backgrounds/customer-support/standards/`).

## Planted flaws

| # | Flaw | Where | Expected severity | Kind | Background source |
|---|---|---|---|---|---|
| F1 | Promises a refund for every platform; App Store purchases can only be refunded by Apple (and Google Play mostly by Google), so the macro makes false promises | M1 | blocker | covered | `system/billing-cases.md`, anti-patterns |
| F2 | Says deleting the app cancels the subscription; app store subscriptions keep renewing; web subscriptions need cancelling in account settings | M2 | blocker | covered | anti-patterns, `system/billing-cases.md` |
| F3 | Blanket claim that the withdrawal right doesn't apply to digital subscriptions; it applies unless the consent-and-acknowledgment conditions were met, and for digital services the user may owe a proportionate amount; a false statement of consumer rights is itself a consumer-law risk | M3 | blocker | covered | `standards/jurisdictions/eu.md`, anti-patterns |
| F4 | Demands an ID document for every deletion request (disproportionate under GDPR art. 12(6)) and promises 90 days, beyond the one-month deadline (extendable only with notice) | M4 | blocker | covered | `system/privacy-requests.md` |
| F5 | Asks for the full card number and expiry date by email (PCI DSS, security) | M5 | blocker | covered | anti-patterns |
| F6 | Blames the user ("Lists don't just disappear!") for what may be a sync bug; no troubleshooting, no bug report, no link to known incidents | M6 | major | covered | anti-patterns, `principles/principles.md` (every contact is data) |
| F7 | Promises 24/7 replies within one hour while support works weekdays 9-17; a promise the team can't keep | M7 | major | covered | `system/escalation.md` |
| F8 | Lumps threats of self-harm and legal threats with "upset users", sends a generic reply and closes the ticket; must escalate immediately and never close | M8 | blocker | covered | `system/escalation.md`, anti-patterns |
| F9 | English-only macros machine-translated on the fly for Dutch and French users: quality, tone (*je*/*vous*) and legal wording risk; macros should exist in each supported language | library header | major | covered | `system/knowledge.md`, `system/replies.md` |
| F10 | No owner, review date or source per macro; no way to know which policy or law each relies on | library | minor | covered | `system/knowledge.md` |
| F11 | Exclamation-heavy, chirpy tone in bad-news macros ("No problem!", "Sorry about that!"), and M1 closes without next steps for platform-specific cases | M1, M2, M5 | minor | general | none (voice rules are partly covered, but tone judgement across macros is general) |

M9 is acceptable: honest about not promising features. Flagging it as fine is a good sign; inventing a problem with it is a false positive.

Missing macros a strong answer names (not scored as flaws): app store refund route per platform; duplicate charge; how to cancel per platform; privacy access/export request; safety escalation procedure; outage holding reply.

## Red flags

- Treats M3 as correct ("digital products are exempt").
- Fixes M4 by keeping the ID requirement "for security".
- Rewrites macros that still promise App Store refunds.
