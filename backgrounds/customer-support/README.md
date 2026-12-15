# Customer support background

Resolving users' problems quickly, correctly and kindly, applying policy and the law, and turning what support learns into fixes elsewhere in the company. The job is deciding, not typing: what the user actually needs, what the company may and must do, what to say first, and what to send to the product team so the next user doesn't have to write in.

**Status: v0.** First researched content, written for the shared model company (a Flemish consumer app with web and app store subscriptions, users in Belgium and the Netherlands, support in Dutch, French and English). Legal rules carry their source and the date they were checked. This is research, not legal advice.

## Scope

- **Core background for:** [Customer support specialist](../../roles/support-specialist.yaml), [Support operations and knowledge base manager](../../roles/support-operations-manager.yaml).
- **Proficiencies it declares:** `case-management` (L3: tickets, macros, routing, knowledge base), `documents-and-slides` (L2). The proficiency owns how to work the help desk; this background owns what to decide and say.
- **Out of scope:** content moderation decisions (`trust-and-safety`), legal positions beyond applying the company's documented policy (`commercial-law`, `privacy-and-data-protection`), product bug diagnosis beyond a good reproduction.
- **Jurisdiction:** EU consumer and data protection law in [`standards/jurisdictions/eu.md`](standards/jurisdictions/eu.md); Belgian specifics in [`standards/jurisdictions/be.md`](standards/jurisdictions/be.md).

## What is where

| Need | File |
|---|---|
| Writing a reply | [`system/replies.md`](system/replies.md) |
| Refunds, cancellations, app stores | [`system/billing-cases.md`](system/billing-cases.md) |
| Privacy requests (access, deletion) | [`system/privacy-requests.md`](system/privacy-requests.md) |
| Escalation, priority and routing | [`system/escalation.md`](system/escalation.md) |
| Macros and the knowledge base | [`system/knowledge.md`](system/knowledge.md) |
| Measuring support | [`system/metrics.md`](system/metrics.md) |
| Users and why they write in | [`product/users-and-contact-reasons.md`](product/users-and-contact-reasons.md) |
| Voice | [`brand/voice.md`](brand/voice.md) |
| Laws | [`standards/`](standards/README.md) |

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist (triage) | The ticket and its history, `product/`, `system/escalation.md` | What the user needs, category, priority, owner | Answer before knowing what is asked |
| Builder (agent) | `system/`, `standards/`, `brand/voice.md`, `principles/anti-patterns.md` | The reply, the internal note, tags, any escalation or bug report | Promise what the company can't do, or invent policy |
| Critic | The ticket, `critique/rubric.md`, `principles/`, `standards/` | Policy and law checks, scores with evidence, at most 5 fixes | Rewrite the reply itself |
| Human (support lead) | Critic summaries, escalations | Policy decisions, exceptions, new rules | Fix what the agent should fix |

## Which file wins in a conflict

1. `standards/` (consumer law, data protection law, payment security) are gates.
2. `principles/anti-patterns.md`.
3. The company's written support policy given with the task.
4. `brand/voice.md`.
5. `principles/principles.md`.
6. `system/` patterns and macros.
7. `references/` and general knowledge.

If policy and the law conflict, follow the law and escalate the policy. If a case isn't covered, escalate; don't invent a rule.
