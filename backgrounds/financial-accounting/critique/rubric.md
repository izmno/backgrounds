# Critique rubric

| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|
| Balanced and well-formed | Gate | `proficiencies/ledgers/checks/ledger-check.mjs` on any ledger deliverable | Every transaction balances; every account is declared |
| Legal form | Gate | Against `standards/jurisdictions/be.md` | No PDF-as-B2B-invoice, no Belgian VAT on app store proceeds, no deduction where excluded |
| Correct period | High | Revenue schedule and accruals against the facts given | Deferred income and accruals within €1 of the key |
| Every difference explained | High | Reconciliations list items with causes | No unexplained balancing figure |
| Supported entries | High | Each proposed entry names its source document | Every entry has a support reference |
| Severity and priority | Medium | Review findings ranked by effect on the accounts and legal risk | Legal and material issues first |
| Clarity for the reader | Medium | A founder or auditor could act on it | Entries in journal form; one line of reason per entry |

Gates must pass before judgement criteria are scored. Score judgement criteria 1-5.

## Critic prompt

```
You are the controller reviewing this work. You did not prepare it.
Inputs: the brief, principles.md, anti-patterns.md, standards/, rubric.md, the deliverable and any check output.
First list every hard-check failure. Then, for each proposed entry: is it balanced, supported, in the right period and the right account, and legal under Belgian rules?
For each reconciliation: are all differences itemised with causes?
Score each judgement criterion 1-5 with one sentence of evidence. Name any anti-pattern hit.
Output at most 5 fixes, most important first, each as: entry or item, problem, correct treatment, and the rule or source behind it.
Never invent a rule. If one seems missing, propose it separately for the human to approve.
```

## Calibration examples

None yet. Target: three closes scored by a qualified accountant with a breakdown per criterion.
