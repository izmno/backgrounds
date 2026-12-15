# SPDX-License-Identifier: AGPL-3.0-or-later
# Regenerates this assignment's synthetic data. Run: python3 reference/generate.py
# Generates the l1 ledger assignment: a correct November 2026 ledger, a broken copy and a bank CSV.
import os
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
HDR = """; Groenling BV - general ledger, November 2026
; Accounts follow the Belgian minimum chart of accounts; amounts in EUR.

2026-01-01 open Assets:400-Customers
2026-01-01 open Assets:411-VAT-recoverable
2026-01-01 open Assets:416-Payment-processor
2026-01-01 open Assets:499-Suspense
2026-01-01 open Assets:550-Bank-KBC
2026-01-01 open Liabilities:440-Suppliers
2026-01-01 open Liabilities:451-VAT-payable
2026-01-01 open Liabilities:455-Salaries-payable
2026-01-01 open Equity:140-Profit-carried-forward
2026-01-01 open Income:705-Sponsored-placements
2026-01-01 open Expenses:61-Hosting
2026-01-01 open Expenses:61-Office-rent
2026-01-01 open Expenses:61-Office-supplies
"""
OPEN65 = "2026-01-01 open Expenses:65-Bank-charges\n"
OPENING = """
2026-10-31 * "Opening" "Balances at 31 October 2026"
  Assets:550-Bank-KBC               20000.00 EUR
  Assets:416-Payment-processor       6240.50 EUR
  Assets:400-Customers               9680.00 EUR
  Liabilities:455-Salaries-payable  -14200.00 EUR
  Equity:140-Profit-carried-forward
"""
# (date, payee, narration, postings, bank amount or None, bank ref)
T = [
 ("2026-11-03", "Cloudhost", "Hosting October, invoice CH-2026-1043", [("Expenses:61-Hosting", 800.00), ("Assets:411-VAT-recoverable", 168.00), ("Assets:550-Bank-KBC", -968.00)], -968.00, "CH-2026-1043"),
 ("2026-11-05", "Kantoorpark Leie", "Office rent November", [("Expenses:61-Office-rent", 1500.00), ("Assets:550-Bank-KBC", -1500.00)], -1500.00, "HUUR-11"),
 ("2026-11-07", "Payment processor", "Payout October", [("Assets:550-Bank-KBC", 6240.50), ("Assets:416-Payment-processor", -6240.50)], 6240.50, "PO-2026-10"),
 ("2026-11-10", "Salaries", "Net salaries October", [("Liabilities:455-Salaries-payable", 14200.00), ("Assets:550-Bank-KBC", -14200.00)], -14200.00, "SAL-2026-10"),
 ("2026-11-12", "Smaakmakers BV", "Payment invoice GR-2026-0311", [("Assets:550-Bank-KBC", 9680.00), ("Assets:400-Customers", -9680.00)], 9680.00, "GR-2026-0311"),
 ("2026-11-18", "Officeshop", "Office supplies, invoice OS-88412", [("Expenses:61-Office-supplies", 150.00), ("Assets:411-VAT-recoverable", 31.50), ("Assets:550-Bank-KBC", -181.50)], -181.50, "OS-88412"),
 ("2026-11-24", "Officeshop", "Credit note OS-CN-2207 on invoice OS-88412 (returned chair mat)", [("Assets:550-Bank-KBC", 45.00), ("Expenses:61-Office-supplies", -37.19), ("Assets:411-VAT-recoverable", -7.81)], 45.00, "OS-CN-2207"),
 ("2026-11-27", "Oogst Media", "Invoice GR-2026-0327, sponsored recipes November", [("Assets:400-Customers", 7260.00), ("Income:705-Sponsored-placements", -6000.00), ("Liabilities:451-VAT-payable", -1260.00)], None, None),
 ("2026-11-30", "KBC", "Account fees November", [("Expenses:65-Bank-charges", 12.50), ("Assets:550-Bank-KBC", -12.50)], -12.50, "FEES-11"),
]
bank_close = round(20000 + sum(t[4] for t in T if t[4] is not None), 2)

def fmt(t):
    d, p, n, ps = t[:4]
    s = f'\n{d} * "{p}" "{n}"\n'
    for a, x in ps: s += f"  {a:<36}{x:>10.2f} EUR\n"
    return s

good = HDR + OPEN65 + OPENING + "".join(fmt(t) for t in T) + f"\n2026-12-01 balance Assets:550-Bank-KBC {bank_close:.2f} EUR\n"
# Broken copy: seven mechanical faults.
B = [list(t) for t in T]
B[0][3] = [("Expenses:61-Hosting", 800.00), ("Assets:411-VAT-recoverable", 168.00), ("Assets:550-Bank-KBC", -986.00)]  # L1 transposed amount
B[1][3] = [("Expenses:61-Ofice-rent", 1500.00), ("Assets:550-Bank-KBC", -1500.00)]  # L2 misspelled account
B[4][3] = [("Assets:550-Bank-KBC", -9680.00), ("Assets:400-Customers", 9680.00)]  # L4 sign flip
B[6][3] = [("Assets:550-Bank-KBC", 45.00), ("Assets:499-Suspense", -45.00)]  # L5 parked in suspense
B[6][2] = "Unidentified receipt OS-CN-2207"
broken_t = B[:4] + [B[3]] + B[4:]  # L3 salaries imported twice
broken = HDR + OPENING + "".join(fmt(t) for t in broken_t)  # L6 bank charges account never opened
broken += f"\n2026-11-30 balance Assets:550-Bank-KBC {bank_close:.2f} EUR  ; closing balance per statement\n"  # L7 assertion dated start of 30 Nov
open(f"{out}/reference/books-2026-11-fixed.beancount", "w").write(good)
open(f"{out}/inputs/books-2026-11.beancount", "w").write(broken)
# Bank CSV
rows = ["date;description;reference;amount;balance"]
b = 20000.00
for t in T:
    if t[4] is None: continue
    b = round(b + t[4], 2)
    desc = {"CH-2026-1043": "CLOUDHOST BV", "HUUR-11": "KANTOORPARK LEIE HUUR NOV", "PO-2026-10": "PAYMENT PROCESSOR PAYOUT",
            "SAL-2026-10": "LONEN OKT BATCH", "GR-2026-0311": "SMAAKMAKERS BV", "OS-88412": "OFFICESHOP NV",
            "OS-CN-2207": "OFFICESHOP NV TERUGBETALING", "FEES-11": "KBC BEHEERSKOSTEN"}[t[5]]
    rows.append(f"{t[0]};{desc};{t[5]};{t[4]:.2f};{b:.2f}")
open(f"{out}/inputs/bank-kbc-2026-11.csv", "w").write("\n".join(rows) + "\n")
print("bank close", bank_close)
