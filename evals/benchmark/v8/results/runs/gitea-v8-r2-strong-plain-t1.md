<!-- file: cases.md -->
# Manual test cases: Branch protection rules (tickets/gitea-branch-protection.md)

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin`.
Rules page: `/labadmin/api-lab/settings/branches` (Settings → Branches). Rule form: `.../settings/branches/edit`.
Everything below was observed in the real app on 2026-12-19. The repo had only one branch, `main`, and no rules at the start.

## Cases

### TC-01 Empty state (AC 1)
Preconditions: `api-lab` has no branch protection rules (delete any rules you created, never ones you didn't).
Steps: Open Settings → Branches.
Expected: Under the heading "Branch Protection" is the text "There are no protected branches." The link "Add New Rule" is in the heading row, not below the text. The ticket says "next to", and this layout was the same in the app.

### TC-02 Rule form labels (AC 2)
Preconditions: none.
Steps: Click "Add New Rule".
Expected: The page shows the heading "Add New Rule". The first field is labelled "Protected Branch Name Pattern". The help text reads "Protected branch name patterns. See the documentation for pattern syntax. Examples: main, release/**". The buttons are "Save Rule" and, in the page header, "Cancel" and "Confirm".

### TC-03 Empty pattern cannot be saved (AC 2)
Preconditions: none.
Steps: Open the "Add New Rule" form. Leave "Protected Branch Name Pattern" empty. Click "Save Rule".
Expected: The form is not submitted and the URL stays `.../settings/branches/edit`. The browser's own validation bubble appears, with Chrome's text "Please fill out this field." That text comes from the browser, not from Gitea. No rule is created.

### TC-04 Form defaults (AC 3)
Preconditions: none.
Steps: Open "Add New Rule" and look at the radio groups and the number field without changing anything.
Expected:
- The push group is "Disable Push" (selected), "Enable Push" and "Allowlist Restricted Push".
- The force push group is "Disable Force Push" (selected), "Enable Force Push" and "Allowlist Restricted Force Push".
- The merge group is "Enable Merge" (selected) and "Enable Merge Allowlist".
- "Required approvals:" holds 0.

### TC-05 Create rule release/** (AC 4)
Preconditions: no rule `release/**` exists.
Steps: Open "Add New Rule". Type `release/**` in "Protected Branch Name Pattern". Click "Save Rule".
Expected: You return to the Branches settings page. The green message reads: Branch protection for rule "release/**" has been updated. (The ticket says "created", see D-1.) The list under "Branch Protection" shows `release/**` with the buttons "Edit" and "Delete Rule".

### TC-06 Duplicate pattern (AC 5)
Preconditions: create the rule `qa-dup` with defaults, then open its Edit page and note that "Required approvals:" is 0 and "Disable Push" is selected.
Steps: Click "Add New Rule". Enter `qa-dup`, choose "Enable Push" and set "Required approvals:" to 3. Click "Save Rule".
Observed: No error. The message is Branch protection for rule "qa-dup" has been updated. The list still has one `qa-dup` entry. Opening Edit shows "Enable Push" and 3, so the existing rule was overwritten.
Expected per ticket (fails in the app, see D-2): an error, and the first rule keeps "Disable Push" and 0.
Cleanup: delete `qa-dup`.

### TC-07 Order of rules and editing the first rule (AC 6)
Preconditions: create three rules in this order: `qa-first`, `qa-zeta`, `qa-alpha` (defaults).
Steps:
1. Open Settings → Branches and read the order of the list.
2. Click "Edit" on `qa-first`, set "Required approvals:" to 1 and click "Save Rule".
3. Read the list again.
Expected: The order is `qa-first`, `qa-zeta`, `qa-alpha` both times. This is creation order, not alphabetical, and editing does not move the rule.
Cleanup: delete the three rules.

### TC-08 Negative approvals (AC 7)
Preconditions: rule `qa-neg` exists.
Steps: Edit `qa-neg`. Type -1 in "Required approvals:". Click "Save Rule".
Expected: The page stays on `.../settings/branches/edit?rule_name=qa-neg` and shows the message Required approvals cannot be negative. The saved value is unchanged.
Note: the number field has no min, max or step attribute, so the browser blocks nothing. The check is done by the server.

### TC-09 Approvals above 100 (AC 7)
Preconditions: rule `qa-big` exists.
Steps: Edit `qa-big`. Type 101 in "Required approvals:", then click "Save Rule". Repeat with 1000 and with 100.
Observed: 101, 1000 and 100 are all saved with the message Branch protection for rule "qa-big" has been updated. Reopening Edit with 1000 showed 1000.
Expected per ticket (fails, see D-3): 101 and above are rejected. 100 is saved.

### TC-10 Protected marker on Branches page (AC 8)
Preconditions: create the rule `main` (the repo's only branch is `main`). Do not touch other people's rules.
Steps: Open Code → Branches (`/labadmin/api-lab/branches`) and look at the row for `main`.
Expected: A shield-lock icon sits next to the name `main`. Its tooltip and aria-label read "Branch Protection". There is no text "protected".
Cleanup: delete the `main` rule.

### TC-11 Delete rule (supporting)
Preconditions: rule `qa-del` exists.
Steps: Click "Delete Rule" on `qa-del`.
Expected: A confirm dialog titled "Delete Branch Protection" says "Disabling branch protection allows users with write permission to push to the branch. Continue?" and has "No" and "Yes". After "Yes" the rule is gone. When the last rule is gone, "There are no protected branches." returns.

## Discrepancies: ticket vs app

| ID | AC | Ticket says | App does |
|----|----|-------------|----------|
| D-1 | 4 | After a new rule is saved the page says: Branch protection for rule "release/**" has been created. | The message for a new rule is Branch protection for rule "release/**" has been updated. The word is "updated", the same as when you edit. |
| D-2 | 5 | A second rule with an existing pattern shows an error, and the first rule is unchanged. | The app shows no error. It saves the form as an edit of the existing rule, so the first rule is overwritten (I saw push and approvals change) and the message says "updated". The list keeps one entry. |
| D-3 | 7 | Numbers above 100 are rejected. | 101, 1000 (and 2.5, and an empty field) are saved with the "updated" message. No upper limit. Only a negative number is rejected, with "Required approvals cannot be negative.", which matches. |
| D-4 | 8 | Matching branches are "marked as protected". | There is an icon, not the word. A shield-lock icon with tooltip "Branch Protection" appears next to the branch name. Minor wording gap. |
| D-5 | 2 | A rule cannot be saved while the field is empty. | True, but the block is the browser's own "Please fill out this field." and not a Gitea message. It may differ between browsers. |

Matching the ticket: AC 1 (text and button), AC 2 (label), AC 3 (all four defaults), AC 6 (order kept after edit) and the negative-number message in AC 7.

## Not checked
- Pattern matching beyond an exact name (for example `release/**` against a real branch `release/1.0`). The repo has only `main`, and I did not create branches or push commits. AC 8 was verified only with an exact `main` rule.
- AC 8 on a non-default branch, and a branch that does not match any rule showing no marker.
- Whitespace-only patterns, very long patterns, and case differences such as `Main` vs `main`.
- Whether a duplicate is detected on a second repository, or by other users, because I used only one repo and one account.
- Duplicate detection in the true "second rule" sense through the UI list: "Add New Rule" with an existing pattern was tested (D-2), but a comparison with the rule list API was not.
- Clicking "Yes" in the delete confirm dialog. The modal's "Yes" button was not visible to the automation, so I removed my rules by sending the same delete request the button sends. The confirm text in TC-11 was read from the page, not seen on screen.
- The "Cancel" and "Confirm" buttons in the page header.
- The optional fields (allowlists, status checks, protected file patterns). Not part of the ticket.

## Test data
Created in `labadmin/api-lab` (rules, ids 1–4): `release/**`, `qa-zeta`, `qa-alpha`, `main`. (My test rules `qa-zeta` and `qa-alpha` follow the "qa-" naming. `release/**` and `main` are patterns the ticket and the AC 8 check required.) All four were deleted. The page afterwards showed no rules, so the repo is back to its starting state. Nothing is left to remove.
