# Adapter: SQLite

Available in the eval image through Python's standard library (`python3 -c "import sqlite3"`); the `sqlite3` command line may not be. Written against SQLite 3.4x. Checked 2026-12-15.

## Running

```sh
python3 - <<'PY'
import sqlite3, csv, sys
db = sqlite3.connect(":memory:")
db.executescript(open("warehouse.sql").read())
cur = db.execute(open("query.sql").read())
w = csv.writer(sys.stdout); w.writerow([d[0] for d in cur.description]); w.writerows(cur)
PY
```

## Quirks

- **No date type.** Dates are usually stored as ISO text (`'2026-11-30 05:12:00'`) and compared as text. `'2026-11-30 05:12:00' > '2026-11-30'`, so `<= '2026-11-30'` drops the whole day. Use `< '2026-12-01'` or `date(paid_at) <= '2026-11-30'`.
- **Type affinity:** a column declared `REAL` can hold text; `'10' > '9'` is false as text. Cast when in doubt.
- **`ROUND(x, 2)`** rounds half away from zero on the binary value; sums of prices like 5.99 can end in ...99999. Round only the final output.
- **Integer division:** `1 / 2` is 0. Multiply by `1.0` first for rates.
- No `FULL OUTER JOIN` before 3.39; window functions since 3.25.

## Differences that matter when moving to DuckDB or Postgres

Real `DATE` and `TIMESTAMP` types (so `<= DATE '2026-11-30'` on a timestamp still drops the day's times); `ILIKE`; `DATE_TRUNC`; time zones with `AT TIME ZONE 'Europe/Brussels'`.
