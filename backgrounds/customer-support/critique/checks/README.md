# Hard checks

| Check | What it verifies | Tooling |
|---|---|---|
| Unfilled placeholders | No `{{name}}`, `[CUSTOMER]` or similar left in a reply | grep |
| Forbidden requests | No request for card numbers, CVC or passwords | Pattern list, later a script |
| Language | Reply in the ticket's language | Language detection, later |
