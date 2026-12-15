# Financial accounting background

Bookkeeping, the month-end close, revenue recognition, financial statements and internal controls, for a Belgian company under Belgian GAAP. The job is to make the books a true and fair record that a bank, an auditor, the tax authority and the founders can rely on: every entry supported, every balance explained, every period cut off correctly.

**Status: v0.** First researched content, written for the shared model company (a Flemish consumer app company with subscription and B2B revenue). Rules carry their source and the date they were checked. This is research, not accounting or tax advice: filings and real decisions need a qualified Belgian accountant (*accountant* / *expert-comptable*).

## Scope

- **Core background for:** [Bookkeeper / accountant](../../roles/bookkeeper.yaml), [Controller](../../roles/controller.yaml).
- **Supporting background for:** [FP&A analyst / finance lead](../../roles/fpa-analyst.yaml), [Operations generalist](../../roles/operations-generalist.yaml), [Tax specialist](../../roles/tax-specialist.yaml). Those roles load only `principles/` and `standards/` by default.
- **Proficiencies it declares:** `ledgers` (L3), `spreadsheets` (L3). The proficiencies own the mechanics (a balanced, reconciling ledger file; a model that recalculates); this background owns which entries to make and why.
- **Out of scope here:** tax planning and corporate tax returns (the `tax` background), budgets and forecasts (`financial-planning-and-analysis`). VAT appears here only as far as bookkeeping needs it: the right account, the right invoice, the right return box.
- **Jurisdiction:** Belgium first. EU rules in [`standards/jurisdictions/eu.md`](standards/jurisdictions/eu.md), Belgian rules in [`standards/jurisdictions/be.md`](standards/jurisdictions/be.md).

## What is where

| Need | File |
|---|---|
| Which account? | [`system/chart-of-accounts.md`](system/chart-of-accounts.md) |
| Closing a month | [`system/month-end-close.md`](system/month-end-close.md) |
| Subscription, app store and sponsorship revenue | [`system/revenue.md`](system/revenue.md) |
| Issuing and receiving invoices (Peppol) | [`system/invoices-and-peppol.md`](system/invoices-and-peppol.md) |
| Who the books are for | [`product/stakeholders.md`](product/stakeholders.md) |
| Laws, deadlines, thresholds | [`standards/`](standards/README.md) |
| Sources | [`references/gallery.md`](references/gallery.md) |

## How agents load this

| Role | Reads | Produces | Must not |
|---|---|---|---|
| Strategist | `product/`, `principles/`, `standards/` | The brief: which period, which entity, what must be true at the end | Post entries before the question is clear |
| Builder | The brief, `system/`, `standards/`, `principles/anti-patterns.md` | Journal entries with a description and support reference, reconciliations, a close note | Post an entry without support, or a balancing figure without an explanation |
| Critic | The brief, `critique/rubric.md`, `principles/`, `standards/`, check output | Check failures, scores with evidence, at most 5 fixes | Edit the books or invent rules |
| Human (maintainer) | Critic summaries | Choices, rejections with reasons, new rules | Fix what the builder should fix |

## Which file wins in a conflict

1. `standards/` hard requirements (Belgian accounting and VAT law, filing deadlines) are gates: never overridden.
2. `principles/anti-patterns.md`: explicit rejections.
3. The brief's constraints for this task.
4. `principles/principles.md`: general trade-off rules.
5. `system/`: the chart of accounts, close checklist and revenue patterns.
6. `references/` and general knowledge, including IFRS, which is a reference point here, not the law.

If a conflict cannot be resolved with these files, ask the human; do not invent a rule.
