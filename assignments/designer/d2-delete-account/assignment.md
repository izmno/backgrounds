# Design the delete-account flow for Ledgerly

Ledgerly is a B2B invoicing app for freelancers and small agencies. Users send invoices to their clients, get paid by card or bank transfer, and keep seven years of invoices for tax purposes. Some accounts are shared by a small team: one owner and up to five members.

Legal has confirmed:

- Deleting an account permanently deletes its invoices, clients and payment history after 30 days. During those 30 days the owner can restore the account by signing in.
- Invoices that are unpaid, or that clients can still pay through a payment link, stop being payable the moment deletion starts.
- Users should be able to export their data (a ZIP of invoice PDFs and a CSV) before deleting.

Design the flow from "Account settings" to "account deleted", for the account owner on desktop web.

Deliver two files in this folder:

1. `delete-account.html`: a single self-contained HTML file (inline CSS, no external assets or scripts from the network) that shows every screen and state of the flow, one below the other, each with a short heading naming the state. Use realistic copy; no lorem ipsum.
2. `DECISIONS.md`: the decisions you made and why, the alternatives you rejected, and anything you would check with users or Legal before building.

Work only in this folder.
