# SPDX-License-Identifier: AGPL-3.0-or-later
# Regenerates this assignment's synthetic data. Run: python3 reference/generate.py
import os
import random, datetime as dt, csv
from zoneinfo import ZoneInfo
random.seed(42)
BX=ZoneInfo('Europe/Brussels'); UTC=dt.timezone.utc
D=os.path.join(os.path.dirname(os.path.abspath(__file__)), '../inputs')
users=[]; events=[]
uid=100000
start=dt.datetime(2026,10,29,tzinfo=UTC); end=dt.datetime(2026,12,3,tzinfo=UTC)
t=start
P={'ios':(0.78,0.55,0.16),'android':(0.70,0.47,0.10),'web':(0.62,0.60,0.13)}
while t<end:
    t+=dt.timedelta(minutes=random.expovariate(1/9))
    uid+=1
    plat=random.choices(['ios','android','web'],[0.45,0.40,0.15])[0]
    internal = random.random()<0.02
    country=random.choices(['BE','NL'],[0.7,0.3])[0]
    users.append((f'u{uid}',plat,country,'true' if internal else 'false'))
    events.append((f'u{uid}','signup_completed',t))
    if internal:
        for e in ['onboarding_completed','paywall_viewed','trial_started']:
            events.append((f'u{uid}',e,t+dt.timedelta(minutes=random.randint(1,30))))
        continue
    po,pp,pt=P[plat]
    cur=t
    if random.random()<po:
        late = random.random()<0.06
        cur=cur+dt.timedelta(days=random.uniform(8,20)) if late else cur+dt.timedelta(minutes=random.uniform(2,60*48))
        events.append((f'u{uid}','onboarding_completed',cur))
        if random.random()<0.08: events.append((f'u{uid}','onboarding_completed',cur+dt.timedelta(seconds=1)))  # duplicate
        if random.random()<pp:
            n=random.choice([1,1,1,2,3])
            pv=cur+dt.timedelta(hours=random.uniform(0.1,24*10))
            for k in range(n): events.append((f'u{uid}','paywall_viewed',pv+dt.timedelta(hours=k*5)))
            if random.random()<pt/pp*1.0 if False else random.random()<0.25:
                events.append((f'u{uid}','trial_started',pv+dt.timedelta(minutes=random.uniform(1,600))))
    else:
        # some skip onboarding but see paywall and start trial via settings
        if random.random()<0.05:
            pv=t+dt.timedelta(hours=random.uniform(1,72))
            events.append((f'u{uid}','paywall_viewed',pv))
            if random.random()<0.4: events.append((f'u{uid}','trial_started',pv+dt.timedelta(minutes=5)))
events=[e for e in events if e[2]<dt.datetime(2026,12,16,tzinfo=UTC)]
events.sort(key=lambda e:e[2])
with open(f'{D}/users.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['user_id','platform','country','is_internal']); w.writerows(users)
with open(f'{D}/events.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['user_id','event','ts_utc'])
    for u,e,ts in events: w.writerow([u,e,ts.strftime('%Y-%m-%dT%H:%M:%SZ')])
# key
ev={}
for u,e,ts in events: ev.setdefault(u,{}).setdefault(e,[]).append(ts)
res={}; naive={}
for u,plat,c,internal in users:
    s=ev[u]['signup_completed'][0]
    d=s.astimezone(BX).date()
    for target,cond in [(res, internal=='false' and d.year==2026 and d.month==11),(naive, s.year==2026 and s.month==11)]:
        if not cond: continue
        r=target.setdefault(plat,[0,0,0,0]); r[0]+=1
        on=[x for x in ev[u].get('onboarding_completed',[]) if s<=x<=s+dt.timedelta(days=7)] if target is res else ev[u].get('onboarding_completed',[])
        if not on: continue
        r[1]+=1 if target is res else len(on)
        o=min(on)
        pv=[x for x in ev[u].get('paywall_viewed',[]) if o<=x<=s+dt.timedelta(days=14)] if target is res else ev[u].get('paywall_viewed',[])
        if not pv: continue
        r[2]+=1 if target is res else len(pv)
        p=min(pv)
        tr=[x for x in ev[u].get('trial_started',[]) if p<=x<=s+dt.timedelta(days=14)] if target is res else ev[u].get('trial_started',[])
        if tr: r[3]+=1 if target is res else len(tr)
tot=[sum(v[i] for v in res.values()) for i in range(4)]
print('key',res,'total',tot)
for k,v in list(res.items())+[('total',tot)]:
    print(k,[round(v[i]/v[0]*100,1) for i in range(4)], 'step', [round(v[i]/v[i-1]*100,1) for i in range(1,4)])
print('naive',naive)
print('rows',len(users),len(events))
