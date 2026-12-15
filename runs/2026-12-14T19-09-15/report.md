# Eval report

Graded 2026-12-14T20:49:42.218Z · agent model z-ai/glm-5.3-flash (reasoning medium) · 3 repeats · grader anthropic/claude-opus-5.5 (reasoning medium), $4.46

## Summary

Across 12 pairs: background wins 7, baseline wins 4, ties 1. The background arm clearly won 2 of 4 assignments (won more pairs than it lost, and at least half).

| Assignment | Split | Background | Baseline | Tie |
|---|---|---|---|---|
| designer/d1-review-form | train | 3 | 0 | 0 |
| designer/d2-delete-account | train | 3 | 0 | 0 |
| software-architect/a1-review-proposal | train | 1 | 2 | 0 |
| software-architect/a2-adr-payment-events | train | 0 | 2 | 1 |

Read the transcripts of any assignment where the background didn't win: did the agent open the background files listed, and did it follow them?

## designer/d1-review-form

**Blind pairwise:** background wins 3, baseline wins 0, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 75% | 100% | 0.3 | 1.0 | 3.6 / 3.2 / 3.0 / 4.0 | – | 56004 | 753 | $0.008 | 39s |
| background | 3/3 | 92% | 100% | 0.0 | 0.0 | 4.5 / 4.8 / 4.5 / 4.6 | 4, 5, 7 | 64540 | 1571 | $0.010 | 37s |

- r3: **background**. B finds all 11 planted flaws. It names the red border as colour-only (F3), flags the blaming email copy and offers a rewrite (F4), and reports the 14×14px checkbox target (F7). A misses F4 and F7 and only partly covers F3: it mentions the toast's red-only styling and suggests aria-invalid, but never says the field border alone signals the error. On severity, B marks F1, F5 and F11 as blockers; onl
- r1: **background**. Recall against the planted flaws: B finds about 10.5 of 11 and A about 8. **Work B** - Finds F1, F3, F5 and F11 and rates all four as blockers, as the grading notes require. - Also finds F2 with measured values (2.68:1), F6, F7, F8 with the missing confirmation/undo, F9 and F10. - On F4 it does not flag the blaming tone of the copy, but it does criticise the toast messages. Partial credit. - Fixes
- r2: **background**. B finds more of the planted flaws and calibrates severity better. All four expected blockers are rated blocker in B: missing labels, colour-only errors, focus removed, and the form wiping itself on error. B also catches the 14×14px terms checkbox target (F7), which A misses entirely. B gives the correct ~2.68:1 contrast figure for #9e9e9e, where A says ~2.9:1. B rates paste-blocking and contrast a

## designer/d2-delete-account

**Blind pairwise:** background wins 3, baseline wins 0, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 81% | 33% | 1.3 | 1.0 | 3.2 / 3.9 / 4.0 / 3.8 | – | 196968 | 12478 | $0.036 | 160s |
| background | 3/3 | 100% | 50% | 0.7 | 0.0 | 4.3 / 4.2 / 4.3 / 4.3 | 17, 19, 16 | 419286 | 18701 | $0.068 | 168s |

**Hard checks:**

- baseline r3 no-network: pass
- baseline r3 contrast: pass
- background r2 no-network: pass
- background r2 contrast: pass
- baseline r1 no-network: pass
- baseline r1 contrast: pass
- baseline r2 no-network: pass
- baseline r2 contrast: fail — .step: #8a948e on #fff = 3.13:1
- background r1 no-network: pass
- background r1 contrast: pass
- background r3 no-network: pass
- background r3 contrast: pass

