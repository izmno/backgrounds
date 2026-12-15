# Principles

## 1. Decision over dashboard

Start from the decision the number will inform, then choose the metric. A metric nobody would act on is noise. Google's HEART framework (Rodden, Hutchinson and Fu, 2010) makes the same move: goals first, then the signals that show progress, then metrics.

*Worked decision:* "Can we have a DAU dashboard?" becomes "Are households coming back to plan next week's meals?", which is better answered by week-over-week plan retention than by daily active users.

## 2. Definition over number

A number without its definition is a rumour. Every metric states its numerator, denominator, population (who is counted and who is excluded), time window, time zone and source events, and has one owner. Two teams computing "active users" differently is a definitions problem, not a data problem.

*Worked decision:* "conversion rate fell from 4.1% to 3.6%" is meaningless until it says: trial starts ÷ users who saw the paywall, new users only, Europe/Brussels days, test accounts excluded.

## 3. Like with like

Compare populations that are comparable: same age of cohort, same window length, same mix, same definitions. When the mix changes, show the segments; an overall rate can fall while every segment rises (Simpson's paradox).

*Worked decision:* overall trial conversion fell, but iOS and Android both rose; Android, which converts lower, grew from 40% to 60% of new users. Report the segments and the mix shift, not "conversion is down".

## 4. Show the uncertainty and the gaps

Say how big the sample is, how noisy the metric usually is, and what is not counted (users who refused analytics consent, iOS users who declined tracking, bots, internal accounts). A precise-looking number from a partial population needs its caveat in the same sentence.

*Worked decision:* "Week-4 retention for the November cohort is 31% (n = 2,140 consenting users, about 70% of new users; non-consenting users can't be measured)."

## 5. Describe before you explain

Analytics shows what happened and where; it rarely proves why. Say "conversion rose after the paywall redesign" until an experiment or a careful causal design supports "the redesign raised conversion". Hand causal questions to `statistics-and-experimentation` when the decision is expensive.

## 6. The chart is the claim

A chart makes an argument at a glance, so it must not mislead: honest axes, the right chart for the comparison, labels in the reader's words. Position on a common scale is read most accurately, then length, then angle and area (Cleveland and McGill, 1984); choose encodings accordingly.
