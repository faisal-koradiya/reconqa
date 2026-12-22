<!-- file: cases.md -->
# Test cases: Options inside a protection rule
Ticket: tickets/gitea-branch-protection-followup-2.md
App: http://127.0.0.1:3001 (repo `labadmin/api-lab`, signed in as labadmin, branch `main`)
Page: Settings → Branches → Add New Rule (`/labadmin/api-lab/settings/branches/edit`)

## Results summary

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Push has 3 choices | PASS |
| 2 | Force Push has 4 choices | **FAIL** |
| 3 | Status check on + empty patterns errors | PASS |
| 4 | Two-line patterns persist | PASS |
| 5 | Protected files label | **FAIL** |
| 6 | Required approvals 2 persists | PASS |
| 7 | Merge checkbox labels | **FAIL** (one label) |
| 8 | Edit File follows push setting | PASS |

## Test cases

### TC1: Push choices
Steps: open Add New Rule; read the Push radio group.
Expected: "Disable Push", "Enable Push", "Allowlist Restricted Push".
Actual: exactly those three (Disable Push is the default). **PASS**

### TC2: Force Push choices
Steps: open Add New Rule; read the Force Push radio group.
Expected: "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push", "Require Review Force Push".
Actual: only three: Disable Force Push, Enable Force Push, Allowlist Restricted Force Push. **FAIL** ("Require Review Force Push" is missing.)

### TC3: Status check enabled with empty patterns
Steps: rule name `main`, tick Enable Status Check, leave patterns empty, save.
Expected: an error, and the rule is not saved.
Actual: flash error "No valid status check patterns."; the rule was not created. **PASS**

### TC4: Multi-line status check patterns persist
Steps: rule `main`, Enable Status Check, patterns `ci/build` newline `ci/test`, save, reopen the rule.
Expected: both patterns on two lines.
Actual: textarea value is `ci/build\nci/test`, and the checkbox is still ticked. **PASS**

### TC5: Protected file patterns label
Steps: open Add New Rule; read the protected files label.
Expected: "Protected file patterns (separated using comma ',')".
Actual: "Protected file patterns (separated using semicolon ';'):". **FAIL** (The unprotected file patterns label also uses a semicolon.)

### TC6: Required approvals persists
Steps: set Required approvals to 2, save, reload the rule.
Expected: 2.
Actual: 2. **PASS**

### TC7: Merge section checkbox labels
Steps: open Add New Rule; read the merge checkboxes.
Expected: "Block merge on rejected review" and "Block merge if pull request is outdated".
Actual: "Block merge on rejected reviews" (plural) and "Block merge if pull request is outdated". **FAIL** for the first label; the second matches.

### TC8: Edit File follows the push setting
Steps: (a) with the rule on `main` set to Disable Push, open `/labadmin/api-lab/_edit/main/README.md`. (b) Change the rule to Enable Push and reopen the same page.
Expected: (a) new branch is preselected and the button reads "Propose file change". (b) direct commit and the button reads "Commit Changes".
Actual: (a) `commit-to-new-branch` preselected with branch name `labadmin-patch-1`, button "Propose file change". (b) `direct` preselected, button "Commit Changes". **PASS** (In (a) the "direct" option is still shown, but it isn't the default. This is probably because the user is an admin, and I didn't verify that.)

## Mismatches

1. **Force Push options (AC2):** "Require Review Force Push" is missing, so there are three options instead of four.
2. **Protected file patterns label (AC5):** the label says "separated using semicolon ';'" where the ticket says "comma ','". Check whether the separator is actually a semicolon or a comma. I didn't test saving with either.
3. **Merge checkbox label (AC7):** "Block merge on rejected reviews" where the ticket says "Block merge on rejected review".

## Notes
- The rule I created on `main` (status checks `ci/build` and `ci/test`, approvals 2, Enable Push) is still in place. Remove it if you don't want it.
- I didn't commit any file changes.
