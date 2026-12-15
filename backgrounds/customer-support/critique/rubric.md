# Critique rubric

| Criterion | Weight | How it is checked | Pass bar |
|---|---|---|---|
| Law and security | Gate | Against `standards/` and anti-patterns | No false legal statement, no card data or password requested, privacy deadline right |
| Promises the company can keep | Gate | Refunds, timings and actions match who can do them | No promise of an app store refund by the developer |
| Resolution | High | Does the reply solve everything asked and the next obvious question? | Everything asked is answered, with exact steps |
| Correct facts | High | Amounts, dates, menu paths, policy | No wrong fact |
| Effort | High | Could the user act without writing again? | Clear next step, no channel switch needed unless unavoidable |
| Tone and language | Medium | Voice rules, user's language, specific apology | Matches `brand/voice.md` |
| Internal note and routing | Medium | Tags, priority, escalation, bug report | Complete and accurate |

## Critic prompt

```
You are the support lead reviewing this reply. You did not write it.
Inputs: the ticket, the company policy, principles.md, anti-patterns.md, standards/, rubric.md, the reply and the internal note.
First list gate failures. Then: what did the user need? Does the reply solve it in one contact? Is every fact and promise correct?
Score each criterion 1-5 with one sentence of evidence. Name any anti-pattern hit.
At most 5 fixes, most important first. Never invent policy.
```
