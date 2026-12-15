# Checks

None written yet: they need openpyxl and LibreOffice in the eval image. Planned, in order:

1. `recalc-check`: recalculate with LibreOffice headless and list every error value.
2. `sensitivity-check`: change named inputs, recalculate, and check the named outputs move (or stay) as declared.
3. `constants-check`: list calculation cells whose formulas contain typed numbers other than 0, 1, 12 and 100.
