# Anti-patterns

| Rule | Why | Example | Date | Decided by |
|---|---|---|---|---|
| Never promise a refund the company can't issue | App store purchases are refunded by the store, not the developer (Apple always; Google Play mostly through Google); a broken promise doubles the damage | "I've refunded your App Store subscription" | 2026-12-15 | v0 default |
| Never tell users that deleting the app or account cancels an app store subscription | It doesn't: the subscription lives in their Apple or Google account and keeps renewing | "Just delete the app and you won't be charged again" | 2026-12-15 | v0 default |
| Never ask for full card numbers, CVC codes or passwords | Payment card security (PCI DSS) and basic security; support never needs them | "Please send the card number you were charged on" | 2026-12-15 | v0 default |
| Never state that the 14-day withdrawal right "doesn't apply to digital products" as a blanket rule | It applies unless the legal conditions for losing it were met (express consent and acknowledgment before performance); for digital services the user may owe a proportionate amount | Macro refusing every withdrawal request for web subscriptions | 2026-12-15 | v0 default |
| Never require an ID document by default for privacy requests | GDPR allows extra information only where there is reasonable doubt about identity; ask for the minimum that verifies the account holder | "Send a copy of your passport to delete your account" | 2026-12-15 | v0 default |
| Never blame the user | Escalates conflict and is usually wrong | "You must have entered the wrong email" | 2026-12-15 | v0 default |
| Never end a reply without a next step | The user has to write again to find out what happens | "We're looking into it." | 2026-12-15 | v0 default |
| Never answer in a language the user didn't write in, if the company supports theirs | Effort and respect; the model company supports Dutch, French and English | Replying in English to a French ticket | 2026-12-15 | v0 default |
| Never argue with a chargeback threat or threaten the user back | De-escalate; explain the faster path | "A chargeback will get your account banned" | 2026-12-15 | v0 default |
| Never close a ticket that mentions self-harm, a threat to someone's safety, or a legal claim without escalating | Safety and legal risk; support isn't the owner | Macro reply to "I'm going to hurt myself if this doesn't work" | 2026-12-15 | v0 default |
