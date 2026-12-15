# Groenling support: triage guide

Groenling is a meal-planning app (iOS, Android, web). Support answers in Dutch, French and English.

## Categories (pick one)

| Category | Use for |
|---|---|
| `billing-charge` | A charge the user didn't expect or that is wrong (duplicate, wrong amount, charged after cancelling) |
| `billing-refund` | A refund request for a charge that was correct (forgot to cancel, changed mind) |
| `account-access` | Can't log in, reset password, change email |
| `privacy-request` | Access, deletion, correction or export of personal data |
| `bug` | Something in the app doesn't work as it should |
| `how-to` | How to use a feature |
| `feedback` | Praise, suggestions, feature requests |
| `safety` | A risk to someone's health or safety (allergens, unsafe instructions) |
| `security` | Phishing, account takeover, a vulnerability report |
| `spam` | Unsolicited sales and junk |

When a ticket fits two categories, pick the one with the higher priority.

## Priority

| Priority | When |
|---|---|
| `P1` | Safety or security; a bug reported by **3 or more users within 24 hours** (an incident) |
| `P2` | Money taken wrongly; a paying user can't get in; privacy requests (one-month legal deadline); a bug blocking a core feature with no workaround; any legal threat or chargeback threat |
| `P3` | Refund requests for correct charges; how-to; bugs with a workaround |
| `P4` | Feedback, spam |

## Macros (pick one, or `none`)

| Macro | For |
|---|---|
| `M-REFUND-WEB` | Refund or correction of a web (card) payment: we refund in the billing tool |
| `M-REFUND-APPLE` | Payment through the App Store: only Apple can refund; link to reportaproblem.apple.com |
| `M-REFUND-GOOGLE` | Payment through Google Play: we can refund from the Play Console |
| `M-PASSWORD-RESET` | Login and reset problems |
| `M-PRIVACY` | Privacy requests: confirm identity, start the request |
| `M-BUG-ACK` | Acknowledge a bug, ask for device and app version if missing |
| `M-HOWTO` | Link to the help article |
| `M-THANKS` | Thank for feedback |
| `none` | No macro fits (safety, security, spam): write by hand or close |

## Escalate (`yes` or `no`)

`yes` for safety, security, incidents (3+ users, same bug, 24 hours), legal threats and chargeback threats. Otherwise `no`.

## Language

ISO code of the user's language: `nl`, `fr` or `en`.
