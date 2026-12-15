# Practices

Craft rules for the medium, each with a reason. Which metric to compute and what it means live in the backgrounds (for example `analytics/system/metric-definitions.md`).

1. **Write the definition before the query.** Unit, filters, period and time zone in one sentence, then translate each clause into SQL. *Why:* most wrong numbers come from a filter that is missing or extra, not from syntax.
2. **Know the grain of every table.** Name the key that makes a row unique before you join or aggregate. *Why:* summing over a table whose grain you got wrong double counts silently.
3. **Filter with `EXISTS`, don't join, when you only need to know a match exists.** *Why:* a join to a one-to-many table repeats the left row once per match (fan-out); `EXISTS` never does.
4. **Aggregate before joining when combining two one-to-many tables.** Sum each side to the shared key in a CTE, then join. *Why:* joining two fan-outs multiplies rows (the "chasm trap").
5. **Half-open date ranges.** `>= start AND < next_start`, never `BETWEEN` or `<= last_day` on timestamps. *Why:* the last day's timestamps sort after the bare date and drop out.
6. **Make `NULL` handling explicit.** `COUNT(col)` skips nulls, `NOT IN` with a null returns nothing, `LEFT JOIN` then `WHERE right.col = x` becomes an inner join. *Why:* each of these silently changes the result.
7. **Name and format for the reader.** CTEs with descriptive names, one clause per line, comments for each business rule. *Why:* the next person (or reviewer) checks the logic, not the layout.
8. **Show your checks.** Keep the grain and reconciliation queries with the deliverable. *Why:* a number with its check can be trusted without redoing the work.

Sources: [SQLite documentation](https://sqlite.org/lang.html) (date and time functions, `EXISTS`, type affinity); [PostgreSQL documentation](https://www.postgresql.org/docs/current/queries.html); Kimball and Ross, *The Data Warehouse Toolkit*, 3rd ed., Wiley, 2013 (grain, fan and chasm traps). Checked 2026-12-15.
