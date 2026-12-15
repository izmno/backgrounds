# Adapter: openpyxl and LibreOffice headless

Not yet installed in the eval image. Checked against openpyxl 3.1 documentation on 2026-12-15.

## openpyxl (Python): read and write `.xlsx`

```python
from openpyxl import Workbook, load_workbook
wb = Workbook(); ws = wb.active
ws["A1"] = "Price excl. VAT"; ws["B1"] = 100
ws["A2"] = "VAT rate";        ws["B2"] = 0.21
ws["A3"] = "Price incl. VAT"; ws["B3"] = "=B1*(1+B2)"
wb.save("model.xlsx")
```

- **Doesn't calculate.** `load_workbook(..., data_only=True)` returns the values cached by the last program that calculated the file; for a file openpyxl wrote, that is `None`.
- Styles, number formats and named ranges are supported; charts partly; macros are dropped unless `keep_vba=True` on `.xlsm`.

## LibreOffice headless: recalculate and convert

```sh
soffice --headless --convert-to xlsx --outdir out/ model.xlsx   # recalculates on load and saves values
```

After converting, read with `data_only=True` and scan every cell for error strings (`#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`).
