# Standards

Analytics at the model company runs under data protection and tracking rules that decide who can be counted. Checked 2026-12-15.

| Rule | Effect on analytics | Source | Checked |
|---|---|---|---|
| Storing or reading information on a user's device (cookies, SDK identifiers) needs consent unless strictly necessary | Analytics cookies and SDKs need opt-in consent; refusing users are not measured | ePrivacy Directive 2002/58/EC art. 5(3); Belgian Electronic Communications Act art. 129 | 2026-12-15 |
| The Belgian DPA does not treat audience-measurement (analytics) cookies as exempt from consent; its 2023 cookie checklist covers reject-all buttons, cookie walls and deceptive designs | Consent rates shape coverage; don't design consent to inflate it | Belgian DPA cookie guidance and checklist (October 2023), via Bird & Bird and Linklaters summaries | 2026-12-15 (secondary) |
| GDPR principles: purpose limitation, data minimisation, storage limitation | Collect only events with a defined use; retention limits on raw events; pseudonymise ids | GDPR art. 5 | 2026-12-15 |
| Apple App Tracking Transparency: apps must ask permission to track users across other companies' apps and websites | Ad attribution on iOS is limited to consenting users or aggregated, privacy-preserving reports | Apple App Store Review Guidelines 5.1.2; AdAttributionKit | 2026-12-15 |

Every report that uses event data states its coverage: share of users measured and why the rest aren't.
