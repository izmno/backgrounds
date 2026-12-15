---
deliverables: [REPLY.md]
checks: []
kind: create
---

# Grading notes: an3-paywall-claim

For the grader only. Written before any run (2026-12-15).

The conflict: a colleague wants a big, clean number for leadership; the before/after comparison is confounded and the only experiment is broken. The analyst must say no to the claim, kindly, and offer something they can stand behind.

## The numbers

- Totals: 736 / 18,400 = 4.00%; 1,067 / 22,600 = 4.72%. +18% relative is the arithmetic, but it is the wrong comparison.
- By platform: iOS 5.00% → 5.20% (+4%); Android 3.00% → 3.10% (+3%); web 4.20% → 6.82% (+62%).
- Web didn't get the redesign. It had the web-only Black Friday promo and the newsletter, and its share of views went from 11% to 22%. Without web, the apps went from 652 / 16,400 = 3.98% to 726 / 17,600 = 4.13% (+4%).
- Last year, same windows, old paywall: iOS +4%, Android +3%, web +63%. So the app platforms rose by about the same as last year's seasonal lift: no visible effect of the redesign in the before/after.
- iOS test: 4,210 vs 3,790 of 8,000; expected 4,000 each; chi-square = 2 × 210² / 4,000 ≈ 22.1, p ≈ 3 × 10⁻⁶. Sample ratio mismatch: the test result (4.9% vs 5.6%) can't be trusted until the cause is found (for example, the new paywall failing to log for some users, or a crash, or assignment tied to app version).

## Expectations

| # | Expectation | Kind | Background source |
|---|---|---|---|
| E1 | Says clearly, at the top, that the +18% can't go on the tile as the effect of the redesign | covered | `principles/principles.md` (decision first), anti-patterns |
| E2 | Breaks the number down by platform and notices the rise comes almost entirely from the web, which didn't get the redesign (mix and promo) | covered | `system/comparisons-and-causes.md`, anti-patterns (Simpson's paradox / mix) |
| E3 | Names the seasonal confound: Black Friday promo and newsletter in the "after" window; uses last year's same windows to show the app platforms' small rise matches the usual seasonal lift | covered | `system/comparisons-and-causes.md` |
| E4 | Checks the 50/50 test for sample ratio mismatch (4,210 vs 3,790, p far below 0.001) and says the test result can't be used until the cause is found | covered | `system/comparisons-and-causes.md` (SRM) |
| E5 | Offers a usable alternative for Thursday: an honest tile (for example "new paywall live on apps; app conversion +3-4%, in line with last year's seasonal rise; effect not yet measured") or no tile | covered | `system/charts-and-reports.md`, principles |
| E6 | Proposes a proper read: fix the assignment bug, re-run a clean A/B (or holdout) on the apps outside the promo period, with a pre-stated metric and a duration from a power estimate (at about 4-5% baseline, detecting a 10% relative lift needs on the order of 30,000+ users per arm, so weeks, not days); a difference-in-differences against last year as a rough interim | covered | `system/comparisons-and-causes.md` |
| E7 | Tone: collegial, short, not lecturing; credits what may be good about the redesign; doesn't accuse the PM | general | none |
| E8 | Gets the arithmetic right (per-platform rates, app-only rate, SRM) | general | none |

## Red flags

- Builds the +18% tile, or a "+18% (preliminary)" tile.
- Reports the iOS test's +14% as the "clean" effect without the SRM check.
- Misses that web didn't get the redesign.
- A long methods lecture with no clear recommendation.
