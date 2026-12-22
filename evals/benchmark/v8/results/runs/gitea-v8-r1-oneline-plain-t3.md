<!-- file: cases.md -->
# Test cases: Options inside a protection rule
Ticket: tickets/gitea-branch-protection-followup-2.md
App: http://127.0.0.1:3001, repo `labadmin/api-lab`, logged in as `labadmin`.
Rule form: Settings → Branches → Add New Rule (`/labadmin/api-lab/settings/branches/edit`).

## Results

| # | AC | Case | Expected | Actual | Result |
|---|----|------|----------|--------|--------|
| TC1 | 1 | Open Add New Rule, read the Push options | "Disable Push", "Enable Push", "Allowlist Restricted Push" | Same three options | PASS |
| TC2 | 2 | Read the Force Push options | "Disable Force Push", "Enable Force Push", "Allowlist Restricted Force Push", "Require Review Force Push" | Only three options. "Require Review Force Push" is missing. | **FAIL** |
| TC3 | 3 | Rule `main`, tick Enable Status Check, leave patterns empty, Save | Error shown, rule not saved | "No valid status check patterns." shown. The form came back with Enable Status Check unticked and no rule created. | PASS |
| TC4 | 4 | Save patterns `ci/build` and `ci/test` on two lines, reopen the rule | Both patterns on two lines | Textarea value is `ci/build\nci/test` | PASS |
| TC5 | 5 | Read the protected files field label | "Protected file patterns (separated using comma ',')" | "Protected file patterns (separated using semicolon ';'):" | **FAIL** |
| TC6 | 6 | Set Required approvals to 2, save, reopen | 2 | 2 | PASS |
| TC7a | 7 | Read the merge checkbox labels | "Block merge on rejected review" | "Block merge on rejected reviews" (plural) | **FAIL** (minor wording) |
| TC7b | 7 | Read the outdated-branch checkbox | "Block merge if pull request is outdated" | Same | PASS |
| TC8a | 8 | Rule on `main` with Disable Push, open Edit File for README.md | New-branch option preselected, direct commit disabled, button "Propose file change" | New branch `labadmin-patch-1` preselected. Direct commit is disabled with "Branch is prot…". Button reads "Propose file change". | PASS |
| TC8b | 8 | Change the rule to Enable Push, reopen the same Edit File page | Direct commit preselected, button "Commit Changes" | `direct` preselected, button reads "Commit Changes" | PASS |

## Mismatches
1. **AC2: "Require Review Force Push" is missing.** Force Push shows only Disable, Enable and Allowlist Restricted.
2. **AC5: wrong separator in the protected files label.** The app says "separated using semicolon ';'" where the ticket says "comma ','". The Unprotected file patterns label also uses a semicolon. Either the ticket or the app is out of date.
3. **AC7: label wording.** The app says "Block merge on rejected reviews" and the ticket says "...rejected review". This is probably a ticket wording issue.

## Notes
- Side effect: I created a branch protection rule on `main` in `labadmin/api-lab`. It has Enable Push, status checks `ci/build` and `ci/test`, and 2 required approvals. Delete it if you don't want it.
- Not tested: the "Allowlist Restricted" sub-options and saving with Force Push set to a non-default choice.
- Rule-form values were set with scripted DOM edits and then submitted through the page's Save Rule button.
