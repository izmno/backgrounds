# Case management proficiency

Tickets, macros, routing rules and knowledge base articles: how to work well in this medium and how to check your own output before handing it in.

**Status: v0.** Seeded from the Knowledge-Centered Service (KCS v6) practices and common help desk export formats, with a dependency-free answer-key check. The evidence gate was waived for wave 1 because `customer-support` needs it; `trust-and-safety` and `technical-communication` are the next users. Practices change only through graded findings.

- **Used by backgrounds:** `technical-communication`, `customer-support`, `trust-and-safety`, `localization`.
- **Roles reached:** 5.
- **Adapters:** [help desk exports](adapters/help-desk-exports.md) (CSV and JSON tickets, macros), Markdown knowledge base (in the same file).
- **Checks:** [`checks/csv-key.mjs`](checks/csv-key.mjs): compares a triage or tagging CSV with an answer key, column by column.

A proficiency never holds discipline judgement: the background says what to make and why; this says how to make it well in the medium and how to check it. In a conflict, the background wins on content and the proficiency wins on mechanics.

| File | What it holds |
|---|---|
| [`practices.md`](practices.md) | Craft rules for tickets, macros, routing and articles |
| [`pitfalls.md`](pitfalls.md) | Known failure modes, with fixes |
| [`adapters/`](adapters/) | Export formats and their quirks |
| [`checks/`](checks/) | Scripts the agent and the grader run |
| [`examples/`](examples/) | Small good and bad examples |
| [`log/`](log/) | Findings routed here and what changed |

## Before you hand in

1. Use only the categories, priorities, tags and macros the team's guide allows; spell them exactly.
2. A triage file has exactly the columns asked, one row per ticket, no row missing: count them.
3. Sort the queue by customer and by subject once before you judge single tickets: look for duplicates and patterns.
4. A macro reply has every placeholder filled and is in the user's language.
5. A routing rule set covers every category, and no ticket matches two rules with different outcomes.
