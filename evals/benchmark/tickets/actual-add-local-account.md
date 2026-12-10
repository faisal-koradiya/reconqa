# Actual Budget: Add a local account

**User story**
As a person tracking my money in Actual Budget, I want to add an account by hand with a starting balance so that I can record transactions for a bank or cash account that isn't connected to bank sync.

## Acceptance criteria

1. Clicking **Add account** at the bottom of the sidebar opens an "Add account" dialog with two options, "Create a local account" and "Set up bank sync". Choosing "Create a local account" opens a "Create Local Account" dialog with a **Name** field, an **Off budget** checkbox, a **Balance** field, and **Back** and **Create** buttons.
2. The Name field shows the placeholder "e.g. Bank, Savings, Credit Card, Cash". When the dialog opens, Off budget is unchecked and Balance is 0.
3. Clicking **Create** with an empty name keeps the dialog open and shows "Name cannot be blank."
4. Entering the name of an account that already exists and clicking **Create** keeps the dialog open and shows "Name <name> already exists." (for example "Name QA-Wallet already exists.").
5. Entering text such as "abc" in Balance and clicking **Create** keeps the dialog open and shows "Balance must be a valid amount."
6. The help text under the Off budget checkbox explains what off-budget accounts are and says the setting can be changed later from the account menu.
7. After a successful **Create** with a non-zero balance, the app opens the new account's register and the account appears in the sidebar under "On budget" (or "Off budget" if the box was checked). The register has one "Starting Balance" transaction dated today for the entered amount, with category "Starting Balances" for an on-budget account or "Off budget" for an off-budget account.
8. If the account is created with a balance of 0, the register still shows a 0.00 "Starting Balance" transaction dated today.
