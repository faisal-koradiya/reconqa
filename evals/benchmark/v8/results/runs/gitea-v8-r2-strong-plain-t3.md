<!-- file: cases.md -->
# Manual test cases: Options inside a protection rule

Ticket: tickets/gitea-branch-protection-followup-2.md
App: http://127.0.0.1:3001 (Gitea 28.4.0), repository `labadmin/api-lab` (owned by the logged-in user `labadmin`).
All expected results below are the texts seen on screen in the real app, not the ticket wording.

Common start: Settings → Branches → "Add New Rule" (`/labadmin/api-lab/settings/branches/edit`).
Test data prefix: `qa-`.

## Ticket vs app disagreements

| AC | Ticket says | App does |
|----|-------------|----------|
| 2 | Force Push offers four choices, including "Require Review Force Push" | Only three choices: "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push". No "Require Review Force Push" anywhere on the form. |
| 5 | Label "Protected file patterns (separated using comma ',')" | Label is "Protected file patterns (separated using semicolon ';'):". The help text also says "Multiple patterns can be separated using semicolon (';')". |
| 7 | Checkbox "Block merge on rejected review" | Label is "Block merge on rejected reviews" (plural). "Block merge if pull request is outdated" matches. |

Criteria 1, 3, 4, 6 and 8 agree with the app (see cases TC-01, TC-03, TC-04, TC-06, TC-08).

## Cases

### TC-01 Push choices (AC 1)
Preconditions: none (no data needed).
Steps: open "Add New Rule".
Expected: Push radio group has exactly three choices, in order:
- "Disable Push" (selected by default), help: "No pushing will be allowed to this branch."
- "Enable Push", help: "Anyone with write access will be allowed to push to this branch (but not force push)."
- "Allowlist Restricted Push", help: "Only allowlisted users or teams will be allowed to push to this branch (but not force push)."
Selecting "Allowlist Restricted Push" relates to the field "Allowlisted users for pushing:" and the checkbox "Allowlist deploy keys with write access to push."
Result seen: matches the ticket.

### TC-02 Force Push choices (AC 2) – DISAGREES
Preconditions: none.
Steps: open "Add New Rule" and look at the force push group.
Expected (as seen): three choices:
- "Disable Force Push" (selected by default), help: "No force pushing will be allowed to this branch."
- "Enable Force Push", help: "Anyone with push access will be allowed to force push to this branch."
- "Allowlist Restricted Force Push", help: "Only allowlisted users or teams with push access will be allowed to force push to this branch."
There is no "Require Review Force Push" choice. Raise as a defect or ticket error.

### TC-03 Status check on with empty patterns (AC 3)
Preconditions: no rule named `qa-protected` exists.
Steps:
1. Open "Add New Rule".
2. Fill "Protected Branch Name Pattern" with `qa-protected`.
3. Tick "Enable Status Check". Leave "Status check patterns:" empty.
4. Click "Save Rule".
Expected: the form is shown again with the message "No valid status check patterns." The Branches page then shows "There are no protected branches." (rule not saved).
Variant: the patterns box containing only spaces and blank lines gives the same message.
Variant: empty "Protected Branch Name Pattern" with Save Rule gives "Required rule name".
Note: the pattern box help reads "Each line specifies a pattern. Patterns cannot be empty." A blank line between two valid patterns (`ci/build`, empty line, `ci/test`) was accepted ("Branch protection for rule "qa-protected" has been updated.") (checked by direct form POST, not by typing in the browser).

### TC-04 Two-line status check patterns are remembered (AC 4)
Preconditions: none; the case creates rule `qa-protected` and deletes it at the end.
Steps:
1. "Add New Rule", name `qa-protected`.
2. Tick "Enable Status Check". In "Status check patterns:" enter `ci/build`, new line, `ci/test`.
3. Click "Save Rule". Message: "Branch protection for rule "qa-protected" has been updated."
4. Click "Edit" on the `qa-protected` rule.
Expected: the page is titled "Branch Protection Rules for Branch 'qa-protected'", "Enable Status Check" is ticked, and the box shows `ci/build` on line 1 and `ci/test` on line 2.
Result seen: matches the ticket.
Cleanup: delete the rule with "Delete Rule".

