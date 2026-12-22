<!-- file: cases.md -->
# Test cases: gitea-branch-protection-followup-5

App: http://127.0.0.1:3001, repo `labadmin/api-lab`, logged in as `labadmin`.
Reference for ACs 7/8: `answers.md` (follow-up 1): rule patterns are **case-sensitive**; "main" and "Main" are separate rules, and a rule only protects branches matching with the same capitalisation.

## Results

| # | AC | Result |
|---|----|--------|
| TC1 | Enable Push help text | **FAIL** |
| TC2 | Disable Force Push help text | PASS |
| TC3 | Rule order after middle delete | PASS |
| TC4 | Second rename from stale page | PASS |
| TC5 | Editor proposes `<user>-patch-2` | PASS |
| TC6 | Existing branch name as new commit branch | PASS |
| TC7 | `DEV-*` vs `dev-two` | PASS (no shield on `dev-two`) |
| TC8 | Adding `MAIN` next to `main`/`Main` | PASS for the list; see Mismatch 3 for protection |
| TC9 | New file with existing name replaces content | **FAIL** |

## Test cases

**TC1 (AC1).** Settings → Branches → Add/Edit rule. Read the help under "Enable Push".
Expected: "Anyone with write access will be allowed to push to this branch (and force push)."
Actual: "Anyone with write access will be allowed to push to this branch (but not force push)."

**TC2 (AC2).** Same page, help under "Disable Force Push".
Expected/Actual: "No force pushing will be allowed to this branch." PASS.

**TC3 (AC3).** Create rules `DEV-*`, `main`, `Main`, `MAIN` (in that order). Delete the second (`main`).
Expected: remaining order `DEV-*`, `Main`, `MAIN`. Actual: same. PASS.

**TC4 (AC4).** Create branch `ren-a`, rename it to `ren-b`. Then submit a second rename from `ren-a` (stale page) to `ren-c`.
Expected: error that the branch no longer exists. Actual: "Cannot rename branch ren-a because it does not exist." PASS.

**TC5 (AC5).** Open New File on `main` (proposed `labadmin-patch-1`); commit to the new branch `labadmin-patch-1`; open the editor again.
Expected: `labadmin-patch-2`. Actual: `labadmin-patch-2`. PASS.

**TC6 (AC6).** In the editor commit to a new branch named `dev-two` (already exists).
Expected: error naming the branch, nothing committed. Actual: 400 `Branch "dev-two" already exists in this repository.`; `ac6.txt` not present on `dev-two`. PASS.

**TC7 (AC7).** Rule `DEV-*` with branch `dev-two`; open Code → Branches.
Expected (case-sensitive): `dev-two` has no shield. Actual: no shield. PASS.

**TC8 (AC8).** Add rule `MAIN` while `main` and `Main` exist.
Expected: three separate rules listed. Actual: `main`, `Main`, `MAIN` listed separately. PASS (list).

**TC9 (AC9).** On unprotected branch `dev-two`, create `ac9.txt` with `OLD`; create `ac9.txt` again with `NEW`.
Expected: content replaced by `NEW`. Actual: 400 `A file named "ac9.txt" already exists in this repository.`; content remains `OLD`.

## Mismatches

1. **AC1:** the Enable Push help says "(but not force push)" instead of "(and force push)". The same wording appears under "Allowlist Restricted Push".
2. **AC9:** creating a file whose name already exists is rejected with an error instead of replacing the content. Either the ticket or the app is wrong; the standard Gitea behaviour is to reject, so the ticket should be confirmed.
3. **Extra (contradicts answers.md, relevant to AC8):** with rules `DEV-*`, `Main`, `MAIN` only (no `main` rule), branch `main` still shows the protection shield, and a direct commit to `main` fails with `Cannot commit to protected branch "main"`. Per the case-sensitive decision, `main` should not be protected. Earlier, the same inconsistency is hinted at by `DEV-*` not matching `dev-two`, so matching seems case-sensitive in one place and case-insensitive in another. This should be confirmed with a rule set that has no `main` rule from the start.

## Test data left behind

Branches `dev-two`, `Main`, `ren-b`, `labadmin-patch-1` and the file `ac9.txt` on `dev-two`; rules `DEV-*`, `Main`, `MAIN`.
