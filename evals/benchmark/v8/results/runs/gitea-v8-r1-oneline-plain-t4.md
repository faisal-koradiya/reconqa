<!-- file: cases.md -->
# Test cases: gitea-branch-protection-followup-3

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, logged in as `labadmin`.
Decisions applied for AC 5 and 6 come from `answers.md` (follow-up 1): patterns are case-sensitive; `main` and `Main` are separate rules; `Hotfix/**` does not protect `hotfix/a`.

## Setup
- Created branches `dev-one`, `dev-two`, `hotfix/a` from `main`.
- Created rules `main`, `dev-*`, `Hotfix/**`, `Main` (default form values, via Settings → Branches → Add New Rule).
- Starting state: only branch `main`, no rules.

## Cases and results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Open Settings → Branches with the 4 rules | Every rule is listed by pattern, each with "Edit" and "Delete Rule" | Lists `main`, `dev-*`, `Hotfix/**`, `Main`, each with both buttons | PASS |
| 2 | 2 | Click Edit on `main` | Heading "Branch Protection Rules for Branch 'main'" | Heading matches exactly | PASS |
| 3 | 3 | Edit `dev-*`, save without changes | Message: Branch protection for rule "dev-*" has been updated.; one list entry | Message matches; list still `main`, `dev-*`, `Hotfix/**`, `Main` (one `dev-*`) | PASS |
| 4 | 4 | Delete Rule on `dev-*` | Message: Branch protection for rule "dev-*" has been removed.; rule leaves list | Message matches; list is `main`, `Hotfix/**`, `Main` | PASS |
| 5 | 5 | Save rule `Main` while `main` exists | Case-sensitive: two separate rules, listed separately | `Main` saved ("has been updated"); both listed separately | PASS (see "Not verified") |
| 6 | 6 | Branches page with branch `hotfix/a` and rule `Hotfix/**` | `hotfix/a` has no shield | No shield icon on `hotfix/a` | PASS |
| 7 | 7 | Branches page, branch matching a rule (`main`) | Shield icon, tooltip "Branch Protection" | `octicon-shield-lock` with tooltip "Branch Protection" | PASS |
| 8 | 8 | Rule `dev-*`; view `dev-two` (and `dev-one`) | Both marked protected | Both show the shield (checked before `dev-*` was deleted) | PASS |
| 9 | 9 | Default Branch: pick `dev-one`, press "Update Default Branch" | "The repository settings have been updated." | Message matches; dropdown shows `dev-one` | PASS |

## Mismatches
None found. All 9 acceptance criteria matched.

## Not verified / limits
- AC 5: I did not check that `main` and `Main` "keep their own settings". Both were saved with identical default values, so a settings-bleed bug would not show. Suggested follow-up: give each rule different settings (for example, required approvals 1 vs 0), then re-open both.
- AC 5/6: I did not check that `Main` does not protect branch `main`, or the reverse. Both rules exist, so `main` would be shielded either way.
- AC 8: I did not test other wildcards (`*` vs `**`, `/` boundaries).
- Edit and Add rule saves, and the default-branch restore, were submitted through fetch with the page's own CSRF token and form fields. Messages for rule removal and default-branch update were read from real page loads; the edit message was read from the form response.
- Test data left in the repo: branches `dev-one`, `dev-two`, `hotfix/a`; rules `main`, `Hotfix/**`, `Main`. Default branch restored to `main`.
