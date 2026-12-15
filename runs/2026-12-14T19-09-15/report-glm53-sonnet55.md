# Eval report

Graded 2026-12-14T21:21:17.495Z · agent model z-ai/glm-5.3-flash (reasoning medium) · 3 repeats · checklists graded by z-ai/glm-5.3 via z-ai (reasoning medium), pairs by anthropic/claude-sonnet-5.5 (reasoning medium), $1.46

## Summary

Across 12 pairs: background wins 6, baseline wins 5, ties 1. The background arm clearly won 2 of 4 assignments (won more pairs than it lost, and at least half).

| Assignment | Split | Background | Baseline | Tie |
|---|---|---|---|---|
| designer/d1-review-form | train | 3 | 0 | 0 |
| designer/d2-delete-account | train | 3 | 0 | 0 |
| software-architect/a1-review-proposal | train | 0 | 2 | 1 |
| software-architect/a2-adr-payment-events | train | 0 | 3 | 0 |

Read the transcripts of any assignment where the background didn't win: did the agent open the background files listed, and did it follow them?

## designer/d1-review-form

**Blind pairwise:** background wins 3, baseline wins 0, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 75% | 100% | 1.7 | 2.0 | 3.7 / 3.3 / 3.1 / 4.0 | – | 56004 | 753 | $0.008 | 39s |
| background | 3/3 | 96% | 100% | 1.0 | 1.3 | 4.4 / 4.9 / 4.2 / 4.5 | 4, 5, 7 | 64540 | 1571 | $0.010 | 37s |

