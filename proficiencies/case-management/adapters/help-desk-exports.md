# Adapter: help desk exports

Most help desks (Zendesk, Freshdesk, Help Scout, Intercom) export tickets as CSV or JSON with similar fields. This adapter describes the plain format the assignments use and what to watch for in real exports. Checked 2026-12-15.

## Tickets as CSV

```csv
id,received,channel,platform,subject,body
T101,2026-12-14 08:12,email,web,Charged twice,"Hi, I bought the annual plan..."
```

- Fields with commas, quotes or line breaks are quoted; a quote inside is doubled (`""`), per RFC 4180.
- Times are local unless the column says UTC; check before counting "within 24 hours".
- Real exports add requester id, tags, status, assignee and custom fields; a requester id is how you find repeat contacts.

## Triage output

One row per ticket, `id` first, then the columns the task asks for, values from the team's closed lists. Check it with [`checks/csv-key.mjs`](../checks/csv-key.mjs) against your own expectations, or the grader's key.

## Macros and articles

- Macros are stored as text with placeholders (`{{ticket.requester.first_name}}` in Zendesk, `{{contact.name}}` in others). A placeholder left in a reply is a visible failure.
- A Markdown knowledge base: one file per article, front matter with `title`, `owner`, `updated`, `languages`; body with Issue, Environment, Cause, Resolution (KCS article structure).
