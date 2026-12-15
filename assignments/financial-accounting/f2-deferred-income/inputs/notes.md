# Deferred income: notes from the bookkeeper

Groenling BV, financial year = calendar year, Belgian GAAP.

- **Policy (approved January 2026):** monthly web plans are recognised when billed. Annual web plans are recognised over twelve months: 1/12 in the month of sale and 1/12 in each of the next eleven months. The unearned part is deferred income (account 493).
- **Prices:** €44.99 incl. 21% VAT for an annual plan until 30 June 2026, €49.99 from 1 July 2026. Monthly plan €4.99 incl. VAT.
- **Refunds:** plans refunded under the 14-day withdrawal right are cancelled in full; they never earn anything. `units_refunded_within_14_days` is reported on the row of the original sale.
- **Bookkeeping:** every month, annual plan sales (net of VAT and refunds) are credited to 493, and that month's release is debited from 493 to 700. December's sales are already posted to 493; December's release is not.
- **Account 493 balance at 31 December 2026, before the December release:** €73,471.54.
- `annual-plans-2025.csv` gives the net annual plan sales of 2025 by month, under the same policy.