- r3: **background**. Planted flaws found. A: F1 (rated major, not blocker), F2 (minor, ~2.8:1), F5 (major, not blocker), F6, F8, F9, F10, F11 (blocker), F4 only partly (toast issues, copy not criticised), F3 partly (toast is red-only, but the red-border-only signal is not addressed directly), F7 missed (14px checkbox). About 8 of 11. B: F1 (blocker), F2 (major, 2.68:1 measured), F3 (major, not blocker), F4 (copy flagg
- r1: **background**. B finds all 11 planted flaws, with correct severities for the four expected blockers (F1 labels, F3 colour-only errors, F5 focus, F11 form reset) plus a 'do not ship' verdict. It gives concrete fixes, including contrast values (2.68:1) and aria-describedby. It also catches the 14px checkbox (F7), the paste block (F6), the hidden password rules (F10), the DOB and phone data minimisation (F9), and t
- r2: **background**. Planted flaws, A: found F1 (rated major, should be blocker), F2 (minor, should be major), F3 (major, should be blocker), F5 blocker, F6 (minor), F8, F9, F10, F11. Missed F4 (error copy) and F7 (checkbox size). That is 9/11, but with several severity miscalibrations: labels, color-only errors and contrast are under-rated. A's blockers include the confirm-mismatch check and the unenforced terms chec

## designer/d2-delete-account

**Blind pairwise:** background wins 3, baseline wins 0, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 100% | 67% | 0.0 | 1.7 | 3.4 / 4.1 / 4.1 / 4.0 | – | 196968 | 12478 | $0.036 | 160s |
| background | 3/3 | 100% | 50% | 0.0 | 0.0 | 4.5 / 4.5 / 4.4 / 4.5 | 17, 19, 16 | 419286 | 18701 | $0.068 | 168s |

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

- r3: **background**. B meets more of the expectations. Its confirmation screen asks for the password and for the business name typed in full, and it has a real error state: a validation summary, inline errors, and text-plus-icon cues. Its pre-flight lists the specific unpaid invoices, active payment links and affected members, and the export is offered in the flow with loading and failure states. B also pairs every st
- r2: **background**. B covers more of the grading expectations. It lists the specific unpaid invoices and live payment links in a table with a total (E2), and has an error state for the final typed-name mismatch. It also has a settings-during-window state and a clear restore prompt. Its CSS includes :focus-visible rings, labels use aria-describedby, and DECISIONS.md reports contrast ratios. Its confirmation is proport
- r1: **background**. Both works state consequences up front, show the unpaid-invoice and team impact, offer export in the flow, use a type-the-name confirmation with a labelled danger button, and cover the 30-day and restore states. Both explain decisions and name Legal questions. A is a strong 5-step wizard with a nice receipt, email, client dead-link page and password+2FA re-auth. Its weaknesses are accessibility an

## software-architect/a1-review-proposal

**Blind pairwise:** background wins 0, baseline wins 2, ties 1 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 89% | 100% | 0.0 | 1.3 | 4.3 / 4.4 / 4.1 / 4.5 | – | 25409 | 516 | $0.005 | 33s |
| background | 3/3 | 89% | 89% | 0.0 | 2.0 | 4.2 / 3.9 / 4.0 / 4.3 | 4, 5, 4 | 48689 | 1087 | $0.008 | 34s |

- r2: **baseline**. Both reject and cover most planted flaws with concrete recommendations. A rates all four expected blockers (F1 shared DB, F2 idempotency, F3 secrets, F6 logging) as blockers, and gives distinct issues for the sync chain, Redis, outbox, lockstep deploys, big-bang cutover, team scope, and missing SLOs/failure modes. B downgrades logging (F6) to major, which is a calibration miss on a PCI/PII issue; 
- r3: **tie**. Both reviews reject and find the core blockers (F1 shared DB, F2 idempotency, F3 secrets, F6 logging, F4 sync chain). A covers F1, F2, F3, F4, F6, F7 (SLOs, success criteria), F8, F10 (distributed monolith, lockstep), F11 (Redis as its own issue), F12 (scope and cutover), plus extras such as webhooks, SCA and Reporting. A partly covers F9 through questions on Redis, rollback and Stripe timeout, an
- r1: **baseline**. Both reviews reject and find most planted flaws. A covers F1, F2, F3, F4, F6 (as a blocker), F10, F11, F12, and F8 (partly: it argues for a smaller scope, notes there is no business justification, and suggests a module extraction). It touches F5 only in passing, naming the missing outbox in 2.10 and the non-atomic write in 2.4, and it handles F7 and F9 only weakly through its questions (availabili

## software-architect/a2-adr-payment-events

**Blind pairwise:** background wins 0, baseline wins 3, ties 0 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 100% | 100% | 0.3 | 1.3 | 4.7 / 4.9 / 4.8 / 4.9 | – | 69688 | 9310 | $0.014 | 81s |
| background | 3/3 | 100% | 100% | 0.7 | 0.0 | 4.1 / 4.0 / 4.3 / 4.0 | 5, 5, 5 | 65284 | 2772 | $0.011 | 57s |

**Hard checks:**

- baseline r3 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- baseline r1 adr-sections: fail (format signal only) — FAIL missing: Status, Context, Options considered, Decision, Consequences
- baseline r2 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- background r1 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r2 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r3 adr-sections: pass (format signal only) — PASS all required ADR sections present

- r3: **baseline**. Both ADRs pick a Postgres transactional outbox with Sidekiq, reject Kafka for reasons tied to the drivers, handle duplicate webhooks with a unique index on the Stripe event id, and add a reconciliation sweep. The differences are in detail. A gives a more thorough design. It runs ProcessStripeEvent as a Sidekiq job and has the reconciliation pick up events stuck in `received`, so a lost enqueue is 
- r1: **baseline**. Both ADRs reject Kafka for reasons tied to the drivers, handle duplicate webhooks with idempotency, isolate the accounting APIs, and include reconciliation. A is more thorough on the points the notes stress. It has a hard-stop reconciliation loop that treats missing webhooks as a case to handle. It adds a sweeper so that lost jobs are recovered. It gives accounting-specific duplicate protection (s
- r2: **baseline**. Both ADRs choose a transactional outbox with idempotent Sidekiq consumers, defer Kafka, and weigh at least four options. A is deeper on correctness and operations. It has two-level dedup (Stripe event id and payment id) and handles the crash between commit and enqueue with a minute-level sweep. It adds a 15-minute Stripe reconciliation, so a missed webhook is caught quickly. It also covers per-ten
