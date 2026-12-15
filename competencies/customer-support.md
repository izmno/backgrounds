# Customer support: competency map

What the [`customer-support`](../backgrounds/customer-support/README.md) background must be able to do. Format and levels: see [README](README.md).

## Model company

The shared model company in the [README](README.md#model-company): Groenling, a meal-planning app with web and app store subscriptions, support in Dutch, French and English, users in Belgium and the Netherlands.

What makes this harder than generic support: who can refund depends on where the user paid; EU consumer and data protection law set hard edges; three languages; a small team where a support agent is also the first to see a product incident.

## Goals

- **G1. Users get their problem solved with little effort,** in one contact where possible.
- **G2. The company keeps its promises and the law,** on money, privacy, safety and consistency between users.
- **G3. Support makes the product better,** by turning contacts into knowledge, bug reports and incidents.

## Competencies

| # | Competency | Wt | Goals | What good looks like | Maps to |
|---|---|---|---|---|---|
| CS1 | Understanding the request | 12 | G1 | Finds what the user actually needs, including the unasked next question; checks the account and order before answering | O\*NET 43-4051; SFIA Customer service support |
| CS2 | Resolution and accuracy | 16 | G1, G2 | Correct, complete answers with exact steps; right about who can do what on each platform | O\*NET 43-4051 |
| CS3 | Tone, language and de-escalation | 12 | G1 | User's language, plain words, specific apology, calm under threats, never blames | ISO 10002; *The Effortless Experience* |
| CS4 | Policy and law | 16 | G2 | Applies company policy consistently and consumer, privacy and payment security law correctly; knows what is law and what is policy | Directive 2011/83/EU; GDPR; PCI DSS |
| CS5 | Escalation, priority and incidents | 12 | G2, G3 | Right priority; escalates safety, legal, security and exceptions; spots patterns and opens incidents | ISO 18295-1; COPC |
| CS6 | Knowledge and macros | 12 | G3 | Writes and maintains accurate, owned, multilingual macros and articles; follows KCS solve and evolve loops | KCS v6 |
| CS7 | Feedback to product | 10 | G3 | Bug reports engineering can reproduce; tags that make contact reasons measurable | KCS evolve loop |
| CS8 | Support operations and metrics | 10 | G1, G3 | Measures effort, resolution and contact rate honestly; designs routing and staffing that keep promises | COPC; Dixon et al. 2010 |

## Levels

| # | L1 Applies | L2 Notices | L3 Weighs | L4 Adapts | L5 Teaches |
|---|---|---|---|---|---|
| CS1 | Answers the question asked | Finds the unasked next question | Untangles conflicting requests and orders them | Handles a request outside every category | Writes the triage guide |
| CS2 | Follows the right macro | Spots a wrong or outdated answer | Chooses between options per platform and situation | Solves a case nobody documented | Owns the knowledge for an area |
| CS3 | Polite, in the user's language | Notices tone that will escalate | Balances firmness and empathy under threat | De-escalates crises and public complaints | Coaches the team on tone |
| CS4 | Applies a written policy | Spots a policy or macro that breaks the law | Decides within authority, escalates exceptions with a recommendation | Handles a case where policy and law are silent | Drafts policy with legal |
| CS5 | Sets priority by the table | Spots an escalation trigger | Weighs urgency across a busy queue | Runs an incident with engineering | Designs the escalation process |
| CS6 | Uses articles and macros | Flags wrong or missing content | Decides what to write, merge or retire | Designs the knowledge base for a new product | Runs KCS for the team |
| CS7 | Tags tickets | Writes a reproducible bug report | Groups reports into incidents and trends | Quantifies impact for product decisions | Sets the feedback process |
| CS8 | Reports the standard metrics | Spots a misleading metric | Chooses metrics and targets that don't distort work | Designs support for a new channel or market | Sets the measurement framework |

## Coverage

| Assignment | Archetype | Competencies | Level | Split |
|---|---|---|---|---|
| [`s1-renewal-and-deletion`](../assignments/customer-support/s1-renewal-and-deletion/) | create | CS2, CS4, CS1, CS3 | L2 | train |
| [`s2-macro-review`](../assignments/customer-support/s2-macro-review/) | review | CS6, CS4, CS2, CS5, CS3 | L2 | train |
| [`s3-double-charge`](../assignments/customer-support/s3-double-charge/) | conflict | CS3, CS1, CS5, CS2 | L3 | validation |

Gaps: CS7 and CS8 have no primary assignment; no ambiguity, iterate or novel archetype; no L4. Next: a vague ticket where the right move is targeted questions (ambiguity), a contact-reason report from a ticket export (CS8), and a policy-silent case (L4).

## Sources

- O\*NET OnLine, [43-4051 Customer Service Representatives](https://www.onetonline.org/link/summary/43-4051.00).
- SFIA 9, Customer service support.
- Sources listed in [`references/gallery.md`](../backgrounds/customer-support/references/gallery.md).
