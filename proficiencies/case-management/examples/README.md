# Examples

## Triage: single tickets vs the queue

Bad: each crash judged alone.

```csv
id,category,priority,language,macro,escalate
T106,bug,P2,en,M-BUG-ACK,no
T109,bug,P2,nl,M-BUG-ACK,no
T112,bug,P2,en,M-BUG-ACK,no
```

Good: three users, same crash, same day, so it's an incident.

```csv
id,category,priority,language,macro,escalate
T106,bug,P1,en,M-BUG-ACK,yes
T109,bug,P1,nl,M-BUG-ACK,yes
T112,bug,P1,en,M-BUG-ACK,yes
```

## Article title

Bad: `Shopping list module v4 regression`. Good: `The app closes when I open my shopping list (Android)`.
