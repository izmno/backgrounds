# Practices

Craft rules for the medium, each with a reason. What to say to a customer and which policy applies live in the `customer-support` background.

1. **Read the queue before the ticket.** Scan subjects, platforms and times for the same problem from several people, and for repeat contacts from one person. *Why:* single tickets hide incidents; the third report of a crash is not a P2 bug but an outage.
2. **One category, chosen by priority.** When a ticket fits two categories, choose the one that leads to the higher priority, and add the other as a tag if the system allows. *Why:* routing and response-time targets follow the category; a legal threat filed as a how-to waits days.
3. **Use the team's values exactly.** Categories, tags, priorities and macro names are a closed list; copy them, don't paraphrase or translate them. *Why:* reports, routing rules and macros match on exact strings; `Billing refund` and `billing-refund` are two different things to a machine.
4. **A macro is a starting point.** Fill every placeholder, cut what doesn't apply, and answer anything the macro doesn't. Use `none` and write by hand for safety, security and angry or legal cases. *Why:* a wrong or half-filled macro costs more effort than no reply.
5. **Link, don't copy.** Link duplicates to one parent ticket or incident; link articles rather than pasting their text into replies. *Why:* one fix then closes all linked tickets, and articles stay the single source (KCS: "solve" and "evolve").
6. **Write articles in the user's words.** Title an article with the problem as users describe it, then environment, cause and resolution; mark who owns it and when it was last checked. *Why:* people search with symptoms, not internal names (KCS v6 article structure).
7. **Routing rules are code.** Write them as an ordered list with a default at the end, test them against a sample of real tickets, and check every category reaches a queue. *Why:* gaps and overlaps in rules send tickets nowhere or twice.
8. **Leave a note for the next shift.** Record patterns, open incidents and tickets waiting on someone, in a few lines. *Why:* support is a relay; context lost between shifts becomes repeated questions to the user.

Sources: Consortium for Service Innovation, [KCS v6 Practices Guide](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide); ISO 18295-1:2017 (customer contact centres). Checked 2026-12-15.
