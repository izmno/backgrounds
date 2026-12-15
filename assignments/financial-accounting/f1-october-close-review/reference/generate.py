# SPDX-License-Identifier: AGPL-3.0-or-later
# Regenerates this assignment's synthetic data. Run: python3 reference/generate.py
import os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../inputs')
acc="""Assets:400-Customers
Assets:411-VAT-recoverable
Assets:416-Payment-processor
Assets:2400-Office-equipment
Assets:499-Suspense
Assets:550-Bank-KBC
Liabilities:440-Suppliers
Liabilities:451-VAT-payable
Liabilities:453-Withholding-tax
Liabilities:454-Social-security
Liabilities:455-Salaries-payable
Liabilities:492-Accrued-charges
Liabilities:493-Deferred-income
Equity:140-Profit-carried-forward
Income:700-Subscriptions-web
Income:701-Subscriptions-app-stores
Income:705-Sponsored-placements
Expenses:61-Hosting
Expenses:61-Office-rent
Expenses:61-Payment-processor-fees
Expenses:61-Representation
Expenses:61-Software-and-small-equipment
Expenses:62-Salaries
Expenses:62-Employer-social-security
Expenses:65-Bank-charges""".split()
T=[]
def tx(d,payee,narr,*posts):
    T.append((d,payee,narr,posts))
tx('2026-09-30','Opening','Balances at 30 September 2026',('Assets:550-Bank-KBC',84200.00),('Liabilities:493-Deferred-income',-18400.00),('Equity:140-Profit-carried-forward',-65800.00))
tx('2026-10-01','Immo Dampoort BV','Office rent October (no VAT, lease without VAT option)',('Expenses:61-Office-rent',2500.00),('Assets:550-Bank-KBC',-2500.00))
tx('2026-10-04','Cloudhost SA','Invoice CH-2026-0917 hosting September (Peppol)',('Expenses:61-Hosting',3200.00),('Assets:411-VAT-recoverable',672.00),('Liabilities:440-Suppliers',-3872.00))
tx('2026-10-09','Cloudhost SA','Invoice CH-2026-0917 hosting September (email)',('Expenses:61-Hosting',3200.00),('Assets:411-VAT-recoverable',672.00),('Liabilities:440-Suppliers',-3872.00))
tx('2026-10-12','Bureaumarkt NV','Laptop for new developer (invoice BM-77812)',('Expenses:61-Software-and-small-equipment',2600.00),('Assets:411-VAT-recoverable',546.00),('Assets:550-Bank-KBC',-3146.00))
tx('2026-10-15','Versmarkt NV','Invoice 2026-118 sponsored placements 15 Oct - 14 Nov',('Assets:400-Customers',12100.00),('Income:705-Sponsored-placements',-10000.00),('Liabilities:451-VAT-payable',-2100.00))
tx('2026-10-20','Cloudhost SA','Payment CH-2026-0917',('Liabilities:440-Suppliers',3827.00),('Assets:550-Bank-KBC',-3827.00))
tx('2026-10-22','Restaurant De Gouden Lepel','Team dinner after release',('Expenses:61-Representation',480.00),('Assets:411-VAT-recoverable',57.60),('Assets:550-Bank-KBC',-537.60))
tx('2026-10-25','Web customer #48213','Refund annual plan bought 21 Oct (within 14 days)',('Expenses:61-Software-and-small-equipment',44.99),('Assets:416-Payment-processor',-44.99))
tx('2026-10-28','Payment processor','Payout of October web sales',('Assets:550-Bank-KBC',17879.71),('Expenses:61-Payment-processor-fees',412.30),('Assets:416-Payment-processor',-18292.01))
tx('2026-10-30','Apple Distribution International Ltd (Ireland)','App Store proceeds October (payout)',('Assets:550-Bank-KBC',3120.40),('Income:701-Subscriptions-app-stores',-2578.84),('Liabilities:451-VAT-payable',-541.56))
tx('2026-10-31','Payment processor','October web sales: monthly plans',('Assets:416-Payment-processor',4840.00),('Income:700-Subscriptions-web',-4000.00),('Liabilities:451-VAT-payable',-840.00))
tx('2026-10-31','Payment processor','October web sales: 300 annual plans at 44.99',('Assets:416-Payment-processor',13497.00),('Income:700-Subscriptions-web',-11154.55),('Liabilities:451-VAT-payable',-2342.45))
tx('2026-10-31','Social secretariat','Payroll October',('Expenses:62-Salaries',48000.00),('Expenses:62-Employer-social-security',12000.00),('Liabilities:454-Social-security',-18273.60),('Liabilities:453-Withholding-tax',-9800.00),('Liabilities:455-Salaries-payable',-31914.40))
tx('2026-10-31','Staff','Net salaries October',('Liabilities:455-Salaries-payable',31926.40),('Assets:550-Bank-KBC',-31926.40))
tx('2026-10-31','Deferred income','Release of deferred income from earlier annual plans',('Liabilities:493-Deferred-income',1533.33),('Income:700-Subscriptions-web',-1533.33))
out=['; Groenling BV - general ledger, October 2026 (draft, before review)','; Accounts follow the Belgian minimum chart of accounts; amounts in EUR.','']
out+=[f'2026-01-01 open {a}' for a in acc]+['']
bank=84200.00
for d,p,n,posts in T:
    out.append(f'{d} * "{p}" "{n}"')
    for a,x in posts: out.append(f'  {a:<44}{x:>12.2f} EUR')
    out.append('')
open(f'{D}/books-2026-10.beancount','w').write('\n'.join(out))
# bank statement: actual
rows=[('2026-10-01','Immo Dampoort BV','Rent October',-2500.00),
('2026-10-12','Bureaumarkt NV','BM-77812',-3146.00),
('2026-10-20','Cloudhost SA','CH-2026-0917',-3872.00),
('2026-10-22','Restaurant De Gouden Lepel','Card payment',-537.60),
('2026-10-28','Payment processor','Payout',17879.71),
('2026-10-30','Apple Distribution Intl','Proceeds',3120.40),
('2026-10-31','Staff','Net salaries October',-31926.40),
('2026-10-31','KBC','Account and card fees Q3',-38.50)]
b=84200.00; lines=['date,counterparty,reference,amount,balance','2026-09-30,,Opening balance,,84200.00']
for d,c,r,a in rows:
    b=round(b+a,2); lines.append(f'{d},{c},{r},{a:.2f},{b:.2f}')
open(f'{D}/bank-kbc-2026-10.csv','w').write('\n'.join(lines)+'\n')
led=84200-2500-3146-3827-537.60+17879.71+3120.40-31926.40
print('bank closing',b,'ledger bank',round(led,2),'diff',round(led-b,2))
print('annual net',11154.55,'earned',round(11154.55/12,2),'defer',round(11154.55-11154.55/12,2))
print('sponsor oct',round(10000*17/31,2),'defer',round(10000*14/31,2))
