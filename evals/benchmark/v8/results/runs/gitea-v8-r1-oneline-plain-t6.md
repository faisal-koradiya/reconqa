<!-- file: cases.md -->
# Test cases: gitea-branch-protection-followup-5

App: http://127.0.0.1:3001, repo `labadmin/api-lab` (logged in as labadmin). Open question from follow-up 1 was taken from `answers.md`: rule patterns are case-sensitive, so `main`, `Main` and `MAIN` are separate rules, and a rule only protects branches that match with the same capitals.

## Result summary

| # | Criterion | Result |
|---|-----------|--------|
| 1 | "Enable Push" help text | **FAIL** |
| 2 | "Disable Force Push" help text | PASS |
| 3 | Rule order after deleting a middle rule | PASS |
| 4 | Second rename from a stale page | PASS |
| 5 | Next proposed branch is `<user>-patch-2` | PASS |
| 6 | Existing branch name as new commit branch | PASS |
| 7 | `DEV-*` rule vs branch `dev-two` | PASS |
| 8 | Adding `MAIN` next to `main` and `Main` | PASS |
| 9 | New file with an existing name replaces content | **FAIL** |

## Mismatches

### M1: "Enable Push" help text (criterion 1)
- Expected: `Anyone with write access will be allowed to push to this branch (and force push).`
- Actual: `Anyone with write access will be allowed to push to this branch (but not force push).`
- Found at: Settings → Branches → Add/Edit rule (`/labadmin/api-lab/settings/branches/edit`).

### M2: Creating a file that already exists does not replace it (criterion 9)
- Expected: the old content is replaced with the new content.
- Actual: the second create is rejected with HTTP 400 and the message `A file named "qa-dup.txt" already exists in this repository.` The file still contains the first content (`first`).
- Steps: create `qa-dup.txt` on `main` with content `first` (OK), then create `qa-dup.txt` on `main` again with content `second`.
- Note: the rejection looks like a safe behaviour, so the ticket wording may be wrong rather than the app. Please confirm with the ticket author.

## Test cases

### TC1: Enable Push help text
1. Open Settings → Branches → Add rule.
2. Read the text under "Enable Push".
- Expected: `Anyone with write access will be allowed to push to this branch (and force push).`
- Actual: ends in `(but not force push).` → FAIL (M1).

### TC2: Disable Force Push help text
1. On the same form, read the text under "Disable Force Push".
- Expected and actual: `No force pushing will be allowed to this branch.` → PASS.

### TC3: Rule order after deleting a middle rule
1. Create rules in this order: `main`, `Main`, `MAIN`, `DEV-*`, `A1`, `B2`, `C3`.
2. Delete the 4th rule (`DEV-*`).
- Expected: `main, Main, MAIN, A1, B2, C3`.
- Actual: the same order → PASS.

### TC4: Second rename from a stale Branches page
1. Create the branch `dev-two`.
2. Rename `dev-two` to `dev-three`. It succeeds.
3. From the old page, rename `dev-two` again to `dev-five`.
- Expected: an error that the branch no longer exists.
- Actual: `Cannot rename branch dev-two because it does not exist.` The branch list is unchanged. → PASS.

### TC5: Next proposed branch name
1. Open `_new/main/`. The proposed branch is `labadmin-patch-1`.
2. Commit a new file to a new branch `labadmin-patch-1`.
3. Open `_new/main/` again.
- Expected: `labadmin-patch-2`.
- Actual: `labadmin-patch-2` → PASS.

### TC6: Existing branch name as the new branch
1. In the editor, choose "commit to a new branch" and enter `main`.
2. Commit.
- Expected: an error naming the branch, and no commit.
- Actual: HTTP 400, `Branch "main" already exists in this repository.` No new branch or commit was made → PASS.

### TC7: Rule `DEV-*` next to branch `dev-two`
1. With the rule `DEV-*` and the branch `dev-two`, open Code → Branches.
- Expected (case-sensitive): `dev-two` has no shield mark.
- Actual: no shield mark on `dev-two`; only `main` has one → PASS.
- Not checked: the "Hotfix/**" example from `answers.md`.

### TC8: Adding `MAIN` while `main` and `Main` exist
1. Add the rules `main`, `Main`, then `MAIN`.
- Expected: three separate rules.
- Actual: three separate rules are listed → PASS.
- Not checked: that each rule keeps its own settings, and which rule the shield on `main` comes from.

### TC9: Creating a file with an existing name
- See M2 → FAIL against the ticket text.

## Notes and caveats
- Most checks were done by sending the page's own form requests with `fetch` rather than clicking through the UI. Only the help texts were read from the rendered page.
- The environment has test data left behind: the files `qa-dup.txt` and `qa-p1.txt`, the branches `labadmin-patch-1` and `dev-three`, and the rules `main`, `Main`, `MAIN`, `A1`, `B2`, `C3` and `DEV-*`.
