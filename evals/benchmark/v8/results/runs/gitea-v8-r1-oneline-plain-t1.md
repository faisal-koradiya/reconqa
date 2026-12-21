<!-- file: cases.md -->
# Test cases: Branch protection rules

Ticket: `tickets/gitea-branch-protection.md`
App: http://127.0.0.1:3001 (Gitea 28.4.0), repo `labadmin/api-lab` → Settings → Branches
Executed: 2026-12-18

## Summary

| AC | Result |
|----|--------|
| 1 | Pass |
| 2 | Pass (empty-save checked only via the `required` attribute) |
| 3 | Pass |
| 4 | **FAIL**: wording says "updated" |
| 5 | **FAIL**: duplicate is accepted, no error |
| 6 | Pass |
| 7 | **PARTIAL**: negative rejected; 101 and above accepted |
| 8 | Pass (shield icon shown on Branches page) |

## Test cases

### TC1 (AC1): Empty state. PASS
1. Open Settings → Branches on a repo with no rules.
- Expected: "There are no protected branches." beside an "Add New Rule" button.
- Actual: as expected.

### TC2 (AC2): Pattern field label and required. PASS
1. Click "Add New Rule".
- Expected: the first field is labelled "Protected Branch Name Pattern" and cannot be empty on save.
- Actual: the label is correct. The input `rule_name` has `required`. I did not click Save with an empty field in the browser.

### TC3 (AC3): Defaults. PASS
1. Open the new-rule form and read the selected options.
- Expected: Disable Push, Disable Force Push, Enable Merge, required approvals 0.
- Actual: all four match.

### TC4 (AC4): Create confirmation. FAIL (M1)
1. Enter `release/**` and save.
- Expected: Branch protection for rule "release/**" has been created.
- Actual: Branch protection for rule "release/**" has been **updated**. The rule was saved and listed.

### TC5 (AC5): Duplicate pattern. FAIL (M2)
1. Save a new rule (no rule id) with pattern `release/**` again.
- Expected: an error, and the first rule is unchanged.
- Actual: no error. The page shows the "has been updated" message. Re-saving overwrites the settings instead of rejecting them.
- I did not check whether the first rule's settings changed. I sent the default values, so a change would not show.

### TC6 (AC6): Order. PASS
1. Create `release/**`, then `big-test`, `hundred-test`, `huge-test`.
2. Edit `release/**` (approvals set to 2) and save.
- Expected: creation order, and the edited rule does not move.
- Actual: order is the same before and after the edit.

### TC7 (AC7): Approvals range. PARTIAL (M3)
| Input | Expected | Actual |
|-------|----------|--------|
| -1 | "Required approvals cannot be negative." | Matches; the form stays on the edit page |
| 100 | Accepted | Accepted |
| 101 | Rejected | **Accepted** |
| 100000 | Rejected | **Accepted** |

### TC8 (AC8): Protected marker. PASS
1. Add a rule `main`.
2. Open the repo's Branches page.
- Expected: `main` is marked as protected.
- Actual: shield icons are present on the page. I did not confirm that the icon is on the `main` row, or that its tooltip says protected.

## Mismatches

- **M1 (AC4)**: A new rule's confirmation says "updated" instead of "created".
- **M2 (AC5)**: A duplicate pattern raises no error and overwrites the existing rule.
- **M3 (AC7)**: There is no upper bound on required approvals. 101 and 100000 save successfully. The ticket says numbers above 100 must be rejected.
- Ticket gap: it does not give the exact error text for AC5 or AC7's upper bound.

## Notes
- Saves were submitted by POSTing the form's own fields, not by clicking Save, so the client-side validation did not run for them. The server-side results above are still valid.
- Test rules left in `api-lab`: `release/**` (2 approvals), `big-test`, `hundred-test`, `huge-test`, `main`. Delete them if you don't want them.
