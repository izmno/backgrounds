# Spreadsheets proficiency

Workbooks and models with formulas: how to work well in this medium and how to check your own output before handing it in.

**Status: v0, no assignment yet.** Practices are seeded from published modelling standards and spreadsheet error research. There is no graded assignment because the eval image has neither openpyxl nor LibreOffice, so a workbook can't be built or recalculated inside a run. Adding both to `eval/docker/Dockerfile` comes first; the first assignment (planned: fix a VAT and deferred-income schedule with hard-coded numbers) follows. Until then nothing here has been tested by the loop.

- **Used by backgrounds:** `general-management`, `business-operations`, `analytics`, `it-and-business-systems`, `growth-marketing`, `partnerships-and-deals`, `pricing-and-monetization`, `financial-accounting`, `financial-planning-and-analysis`, `tax`, `regulatory-compliance`, `talent-acquisition`, `people-operations`.
- **Roles reached:** 27.
- **Adapters:** [openpyxl and LibreOffice headless](adapters/openpyxl-and-libreoffice.md) (written, not yet in the eval image).
- **Checks (planned):** recalculates without errors; outputs move when inputs change; no typed numbers in calculation cells.

A proficiency never holds discipline judgement: the background says what to make and why; this says how to make it well in the medium and how to check it. In a conflict, the background wins on content and the proficiency wins on mechanics.

| File | What it holds |
|---|---|
| [`practices.md`](practices.md) | Craft rules for workbooks |
| [`pitfalls.md`](pitfalls.md) | Known failure modes, with fixes |
| [`adapters/`](adapters/) | Tools and their quirks |
| [`checks/`](checks/) | Planned checks |
| [`examples/`](examples/) | Small good and bad layouts |
| [`log/`](log/) | Findings routed here and what changed |

## Before you hand in

1. Recalculate the workbook and look for error values (`#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`).
2. Change one input and check that every output that should move does.
3. No typed numbers inside formulas or in calculation rows; every constant lives in an input cell with a label and a source.
4. Totals cross-check: row totals equal column totals; balances tie to their source.
5. If you wrote the file with a library that doesn't calculate (openpyxl), say so, or recalculate it with LibreOffice before handing in.
