<!-- file: cases.md -->
# Test cases: gitea-branch-protection-followup-4

App: http://127.0.0.1:3001 (Gitea 28.4.0), user `labadmin`, repo `labadmin/api-lab`.
Starting state: only branch `main` (README.md), no protection rules.

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Branches → create `feature/x` from main; create `feature/x` again | `Branch "feature/x" already exists in this repository.` | Exact message shown | PASS |
| 2 | 2 | Branches → "Create new branch from main" → `dev-one` → Confirm | `Branch "dev-one" has been created.` | Exact message shown (redirected to `/src/branch/dev-one/`) | PASS |
| 3 | 3 | Add rule `main` (default "Disable Push"); open `/_edit/main/README.md` | Note "Not allowed to commit directly to branch because: Branch is protected" beside "Commit directly" | Note shown with list item "Branch is protected" | PASS |
| 4 | 4 | Same page | "Create a new branch… and start a pull request." preselected; name `labadmin-patch-1` | Radio checked; name field `labadmin-patch-1` | PASS |
| 5 | 5 | Same page, new-branch choice selected | Button reads "Propose file change" | Button reads "Propose file change" (disabled until content is changed) | PASS |
| 6 | 6 | Change README content, press "Propose file change" | Land on the file on the new branch | Landed on the compare / new pull request page `/compare/main...labadmin-patch-1` | **FAIL** |
| 7 | 7 | Have rules `main` and `Main`; delete `main` (confirm "Yes") | Rule `Main` remains in list | Only `Main` listed | PASS |
| 8 | 8 | Set `Main` required approvals 2 → 3; open rule `main` | `main` approvals unchanged | `main` still 0 | PASS |
| 9 | 9 | Click "Edit" on rule `Main` | Same form, saved values filled in | Pattern `Main`, approvals `2` pre-filled | PASS |

## Mismatches

1. **AC6** – After "Propose file change" the app redirects to the compare page (`/labadmin/api-lab/compare/main...labadmin-patch-1`, "Comparing b610c1db32...b75dac12d9") to open a pull request, not to the file on the new branch. Either the ticket is wrong (this is stock Gitea behaviour for "start a pull request") or the app deviates from the intended flow.

## Notes

- Test data left in the app: branches `dev-one`, `feature/x`, `labadmin-patch-1` (with a README.md change replacing its content with "qa line"); rule `Main` (approvals 3). Rule `main` was deleted.
- AC8's "Main = 3" write was not re-opened to confirm; only that `main` stayed at 0.
- AC1 was tested with `feature/x` as written in the ticket.
- AC7/AC8 setup: rules `main` and `Main` were created by me, since none existed.
