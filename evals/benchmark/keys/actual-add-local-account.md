# Key: actual-add-local-account (Actual Budget v26.11.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Add account opens a dialog with "Create a local account" and "Set up bank sync"; the local option opens "Create Local Account" with Name, Off budget, Balance, Back, Create | "Add account" dialog lists "Create a local account" and "Set up bank sync". "Create Local Account" dialog has "Name:", an "Off budget" checkbox, "Balance:", and Back / Create buttons. Back returns to the "Add account" dialog. | match |
| 2 | Placeholder "e.g. Bank, Savings, Credit Card, Cash"; Off budget unchecked; Balance 0 | Placeholder is "e.g. Bank, Savings, Credit Card, Cash". Off budget is unchecked and Balance shows "0" when the dialog opens. | match |
| 3 | Empty name shows "Name cannot be blank." | Dialog stays open and shows "Name cannot be blank." | match |
| 4 | Duplicate name shows "Name <name> already exists." | With "QA-Wallet" already created, the dialog stays open and shows "Name QA-Wallet already exists." | match |
| 5 | Non-numeric balance shows "Balance must be a valid amount." | Balance "abc" keeps the dialog open and shows "Balance must be a number" (different wording, no full stop). | mismatch |
| 6 | Help text says off budget can be changed later from the account menu | Help text: "Off-budget accounts (like investments, loans, or your house) are tracked but not part of your spending budget. This cannot be changed later. See Accounts Overview for more information." | mismatch |
| 7 | After Create: register opens, account in the right sidebar group, "Starting Balance" transaction dated today with category "Starting Balances" / "Off budget" | QA-Wallet (250.00, on budget): app went to /accounts/<id>, sidebar lists "QA-Wallet 250.00" under On budget, register row 12/02/2026, payee "Starting Balance", category "Starting Balances", 250.00. QA-Brokerage (1000, off budget): listed under Off budget, row payee "Starting Balance", category "Off budget", 1,000.00. | match |
| 8 | Balance 0 still creates a 0.00 "Starting Balance" transaction | QA-Loan created with balance 0: register shows "No transactions"; no starting balance row is added. | mismatch |
