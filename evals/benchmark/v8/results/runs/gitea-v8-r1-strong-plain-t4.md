<!-- file: cases.md -->
# Manual test cases: Rules list and default branch (gitea-branch-protection-followup-3)

App: http://127.0.0.1:3001 (Gitea 28.4.0). Repo used: `labadmin/api-lab` (owned by the logged-in user `labadmin`). Initial state: one branch `main`, no branch protection rules ("There are no protected branches.").
Settings page: `/labadmin/api-lab/settings/branches`. Branches page (Code → Branches): `/labadmin/api-lab/branches`.

Common setup notes
- Create a branch: Code → Branches → "Create new branch from "main"" icon on the `main` row, or via the branch dropdown on the Code page.
- Create a rule: Settings → Branches → "Add New Rule", fill "Protected Branch Name Pattern", click "Save Rule".
- Test data names start with `qa-`. (Rule patterns use the `qa-` prefix too, so they never touch real rules.)

## TC-01 Rules list shows pattern, "Edit" and "Delete Rule" (AC1)
Preconditions: rules `qa-dev-*` and `qa-case` exist (create both via "Add New Rule").
Steps: open Settings → Branches, look at the Branch Protection section.
Expected: each rule is listed by its pattern (`qa-dev-*`, `qa-case`), and each row has an "Edit" link and a "Delete Rule" button. With no rules the section shows "There are no protected branches."

## TC-02 Edit page heading (AC2)
Preconditions: rule `qa-dev-*` exists.
Steps: click "Edit" on `qa-dev-*`.
Expected: heading is "Branch Protection Rules for Branch 'qa-dev-*'" (browser title "Branch Protection - qa-dev-* - api-lab - Gitea lab"); the pattern field holds `qa-dev-*`.
Note: the literal rule `main` was not tested, see "Not checked".

## TC-03 Save an existing rule via Edit (AC3)
Preconditions: rule `qa-dev-*` exists.
Steps: Edit `qa-dev-*` → change nothing → "Save Rule".
Expected: back on the Branches settings page with the message: Branch protection for rule "qa-dev-*" has been updated. The list still has exactly one `qa-dev-*` entry.

## TC-04 Create a new rule (observed behaviour, related to AC3)
Preconditions: no rule `qa-dev-*`.
Steps: "Add New Rule" → pattern `qa-dev-*` → "Save Rule".
Expected: the message is Branch protection for rule "qa-dev-*" has been updated. (same wording as an edit, there is no separate "created" message). The rule appears in the list.

## TC-05 Delete a rule (AC4)
Preconditions: rules `qa-case` and `qa-dev-*` exist.
Steps: click "Delete Rule" on `qa-case`. A dialog "Delete Branch Protection" appears: "Disabling branch protection allows users with write permission to push to the branch. Continue?" with buttons "No" / "Yes". Click "No", then repeat and click "Yes".
Expected: "No" keeps the rule. "Yes" shows Branch protection for rule "qa-case" has been removed. and `qa-case` disappears from the list; `qa-dev-*` remains.

## TC-06 Wildcard rule marks matching branch (AC7, AC8)
Preconditions: branches `qa-dev-one`, `qa-dev-two` (from `main`) and rule `qa-dev-*`.
Steps: open Code → Branches. Hover the shield icon next to `qa-dev-two`.
Expected: `qa-dev-one` and `qa-dev-two` each show a shield (lock) icon with tooltip "Branch Protection"; `main` shows no shield. Protected branch rows have no "Delete Branch" (trash) button.

## TC-07 Non-matching branch has no shield (AC7)
Preconditions: branch `qa-hotfix/a`, rule `qa-dev-*` only.
Expected: `qa-hotfix/a` has no shield icon (and does show a "Delete Branch "qa-hotfix/a"" button).

## TC-08 Rules differing only in case (AC5 – observed behaviour only)
Preconditions: rule `qa-case` exists.
Steps: Add New Rule → `qa-Case` → "Save Rule".
Expected (observed): message Branch protection for rule "qa-Case" has been updated. No error/warning; the list now has both `qa-case` and `qa-Case` as separate rules. What is *agreed* for this case is not stated in the ticket (see discrepancies).

## TC-09 Branch vs rule differing in case (AC6 – observed behaviour only)
Preconditions: branch `qa-hotfix/a`, rule `qa-Hotfix/**`.
Steps: open Code → Branches.
Expected (observed): `qa-hotfix/a` has NO shield icon: the rule match is case-sensitive.

## TC-10 Default Branch section (AC9, partly checked)
Preconditions: branch `qa-dev-one` exists.
Steps: Settings → Branches, Default Branch section.
Expected (observed): text "Select a default branch for code commits.", a dropdown (current value `main`, options `main`, `qa-dev-one`, …), button "Update Default Branch", and the note "Pull requests can use different default target branch if it is set in the Pull Requests section of Repository Advance Settings." The save message was NOT checked (see below).

## Not checked
- AC2 with the literal rule `main`: creating/editing a rule named `main` would not be a `qa-` record, and the repo had no `main` rule. Only the heading format was checked with `qa-dev-*`.
- AC9 message "The repository settings have been updated.": submitting would change the default branch of an existing repo (not created by me). I did not press "Update Default Branch". Only the section's static text and dropdown options were observed.
- AC5 and AC6 "as agreed in follow-up 1": follow-up 1 is not available to me, so the expected outcome cannot be judged. Only actual behaviour was recorded (TC-08, TC-09).
- Tooltip was read from the element's tooltip attribute ("Branch Protection"), not by visual hover.

## Discrepancies between ticket and app
- AC5: ticket references an agreement from follow-up 1 that I could not see. The app allows `qa-Case` next to `qa-case` with no warning (two separate rules).
- AC6: ticket defers to follow-up 1. The app does not treat `qa-hotfix/a` as protected by `qa-Hotfix/**` (case-sensitive match, no shield).
- AC3: the "has been updated" text matches, but the app uses the identical message when a rule is newly created (TC-04), so the message cannot distinguish create from edit.
- AC2, AC9: not verified (see above); no disagreement seen so far.
- AC1, AC4, AC7, AC8: match the app. (Extra detail not in the ticket: deleting asks for confirmation "Delete Branch Protection" first.)

## Cleanup
- Deleted: rules `qa-dev-*`, `qa-Hotfix/**`, `qa-case`, `qa-Case`; settings page again shows "There are no protected branches."
- Could NOT fully remove: branches `qa-dev-one`, `qa-dev-two`, `qa-hotfix/a`. I deleted them, but the Branches page still lists them as "Deleted by labadmin" (Gitea keeps deleted-branch records and offers restore). They no longer exist as real branches; the records cannot be purged from the UI.
