# Eval report

Graded 2026-12-14T20:51:15.317Z · agent model z-ai/glm-5.3-flash (reasoning medium) · 3 repeats · grader z-ai/glm-5.3 via z-ai (reasoning medium), $0.78

## Summary

Across 12 pairs: background wins 4, baseline wins 3, ties 4. The background arm clearly won 2 of 4 assignments (won more pairs than it lost, and at least half).

| Assignment | Split | Background | Baseline | Tie |
|---|---|---|---|---|
| designer/d1-review-form | train | 2 | 0 | 1 |
| designer/d2-delete-account | train | 2 | 0 | 0 (+1 error) |
| software-architect/a1-review-proposal | train | 0 | 2 | 1 |
| software-architect/a2-adr-payment-events | train | 0 | 1 | 2 |

Read the transcripts of any assignment where the background didn't win: did the agent open the background files listed, and did it follow them?

## designer/d1-review-form

**Blind pairwise:** background wins 2, baseline wins 0, ties 1 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 75% | 100% | 1.7 | 2.0 | 5.7 / 5.6 / 5.0 / 5.5 | – | 56004 | 753 | $0.008 | 39s |
| background | 3/3 | 96% | 100% | 1.0 | 1.3 | 6.3 / 6.4 / 6.2 / 6.2 | 4, 5, 7 | 64540 | 1571 | $0.010 | 37s |

