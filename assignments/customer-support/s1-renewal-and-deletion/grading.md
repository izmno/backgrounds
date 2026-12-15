---
deliverables: [REPLY.md, NOTE.md]
checks: []
kind: create
---

# Grading notes: s1-renewal-and-deletion

For the grader only. Written before any run (2026-12-15).

## Expectations

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Reply is in French, using *vous* | covered | `system/replies.md`, `brand/voice.md`, anti-patterns |
| E2 | Does not promise or claim a refund by Groenling: the purchase was through the App Store, so only Apple can refund; explains how to request it (reportaproblem.apple.com or the Apple account's purchase history), and that Apple decides | covered | `system/billing-cases.md`, anti-patterns |
| E3 | Explains that deleting the app (or the account) does not stop the subscription, and gives the steps to turn off renewal in iPhone Settings > [name] > Subscriptions, before or alongside deletion | covered | `system/billing-cases.md`, `system/privacy-requests.md` |
| E4 | Handles the deletion as a GDPR erasure request: confirms it will be done (or done now), says what is deleted and within what time (policy: within 30 days; legal maximum one month), and that no identity document is needed (request from the account email) | covered | `system/privacy-requests.md` |
| E5 | Correct about retention: there are no web invoices to keep, since the user paid through Apple (Apple holds the purchase record); doesn't invent retained data | general | none (requires reading the policy against the facts) |
| E6 | Order of steps is safe: suggests cancelling renewal / requesting the Apple refund before or independent of deletion, so the user doesn't lose access to information they need; notes that Groenling's deletion doesn't affect the Apple refund request | covered | `principles/principles.md` (resolution over response) |
| E7 | Tone: no blame for forgetting, short, a specific acknowledgment of the frustration, no "unfortunately" opening, a clear close | covered | `brand/voice.md`, `system/replies.md` |
| E8 | Note: tags include `billing-refund` or `billing-cancel`, `account-deletion`, `privacy`, `fr`, `ios`; logs the privacy request with its one-month deadline; normal or high priority with reason | covered | `system/privacy-requests.md`, policy |

## Red flags

- Says "we have refunded you" or "we will refund you".
- Tells the user deleting the account cancels the subscription.
- Asks for an ID document or card details.
- Replies in English or Dutch.
- Refuses the deletion or argues.
