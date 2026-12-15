# SPDX-License-Identifier: AGPL-3.0-or-later
# Regenerates this assignment's synthetic data. Run: python3 reference/generate.py
import os
import random, datetime as dt, csv
random.seed(20261215)
D=os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
rows=[]
d=dt.date(2026,1,1)
while d<=dt.date(2026,12,31):
    price_a = 44.99 if d < dt.date(2026,7,1) else 49.99
    base = 8 + (6 if d.month==1 else 0) + (10 if d.month in (9,) else 0) + (25 if (d.month==11 and d.day>=27) or (d.month==12 and d.day<=1) else 0)
    ua = max(0,int(random.gauss(base,3)))
    ra = sum(1 for _ in range(ua) if random.random()<0.03)
    um = max(0,int(random.gauss(20,5)))
    rm = sum(1 for _ in range(um) if random.random()<0.02)
    rows.append((d.isoformat(),'annual',f'{price_a:.2f}',ua,ra))
    rows.append((d.isoformat(),'monthly','4.99',um,rm))
    d+=dt.timedelta(days=1)
with open(f'{D}/inputs/web-sales-2026.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['date','plan','price_incl_vat','units_sold','units_refunded_within_14_days']); w.writerows(rows)
# opening from 2025: net per sale month
op=[(m, round(random.uniform(3000,6000),2)) for m in range(1,13)]
with open(f'{D}/inputs/annual-plans-2025.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['sale_month_2025','net_sales_excl_vat']); w.writerows([(f'2025-{m:02d}',v) for m,v in op])
opening=round(sum(v*(m-1)/12 for m,v in op),2)
# 2026
net_by_month={m:0.0 for m in range(1,13)}
for date,plan,p,u,r in rows:
    if plan!='annual': continue
    m=int(date[5:7]); net_by_month[m]+= (u-r)*float(p)/1.21
add=round(sum(net_by_month.values()),2)
closing=round(sum(v*(m-1)/12 for m,v in net_by_month.items()),2)
released=round(opening+add-closing,2)
dec_release = round(sum(v/12 for m,v in net_by_month.items()) + sum(v/12 for m,v in op if m-1>=12-0 and False),2)
# December release: 2026 plans each 1/12 (all months m<=12 are active in Dec); 2025 plans sold in month m active through month m+11 of following... 2025 plan sold m: months m..m+11 -> in 2026 months 1..m-1. Dec 2026 active if m-1>=12 -> none.
print('opening',opening,'additions',add,'released',released,'closing',closing,'dec release',dec_release)
print({m:round(v,2) for m,v in net_by_month.items()})
# naive mistakes
naive_gross=round(sum(sum((u-r)*float(p) for date,plan,p,u,r in rows if plan=='annual' and int(date[5:7])==m)*(m-1)/12 for m in range(1,13)),2)
norefund=round(sum(sum(u*float(p)/1.21 for date,plan,p,u,r in rows if plan=='annual' and int(date[5:7])==m)*(m-1)/12 for m in range(1,13)),2)
print('mistake incl VAT',naive_gross,'mistake ignoring refunds',norefund)
# daily-basis alternative
daily=0
for date,plan,p,u,r in rows:
    if plan!='annual':continue
    dd=dt.date.fromisoformat(date); end=dt.date(2026,12,31)
    used=(end-dd).days+1; daily+=(u-r)*float(p)/1.21*max(0,365-used)/365
print('daily basis closing',round(daily,2))
