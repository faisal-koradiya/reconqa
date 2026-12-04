# Actual Budget: Create a transaction rule

**User story**
As a budget owner, I want to create rules that change matching transactions automatically so that I don't have to set the same category or notes by hand every time.

## Acceptance criteria

1. **Settings > Rules** shows the text "Rules are always run in the order that you see them.", a "Filter rules..." search box, a list with **Stage** and **Rule** columns, and a **Create new rule** button.
2. **Create new rule** opens a dialog titled "Rule" with "Stage of rule:" and three choices, **Pre**, **Default** and **Post**. **Default** is selected for a new rule.
3. The conditions section reads "If all of these conditions match:". Clicking "all" offers "all" and "any".
4. A new rule starts with one condition set to "payee" "is" and one action set to "set" "category", each with Delete entry and Add entry buttons.
5. The action type menu (the "set" button) offers "set", "prepend to notes", "append to notes", "delete transaction" and "link schedule".
6. Clicking **Save** while a condition has no value keeps the dialog open and shows "Please enter a value for each condition."
7. Below the actions, "This rule applies to these transactions:" shows a table with Date, Payee, Category and Amount columns that updates as the conditions change (for example, "payee is Movies" lists the Movies transactions).
8. After **Save** the dialog closes and the new rule appears in the list. A rule saved with stage Pre shows "Pre" in the Stage column and is listed above the Default-stage rules, and typing part of its condition in "Filter rules..." narrows the list to that rule. **Cancel** closes the dialog without adding a rule.
