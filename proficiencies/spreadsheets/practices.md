# Practices

Craft rules for the medium, each with a reason. What the model should calculate lives in the backgrounds.

1. **Separate inputs, calculations and outputs.** Inputs on their own sheet or block, styled differently; calculations never contain typed constants. *Why:* a reviewer can change an assumption in one place and trust that everything follows (FAST, ICAEW code).
2. **One formula per row.** The same formula across a row (or column) of periods, no exceptions in the middle. *Why:* a one-off overwritten cell is the most common silent error in models (Panko).
3. **Label units and sources.** Every input says its unit (EUR, %, users), period and where it came from. *Why:* units and periods are mixed up more often than formulas are wrong.
4. **Short formulas, left to right.** Break long formulas into helper rows; refer to the row above or to inputs, not across the workbook. *Why:* shorter formulas are checked more often and read correctly.
5. **Build checks into the workbook.** A check row that must be zero (balance, totals, reconciliation) with a visible flag. *Why:* a check that recalculates with the model catches errors introduced later.
6. **Dates and periods as real values.** Store dates as dates, periods as a header row of dates, and derive months with functions. *Why:* text dates sort and compare wrongly and break lookups.
7. **Prefer exact lookups.** `XLOOKUP` or `INDEX/MATCH` with exact match; never approximate `VLOOKUP` on unsorted data. *Why:* approximate matches return a plausible wrong value without an error.
8. **Leave a readme sheet.** Purpose, owner, version, how to update, and known limits. *Why:* a workbook outlives its author's memory.

Sources: [FAST Standard](https://www.fast-standard.org/) (Flexible, Appropriate, Structured, Transparent), 2023 edition; ICAEW, [Financial Modelling Code](https://www.icaew.com/technical/technology/excel-community/financial-modelling-code), 2018; Panko, "What We Know About Spreadsheet Errors", *Journal of End User Computing* 10(2), 1998, revised 2008; [EuSpRIG](https://eusprig.org/) horror stories. Checked 2026-12-15.
