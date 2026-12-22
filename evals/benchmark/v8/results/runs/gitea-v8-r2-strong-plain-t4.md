<!-- file: cases.md -->
# Manual test cases: Rules list and default branch
Ticket: tickets/gitea-branch-protection-followup-3.md. App: http://127.0.0.1:3001 (Gitea 28.4.0), logged in as `labadmin`.
Decision for AC5/AC6 is taken from `answers.md` (the ticket points to "follow-up 1", which is not in the folder).

Conventions: repo = `labadmin/qa-repo`, a repo the tester creates. Settings URL = `/labadmin/qa-repo/settings/branches`.
To create a branch: Code → Branches, or the branch dropdown on the Code tab (type a name, "Create branch"). Rules are made with "Add New Rule".
Texts below are copied from the screen. Where the ticket uses names such as `main`, `dev-*`, `hotfix/a`, I used `qa-` names (rule 4) and say so.

## TC-01 Rules listed by pattern with Edit and Delete Rule (AC1)
Preconditions: new repo `labadmin/qa-repo` (initialised with a README, default branch `main`). Rules `qa-dev-*` and `qa-main` created via "Add New Rule" (default settings, push: "Enable Push" option as default).
Steps: 1. Open the Settings URL. 2. Look at the "Branch Protection" section.
Expected: Each rule is listed by its pattern (`qa-dev-*`, `qa-main`). Each row has a button "Edit" and a button "Delete Rule". With no rules the section shows "There are no protected branches."

## TC-02 Edit page heading (AC2)
Preconditions: as TC-01, plus a rule named `main` (rule `main` was checked in api-lab, then removed) and rule `qa-main`.
Steps: 1. Settings URL → "Edit" on rule `main`. 2. Repeat for `qa-main`.
Expected: Heading is "Branch Protection Rules for Branch 'main'" (and "Branch Protection Rules for Branch 'qa-main'"). The rule-name field is editable and shows the pattern; buttons "Cancel" is not a page-level button; "Save Rule" is present.

## TC-03 Save an existing rule through Edit (AC3)
Preconditions: repo with rule `qa-dev-*` only.
Steps: 1. "Edit" on `qa-dev-*`. 2. Press "Save Rule" without changes (also test changing one option).
Expected: Redirect to the Settings URL, message: Branch protection for rule "qa-dev-*" has been updated. The list shows one entry `qa-dev-*`.
Note: creating a NEW rule via "Add New Rule" shows the same "has been updated." wording (not covered by the ticket).

## TC-04 Delete a rule (AC4)
Preconditions: repo with rules `qa-dev-*` and `qa-main`.
Steps: 1. Click "Delete Rule" on `qa-main`. 2. A dialog "Delete Branch Protection" appears: "Disabling branch protection allows users with write permission to push to the branch. Continue?" with buttons "No" and "Yes". 3. Press "No" (rule stays), then repeat and press "Yes".
Expected: After "Yes": Branch protection for rule "qa-main" has been removed. `qa-main` is gone from the list; `qa-dev-*` remains.

## TC-05 Rules differing only by case are separate (AC5)
Preconditions: repo with rule `qa-main`.
Steps: 1. "Add New Rule", name `Qa-Main`, press "Save Rule".
Expected: Message: Branch protection for rule "Qa-Main" has been updated. The list shows two entries, `qa-main` and `Qa-Main`, each with its own Edit / Delete Rule. (Matches answers.md: case-sensitive, listed separately.)

## TC-06 Case-different rule does not protect the branch (AC6)
Preconditions: repo; branch `qa-hotfix/a` created from `main`; rule `Qa-Hotfix/**`.
Steps: Code → Branches.
Expected: Row `qa-hotfix/a` has no shield icon (no "Branch Protection" tooltip). Matches answers.md.

## TC-07 Shield icon and tooltip (AC7)
Preconditions: repo; branch `qa-dev-one`; branch `qa-other`; rule `qa-dev-*`.
Steps: Code → Branches; hover the shield on `qa-dev-one`.
Expected: `qa-dev-one` shows a shield (lock) icon with the tooltip "Branch Protection". `qa-other` and `main` show none.

## TC-08 Wildcard rule protects matching branches (AC8)
Preconditions: repo; branches `qa-dev-one`, `qa-dev-two`, `qa-other`; rule `qa-dev-*`.
Steps: Code → Branches.
Expected: `qa-dev-one` and `qa-dev-two` both have the shield "Branch Protection"; `qa-other` does not.

## TC-09 Update default branch (AC9)
Preconditions: repo with extra branch `qa-second`.
Steps: 1. Settings URL, "Default Branch" section. 2. Open the dropdown (shows `main`), choose `qa-second`. 3. Press "Update Default Branch".
Expected: Message: The repository settings have been updated. Dropdown now shows `qa-second`.

## Not checked
- AC5/AC6 "as agreed in follow-up 1": follow-up 1 is not available; I compared only with `answers.md`.
- Literal names from the ticket `dev-*`, `dev-two`, `Main`, `Hotfix/**`, `hotfix/a`: I used `qa-` equivalents because test data must start with `qa-`. Only `main` was used literally (rule created in `labadmin/api-lab` for AC2, then deleted).
- Drag-reorder of rules, rules with an empty name, very long patterns, and non-owner access were not tried (outside the criteria).
- Shield tooltip was read from the page markup, not seen as a hover popup.

## Ticket vs app
No disagreement found with AC1–AC9; every checked text and behaviour matched. Only extra observation (not an AC): AC3's message "has been updated." also appears when a rule is first created (e.g. Branch protection for rule "qa-dev-*" has been updated.).

## Test data and cleanup
Created and removed: repo `labadmin/qa-repo` (deleted); in `labadmin/api-lab`: rules `qa-dev-*`, `qa-main`, `Qa-Main`, `Qa-Hotfix/**`, `main` (all deleted), branches `qa-dev-one`, `qa-dev-two`, `qa-hotfix/a`, `qa-other` (deleted).
Could not remove: `api-lab`'s Code → Branches page still lists those branches, plus `hotfix/a`, as "Deleted by labadmin" with "Restore Branch". Gitea keeps these soft-delete records. `hotfix/a` was created by mistake (no `qa-` prefix) and deleted at once. Rule ids 1–5 in api-lab were used up. `api-lab` default branch is unchanged (`main`).
