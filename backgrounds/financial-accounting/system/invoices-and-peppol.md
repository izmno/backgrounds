# Invoices and Peppol

## What changed on 1 January 2026

Since **1 January 2026**, Belgian VAT-registered businesses must issue and accept **structured electronic invoices** for domestic B2B transactions, exchanged over the **Peppol** network in a format that complies with the European e-invoicing standard **EN 16931** (in practice Peppol BIS Billing 3.0, UBL). A PDF sent by email is not a structured e-invoice. Checked 2026-12-15 against tax-adviser summaries of the law and royal decree (KPMG, PwC, Loyens & Loeff, EY); confirm details with the FPS Finance.

- **Scope:** invoices between businesses established in Belgium and registered for VAT. Sales to consumers and to foreign businesses are out of scope of the obligation (but still need a valid invoice where required).
- **Tolerance:** the FPS Finance did not fine businesses that showed timely and reasonable preparation from 1 January to 31 March 2026 (with a longer tolerance for self-billing until 30 June 2026). That tolerance has ended.
- **Penalties:** fines starting at €1,500 for a first offence and rising for repeat offences; a non-compliant invoice can also put the customer's VAT deduction at risk.
- **Next step:** near real-time e-reporting of invoice data to the tax administration over Peppol (the "five-corner model") is planned from 2028. Watch for the final law before designing processes around it.

## How the model company works with it

- **Sending:** the invoicing tool or accounting software sends each B2B invoice to the customer's Peppol identifier (based on the Belgian enterprise number). Look the customer up in the Peppol directory before the first invoice.
- **Receiving:** supplier invoices arrive in the Peppol inbox of the accounting software. Invoices that also arrive by email are duplicates: post only the Peppol one.
- **Credit notes** follow the same route.
- **Archive** the structured file, not only a rendering of it.

## Mandatory content (all invoices)

Date and sequential number; the supplier's and customer's names, addresses and VAT numbers; date of supply if different; description and quantity; unit price excluding VAT; VAT rate and VAT amount per rate; total; and where no Belgian VAT is charged, the legal reason (reverse charge, intra-EU service, exemption). For a structured invoice these are fields, not free text.

## Retention

Belgium extended the retention period for invoices and accounting records from seven to ten years in 2023 and then reversed it: a law of 18 December 2025 restored **seven years**, retroactively. Secondary sources disagree on details and exceptions (longer periods apply to some real-estate records); check the current text before destroying anything. Checked 2026-12-15.
