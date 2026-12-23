<!-- file: cases.md -->
# Manual test cases – Branch protection rules (ticket: tickets/gitea-branch-protection.md)

App: http://127.0.0.1:3001 (Gitea 28.4.0), user `labadmin`, repo `labadmin/api-lab`.
Rules page: `/labadmin/api-lab/settings/branches` (Settings → Branches). Form: `.../settings/branches/edit`.
All wording below was observed in the app on 2026-12-18.

Common precondition "Repo": logged in as `labadmin`; repo `labadmin/api-lab` exists with only branch `main`.
Cleanup for every case: delete any `qa-` rule created (Delete Rule → confirm "Yes") and any `qa-` branch.

## TC-01 Empty state (AC1)
Preconditions: Repo has no branch protection rules (delete only rules you created; if foreign rules exist use another qa- repo you create).
Steps: open Settings → Branches.
Expected: under the heading "Branch Protection" there is an "Add New Rule" link and the text "There are no protected branches."

## TC-02 Form label and required pattern (AC2)
Preconditions: Repo.
Steps: 1. Click "Add New Rule". 2. Note the first field. 3. Leave it empty and click "Save Rule".
Expected: page heading "Add New Rule"; first field label "Protected Branch Name Pattern". Save is blocked by the browser's own validation, message "Please fill out this field."; URL stays `.../settings/branches/edit`; no rule is created.

## TC-03 Form defaults (AC3)
Preconditions: Repo.
Steps: click "Add New Rule"; inspect Push, Force Push, Merge and "Required approvals:".
Expected: radio "Disable Push" selected (others: "Enable Push", "Allowlist Restricted Push"); radio "Disable Force Push" selected (others: "Enable Force Push", "Allowlist Restricted Force Push"); radio "Enable Merge" selected (other: "Enable Merge Allowlist"); "Required approvals:" = 0.

## TC-04 Create rule, confirmation message (AC4)
Preconditions: Repo; no rule `qa-release/**`.
Steps: Add New Rule; pattern `qa-release/**`; "Save Rule".
Expected (observed): redirected to `.../settings/branches?rule_name=qa-release/**`, message: Branch protection for rule "qa-release/**" has been updated. (the app says "updated" for a new rule – see discrepancy D1); rule `qa-release/**` appears in the list with "Edit" and "Delete Rule".

## TC-05 Duplicate pattern (AC5)
Preconditions: create rule `qa-release/**`, edit it, set "Required approvals:" to 2, save. Open Add New Rule.
Steps: pattern `qa-release/**` (defaults, approvals 0); "Save Rule". Then open Edit on `qa-release/**`.
Expected (observed): no error shown; message Branch protection for rule "qa-release/**" has been updated.; list still has one `qa-release/**`; its "Required approvals:" is now 0 (the first rule was overwritten). See D2.

## TC-06 Rule order (AC6)
Preconditions: create rules in this order: `qa-release/**`, `qa-aaa`, `qa-zzz`.
Steps: 1. View list. 2. Edit `qa-release/**` (approvals 2), "Save Rule". 3. View list.
Expected: list order is `qa-release/**`, `qa-aaa`, `qa-zzz` both before and after the edit (creation order, not alphabetical).

## TC-07 Required approvals limits (AC7)
Preconditions: rule `qa-zzz` exists. Open Edit on it.
Steps/Expected, one value at a time in "Required approvals:" then "Save Rule":
- -1 → message "Required approvals cannot be negative."; stays on edit URL; stored value stays unchanged (0).
- 100 → saved (redirect to list).
- 101 → saved, value 101 stored (observed; ticket expects rejection – D3).
- 1000 → saved, value 1000 stored (D3).

## TC-08 Protected marker on Branches page (AC8)
Preconditions: create branch `qa-bbb` from `main` (Code → Branches → "Create new branch from "main"" icon, Branch Name `qa-bbb`, Confirm). No rule matches it yet.
Steps: 1. Open `/labadmin/api-lab/branches`; note row `qa-bbb` (has "Delete Branch "qa-bbb"" icon). 2. Add rule `qa-bbb`. 3. Reload Branches page.
Expected: after the rule, row `qa-bbb` shows an icon with tooltip "Branch Protection" and the delete-branch icon is gone.

## TC-09 Protected branch blocks creation by push (supports AC3/AC8)
Preconditions: rule `qa-aaa` with defaults ("Disable Push").
Steps: Branches page → "Create new branch from "main"", name `qa-aaa`, Confirm.
Expected (observed): redirected to `src/branch/main`, with message "The change was rejected by the server. Please check Git Hooks." and "Full Rejection Message:"; branch not created.

## TC-10 Delete rule
Preconditions: rule `qa-zzz`.
Steps: click "Delete Rule".
Expected: dialog "Delete Branch Protection" / "Disabling branch protection allows users with write permission to push to the branch. Continue?" buttons "No" / "Yes"; Yes removes the rule.

## Discrepancies ticket vs app
- D1 (AC4): creating a new rule shows Branch protection for rule "qa-release/**" has been updated., not "...has been created."
- D2 (AC5): saving a second rule with an existing pattern shows no error; it silently overwrites the first (approvals 2 → 0), message says "has been updated". Ticket says error and first rule unchanged.
- D3 (AC7): the negative-number half matches ("Required approvals cannot be negative."), but 101 and 1000 are accepted and stored; ticket says above 100 is rejected.
- AC1, AC2, AC3, AC6, AC8: agree with the app (AC2 uses the browser's native "Please fill out this field." message; AC8 marker is an icon with tooltip "Branch Protection").

## Not checked
- Actual push/force-push/merge/approval enforcement (no git client or pull requests exercised).
- Whether the required-approvals field has server-side message for non-integers/decimals.
- Server-side rejection of an empty pattern (only the browser validation was seen).
- Protected marker on a branch matching a wildcard pattern like `release/**` (only an exact-name rule was tried).
- Non-owner / read-only user views.

## Cleanup
- Deleted: rules `qa-release/**`, `qa-aaa`, `qa-zzz`, `qa-bbb`; branch `qa-bbb`.
- Could not remove: Gitea keeps `qa-bbb` on the Branches page as "Deleted by labadmin now" with a restore icon (soft-delete record); no UI option to purge it. Branch `qa-aaa` was never created.