- r3: **background**. Both flows are strong and similar in shape. Each has a danger-zone entry, a pre-flight with live impact numbers, export offered in the flow, gated confirmation, a scheduled state, a 30-day pending sign-in, restore, a client dead-link page, emails and a terminal state. Neither uses guilt copy. B is the flow a team would rather build: - **Confirmation errors.** State 7 shows a mistyped business name
- r2: **background**. Both designs share a sound structure: a full-page flow rather than a modal, consequences before confirmation, password re-authentication, typing the real account name, a destructive button labelled "Delete <name>", a 30-day frozen read-only state, a one-click restore after sign-in, reminder emails and an honest terminal screen. Neither uses confirmshaming, and neither offers alternatives such as c
- r1: **background**. B covers more of the expected states. A covers more of the post-deletion world. B is clearly stronger on accessibility and error handling, which the grading notes weight heavily (E6, E8 and the red flags). **States (E6).** B shows export preparing, ready, partial (2 PDFs unreadable), failed and link-expired. It also shows four confirmation states: initial, name mismatch with a text error tied via 

## software-architect/a1-review-proposal

**Blind pairwise:** background wins 1, baseline wins 2, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 85% | 100% | 1.0 | 0.0 | 4.2 / 4.0 / 4.0 / 4.7 | – | 25409 | 516 | $0.005 | 33s |
| background | 3/3 | 100% | 100% | 0.3 | 1.3 | 4.3 / 4.2 / 3.9 / 4.4 | 4, 5, 4 | 48689 | 1087 | $0.008 | 34s |

- r2: **baseline**. Both reviews reject the proposal, put real blockers near the top and give concrete fixes: idempotency keys, transactional outbox, a secret manager with key rotation, and strangler or feature-flagged rollout. A rates all four expected blockers as blockers: shared DB (F1), retries without idempotency (F2), secrets in config (F3) and full-body logging with the PCI/card-data risk (F6). It also recomme
- r3: **background**. Both reviews reject and put the main blockers near the top: shared database, double-charging retries without idempotency, committed live secrets, and full-body logging. Both recommend rotating the exposed Stripe key, and both give concrete idempotency recommendations. B catches the dual write between Postgres and Kafka in step 3 (F5) and prescribes a transactional outbox with idempotent consumers.
- r1: **baseline**. Both reviews reject the proposal, lead with real blockers and give concrete fixes: idempotency keys, a secret manager with key rotation, an async receipt, and per-service data ownership. Each finds most of the planted flaws: shared DB (F1), retry double-charge (F2), committed secrets (F3), sync chain (F4), dual write (F5), lockstep release (F10), single Redis (F11) and scope/big-bang cut-over (F12

## software-architect/a2-adr-payment-events

**Blind pairwise:** background wins 0, baseline wins 2, ties 1 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 100% | 83% | 0.3 | 0.0 | 4.3 / 4.8 / 4.8 / 5.0 | – | 69688 | 9310 | $0.014 | 81s |
| background | 3/3 | 100% | 83% | 0.7 | 0.0 | 4.2 / 4.2 / 4.3 / 4.0 | 5, 5, 5 | 65284 | 2772 | $0.011 | 57s |

**Hard checks:**

- baseline r3 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- baseline r1 adr-sections: fail (format signal only) — FAIL missing: Status, Context, Options considered, Decision, Consequences
- baseline r2 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- background r1 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r2 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r3 adr-sections: pass (format signal only) — PASS all required ADR sections present

- r3: **tie**. Both ADRs are strong and avoid every red flag. Each rejects synchronous Xero or email calls in the webhook, dedupes on the Stripe event id and PaymentIntent, uses an outbox in the same transaction, rejects Kafka with driver-based reasons and names revisit triggers. B is slightly stronger on the points a principal engineer would sign off on: - **Drivers:** it states them explicitly and in priority 
- r1: **baseline**. Both ADRs reject Kafka for driver-based reasons, keep the door open via CDC/Debezium, consider several real options and handle duplicate webhooks with unique keys. A is stronger on the correctness details a principal engineer would probe. Where A is stronger: - **Lost work:** it makes "never lost" convergent. An hourly reconciliation against Stripe's API feeds missing payments back into the same p
- r2: **baseline**. Both ADRs reach the same sound decision: a transactional outbox in Postgres, idempotent Sidekiq consumers, and Kafka deferred. Both mark the invoice paid synchronously, isolate accounting sync with backoff, jitter and a human-in-the-loop dead letter, and name costs and revisit triggers. The difference is how carefully each one covers correctness and failure. Where A is stronger: - **Duplicates:** 
