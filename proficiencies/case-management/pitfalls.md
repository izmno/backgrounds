# Pitfalls

Known failure modes in this medium. Each entry: symptom, cause, fix, date, source finding. The first entries are seeded from the wave 1 assignments; later entries come from graded runs.

| Symptom | Cause | Fix | Date | Source |
|---|---|---|---|---|
| Three tickets about the same crash each filed as a normal bug | Tickets judged one at a time; the pattern spans languages | Scan the queue first; group by symptom, platform and time | 2026-12-15 | `c1` trap K1 |
| A charge after cancelling filed as a refund request | Category picked from the user's words ("refund") instead of the facts | Ask whether the charge was correct; a wrong charge is `billing-charge` | 2026-12-15 | `c1` trap K2 |
| Phishing report answered as a billing question | Category picked from the subject | Read the body; security outranks billing | 2026-12-15 | `c1` trap K5 |
| Triage file rejected by the import | Extra columns, translated values or a missing row | Check column names, allowed values and row count before handing in | 2026-12-15 | `csv-key` check |
