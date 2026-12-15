# Hard checks

| Check | What it verifies | Tooling |
|---|---|---|
| Key numbers | The deliverable's headline numbers match the answer key | Grader, against keys computed by script |
| Rates within bounds | No rate above 100%, no funnel step larger than the previous | Script on the deliverable's tables, later |
| Query runs | Submitted SQL runs on the provided data (SQLite) | `proficiencies/sql-and-warehouse/checks/`, later |