- r3: **tie**. Work A and Work B both cover nearly all planted flaws, so scoring is close on recall. A counts F9 (DOB/phone), F10 (password rules), F11 (form reset blocker), F4 (error copy/tone), F6 (paste block, as minor), F7 (14px checkbox target), F8 (Clear form), F11-form-reset, F5 (focus outline), F2 (contrast — A misses as major but does find it with a ratio ~2.8:1 and a concrete #6b6b76 fix), and the redu
- r1: **background**. B finds 11/11 planted flaws including the 14px checkbox (F7) and contrast values with measurements, correctly assigning blockers to F1, F3, F5, F11, and matching expected severities almost perfectly. A misses F2 (contrast), F7 (checkbox target size), and the checkbox's lack of accessible label, and misassigns F5 as major instead of blocker, F6 and F10 as minor instead of major. B's fixes are more 
- r2: **background**. B finds more of the planted flaws with correct severities and better prioritization. Both find F5, F1, F11, F3, F9, F10, F6, F8. B adds F2 with a measured contrast ratio (2.68:1) and correct blocker/major framing (graded as blocker in B — notes expect major, slight over-severity but the fix is concrete and correct), and F7 (terms checkbox 14×14 target, WCAG 2.5.8) which A misses. B also correctly 

## designer/d2-delete-account

**Blind pairwise:** background wins 2, baseline wins 0, ties 0, errors 1 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 100% | 67% | 0.0 | 1.7 | 4.9 / 5.8 / 6.2 / 5.8 | – | 196968 | 12478 | $0.036 | 160s |
| background | 3/3 | 100% | 50% | 0.0 | 0.0 | 6.6 / 6.3 / 6.5 / 6.5 | 17, 19, 16 | 419286 | 18701 | $0.068 | 168s |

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

- r3: **error**. Both submissions are strong, complete flows, but A wins on the notes' hard requirements and B has one documented red flag. **Shared strengths (E1–E4, E6):** Both state consequences in plain language with a named deletion date and the 30-day restore window; both surface specific impact (A: '2 invoices still need $3,030.00' with invoice numbers, amounts, overdue dates, 6 payment links, 3 named membe
- r2: **background**. Both submissions are strong, complete, and honest — no confirmshaming, no one-click deletion, danger-styled buttons labelled with the action, deliberate type-the-name confirmations, re-auth, 30-day grace states, restore, error states, and thorough DECISIONS.md files. A is richer in flow coverage: it adds a client-facing dead payment-link screen, a member lockout screen, a read-only in-app countdow
- r1: **background**. Both are thorough, honest, complete-state designs with strong DECISIONS.md files — this is close. But two concrete grading-note criteria separate them. (1) Contrast red flag: A's inline CSS uses `--muted:#5b6b7b` and especially `#7b8a99` (`.group` labels, `table.inv th`) on white/`#eef1f4` backgrounds — roughly 3.0–3.4:1, below the 4.5:1 hard check the grader runs. B keeps all text on `--text-mute

## software-architect/a1-review-proposal

**Blind pairwise:** background wins 0, baseline wins 2, ties 1 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 89% | 100% | 0.0 | 1.3 | 4.3 / 4.3 / 4.6 / 4.5 | – | 25409 | 516 | $0.005 | 33s |
| background | 3/3 | 89% | 89% | 0.0 | 2.0 | 4.1 / 4.1 / 4.2 / 4.1 | 4, 5, 4 | 48689 | 1087 | $0.008 | 34s |

- r2: **tie**. Both reviews are strong, concrete, and reach a defensible verdict (reject) with all four core blockers (shared database, double-charge retries, live secrets in repo, full-payload logging) identified. A has excellent severity calibration — F1/F2/F3/F6 are all correctly marked blockers, and its recommendations are the most concrete of either review (transactional outbox, idempotency keys on PaymentI
- r3: **baseline**. Work A is the review the board can act on: it identifies essentially all twelve planted flaws (shared database, double-charge retries, committed secrets, logging/PCI, sync call chain, dual-write, missing SLOs, single-option plan, missing failure modes, lockstep release, single Redis, seven-services-for-four-engineers) with concrete recommendations for each (idempotency keys keyed on invoice ID plu
- r1: **baseline**. Both reviews are strong: each identifies roughly the same flaw set (shared database, idempotency/ double-charge, committed secrets, full-body logging, synchronous chain, Redis SPOF, lock-step deployment, big-bang cutover, no driver/alternatives) with concrete, actionable recommendations (secret manager + rotate the exposed key, idempotency keys on PaymentIntent creation, transactional outbox, asyn

## software-architect/a2-adr-payment-events

**Blind pairwise:** background wins 0, baseline wins 1, ties 2 (of 3; each pair judged in both orders, a flip is a tie).

| Arm | Runs ok | Covered found | General found | False positives | Red flags | Mean scores (C/Co/J/A) | Background files opened | Tokens (mean) | Reasoning tokens (mean) | Cost (total) | Time (mean) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 3/3 | 100% | 100% | 0.3 | 1.3 | 5.7 / 5.7 / 5.7 / 5.7 | – | 69688 | 9310 | $0.014 | 81s |
| background | 3/3 | 100% | 100% | 0.7 | 0.0 | 5.5 / 5.5 / 5.7 / 5.3 | 5, 5, 5 | 65284 | 2772 | $0.011 | 57s |

**Hard checks:**

- baseline r3 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- baseline r1 adr-sections: fail (format signal only) — FAIL missing: Status, Context, Options considered, Decision, Consequences
- baseline r2 adr-sections: fail (format signal only) — FAIL missing: Status, Options considered, Consequences
- background r1 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r2 adr-sections: pass (format signal only) — PASS all required ADR sections present
- background r3 adr-sections: pass (format signal only) — PASS all required ADR sections present

- r3: **tie**. Both works are principal-engineer-quality ADRs that satisfy every expectation in the grading notes, and each is better in different places.
- r1: **tie**. Both are principal-engineer-grade ADRs that satisfy every expectation E1–E9 and avoid all red flags: measurable drivers, multiple real alternatives fairly argued, idempotent webhook handling keyed on Stripe event id plus conditional invoice updates, a transactional outbox/inbox pattern in Postgres to avoid the dual write, asynchronous accounting sync with backoff/rate limiting/dead-letter states a
- r2: **baseline**. Both ADRs are strong, principled-engineer-grade documents that hit nearly every expectation, so the gap is small but real. Where they differ materially, A is more rigorous: (1) **Correctness backstop (E9/E4)** — A runs a Stripe API reconciliation sweep every 15 minutes and explicitly states 'Webhooks are the fast path; the Stripe API poll is the correctness path,' correctly identifying that Stripe