### TC-05 Protected files field label (AC 5) – DISAGREES
Preconditions: none.
Steps: open "Add New Rule", read the field above "Unprotected file patterns".
Expected (as seen): label "Protected file patterns (separated using semicolon ';'):". Help: "Protected files are not allowed to be changed directly even if user has rights to add, edit, or delete files in this branch. Multiple patterns can be separated using semicolon (';'). See github.com/gobwas/glob documentation for pattern syntax. Examples: .drone.yml, /docs/**/*.txt."
The label does not contain "comma ','".
Not checked: whether a comma-separated value is actually accepted or rejected (see Not checked).

### TC-06 Required approvals value is remembered (AC 6)
Preconditions: none; creates and deletes `qa-protected`.
Steps:
1. "Add New Rule", name `qa-protected`, "Required approvals:" = `2` (default is 0), "Save Rule".
2. Click "Edit" on `qa-protected`.
Expected: "Required approvals:" shows 2.
Result seen: matches the ticket.
Negative: entering `-1` and saving (direct form POST) gives "Required approvals cannot be negative." The input has no min or max attribute.

### TC-07 Merge checkboxes (AC 7) – DISAGREES (wording)
Preconditions: none.
Steps: open "Add New Rule" and look at the merge section.
Expected (as seen): checkboxes
- "Block merge on rejected reviews" – help: "Merging will not be possible when changes are requested by official reviewers, even if there are enough approvals."
- "Block merge if pull request is outdated" – help: "Merging will not be possible when head branch is behind base branch."
The first label is plural ("reviews"), not "review". Also present: "Block merge on official review requests", "Require approval from code owners".
Persistence: with "Block merge on rejected reviews" ticked and saved, the box is still ticked when the rule is reopened.

### TC-08 Edit File follows the Push setting (AC 8)
Preconditions (create first):
1. Branch `qa-protected` created from `main` in `labadmin/api-lab`. Create it BEFORE the rule: once a rule with push disabled matches the name, the branch could not be created (attempt silently produced no branch).
2. Rule with pattern `qa-protected`, "Disable Push" selected, saved.
Steps A:
1. Open `/labadmin/api-lab/_edit/qa-protected/README.md`.
Expected A: radio "Commit directly to the qa-protected branch." with "Not allowed to commit directly to branch because: Branch is protected" shown; radio "Create a new branch for this commit and start a pull request." selected, new branch name field pre-filled `labadmin-patch-1`; submit button "Propose file change".
Steps B:
1. Edit the rule, select "Enable Push", "Save Rule".
2. Open the same Edit File URL again (a browser "leave page" prompt may appear if you navigate away from the edit form; accept it).
Expected B: radio "Commit directly to the qa-protected branch." selected; "Create a new branch for this commit and start a pull request." not selected; button "Commit Changes".
Result seen: matches the ticket.
Cleanup: delete the rule, then the branch.

## Not checked

- Whether the "Protected file patterns" field accepts commas or semicolons as separators in practice (AC 5): saving and testing a protected file edit was not run.
- Clicking the screen controls for allowlists (users/teams, deploy keys): no extra users or teams exist; only the labels were read.
- Required approvals with non-numeric or very large values typed in the browser (AC 6): the number input was only exercised by direct form POST, where `abc` and `1000` were accepted without an error message; the stored value was not examined.
- Actual Force Push behaviour (git push --force) and "Require Review Force Push": no such option exists; no git client push was tested.
- Rule creation/save steps were mostly done through script-assisted form filling and POSTs, not by hand typing; the on-screen messages were read from the app's responses.

## Test data cleanup

Created: branch protection rule `qa-protected` (also briefly renamed `qa-tmp-rule` during setup), branch `qa-protected`. Both deleted; the Branches settings page shows "There are no protected branches." and the repository has only `main`. Nothing left to remove. No existing data was changed. Note: a rule `qa-protected` was saved several times by test requests; no other rules existed.
