# Pitfalls

Known failure modes in this medium. Each entry: symptom, cause, fix, date, source finding. Seeded from the sources in `practices.md`; no graded runs yet.

| Symptom | Cause | Fix | Date | Source |
|---|---|---|---|---|
| Outputs don't move when an input changes | A number typed over a formula | Check one formula per row; search for constants in calculation rows | 2026-12-15 | Panko; ICAEW code |
| A workbook written by a script shows empty or stale results | openpyxl writes formulas but doesn't calculate them; cached values are missing | Recalculate with LibreOffice headless before reading values or handing in | 2026-12-15 | openpyxl docs |
| Lookup returns a plausible but wrong row | Approximate match on unsorted data | Exact match (`XLOOKUP`, `MATCH(..., 0)`) | 2026-12-15 | EuSpRIG |
| Sum misses the last rows | Range not extended when rows were added | Use whole-column or table references; add a totals check | 2026-12-15 | EuSpRIG |
| Dates sort wrongly or don't match | Dates stored as text, or day/month order swapped in import | Convert to real dates; check one known date | 2026-12-15 | practice |
