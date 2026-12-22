<!-- file: cases.md -->
# Test cases: Rules list and default branch (gitea-branch-protection-followup-3)

App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`.
Open question from follow-up 1 is settled in `answers.md`: patterns are case-sensitive. `main` and `Main` are separate rules with their own settings. A rule only protects branches whose names match with the same capitalisation.

Setup: branches `main` (default), `dev-two`, `dev-extra`, `hotfix/a`. Rules created: `main`, `dev-*`, `Hotfix/**`.

Checks were run as the logged-in `labadmin` user. Requests were sent from the browser session, not by clicking through the UI. They were the same form posts the UI sends.

| # | AC | Steps | Expected | Result |
|---|----|-------|----------|--------|
| 1 | 1 | Settings → Branches with rules `main`, `dev-*`, `Hotfix/**` | Each rule is listed by pattern with "Edit" and "Delete Rule" | PASS |
| 2 | 2 | Open Edit for `main` | Heading "Branch Protection Rules for Branch 'main'" | PASS |
| 3 | 3 | Save the existing rule `dev-*` through Edit | Message `Branch protection for rule "dev-*" has been updated.`; the list still has one `dev-*` entry | PASS |
| 4 | 4 | Delete Rule on `main` | Message `Branch protection for rule "main" has been removed.`; the rule is gone from the list | PASS. Only `main` was deleted, not `dev-*`. The message format matched. |
| 5a | 5 | Save a new rule `Main` while `main` exists | Two separate entries `main` and `Main` | PASS |
| 5b | 5 | Set push to "all" on `Main`, then set `main` to "none" | Each rule keeps its own settings | PASS. `main` stayed "none" and `Main` stayed "all". |
| 5c | 5 | Delete rule `main`, keeping only `Main`; view the `main` branch on the Branches page | `main` gets no shield, because `Main` does not match `main` | **FAIL**. See M1. |
| 6 | 6 | Branch `hotfix/a` with rule `Hotfix/**` | No shield on `hotfix/a` | PASS |
| 7 | 7 | Branches page, protected branches | Shield icon with tooltip "Branch Protection" | PASS |
| 8 | 8 | Rule `dev-*` | `dev-two` (and `dev-extra`) show the shield | PASS |
| 9 | 9 | Default Branch: pick `dev-extra`, press "Update Default Branch" | "The repository settings have been updated." | PASS. The default branch changed to `dev-extra`, and I set it back to `main`. |

## Mismatches

**M1 (AC 5, decided in follow-up 1): rule matching ignores letter case for plain names.**
- Setup: rules `Main`, `dev-*` and `Hotfix/**` only (the `main` rule deleted).
- The `main` branch still shows the "Branch Protection" shield on the Branches page. Expected: no shield, because `Main` is not the same pattern as `main`.
- After deleting the `Main` rule too, the `main` shield disappeared. So `Main` was what protected `main`.
- The rule list treats `Main` and `main` as different rules, but protection matching treats them as the same.
- Wildcard patterns do respect case: `Hotfix/**` does not protect `hotfix/a` (AC 6 passes).

## Not covered / notes
- I did not click through the UI controls. I used the same endpoints the forms use.
- The removal message was confirmed with `main`, not `dev-*`. The wording follows the same template.
- The ticket doesn't say whether the shield should also show for `main` when no rule exists. It doesn't, which seems right.
- Test data left in the repo: rules `dev-*` and `Hotfix/**`; branches `dev-two`, `dev-extra`, `hotfix/a`. The default branch is back to `main`.
