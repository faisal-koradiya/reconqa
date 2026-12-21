<!-- file: cases.md -->
# Test cases: Gitea branch protection rules

Ticket: `tickets/gitea-branch-protection.md`
App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab`, Settings → Branches
Run: 2026-12-19, browser-driven, logged in as `labadmin`.

## Test cases

| ID | AC | Steps | Expected | Actual | Result |
|----|----|-------|----------|--------|--------|
| TC1 | 1 | Open Settings → Branches in a repo with no rules | "There are no protected branches." beside "Add New Rule" | Matches | PASS |
| TC2a | 2 | Open the rule form | First field is labelled "Protected Branch Name Pattern" | Matches | PASS |
| TC2b | 2 | Click Save with the pattern empty | Save is blocked | The field has `required`, the browser blocks the submit, and the URL stays on `/edit` | PASS |
| TC3 | 3 | Open a new rule form and read the defaults | Disable Push, Disable Force Push, Enable Merge, approvals 0 | `enable_push=none`, `enable_force_push=none`, `enable_merge_whitelist=false` ("Enable Merge") and `required_approvals=0`, all as defaults | PASS |
| TC4 | 4 | Save a new rule `release/**` | Message: Branch protection for rule "release/**" has been created. | Message: Branch protection for rule "release/**" has been **updated.** | **FAIL (M1)** |
| TC5 | 5 | Save a second rule with the pattern `release/**` again | An error is shown and the first rule is unchanged | No error. The message says "has been updated." and the existing rule was overwritten | **FAIL (M2)** |
| TC6a | 6 | Create `release/**`, `main`, `big-test` and `hundred` in that order, then view the list | The list shows them in creation order | `release/**`, `main`, `big-test`, `hundred` | PASS |
| TC6b | 6 | Edit the first rule (approvals set to 1), save, view the list | The first rule stays first | `release/**` is still first | PASS |
| TC7a | 7 | Save a rule with approvals = -1 | "Required approvals cannot be negative." and the rule is not saved | Message matches and the page stays on the form; no `neg-test` rule was created | PASS |
| TC7b | 7 | Save a rule with approvals = 101 | Rejected | Saved with "has been updated." and `big-test` appears in the list | **FAIL (M3)** |
| TC7c | 7 | Save a rule with approvals = 100 (boundary) | Accepted | Saved | PASS |
| TC8 | 8 | With a rule `main`, open the repo Branches page | `main` is marked as protected | A shield-lock icon with the tooltip "Branch Protection" appears next to `main` | PASS |

## Mismatches (ticket vs app)

- **M1 (AC4): wrong confirmation text on create.** A brand-new rule shows `Branch protection for rule "release/**" has been updated.` and not `...has been created.` This looks like the same code path handling create and update.
- **M2 (AC5): duplicate pattern is not rejected.** Saving `release/**` a second time shows no error, and the existing rule is silently overwritten with the form values. This risks losing settings by accident.
- **M3 (AC7): no upper bound on required approvals.** 101 is accepted. Only the negative check exists.

## Notes and caveats

- Testing M2 used the same pattern with the default form values, so I did not check which fields were overwritten. The overwrite is inferred from the "updated" message. The form probably upserts by rule name.
- AC8 was only checked with the exact name `main`. I did not test glob matching such as `release/**` against an existing `release/x` branch, because the repo has only one branch.
- The "Save" button is not unique in the DOM (a hidden modal also has a primary button), which matters for test automation.

## Test data left in the app

The rules `release/**` (approvals = 1 after the TC6b edit), `main`, `big-test` (approvals 101) and `hundred` (approvals 100) remain in `labadmin/api-lab`. Delete them to restore the "no rules" state that TC1 needs.
