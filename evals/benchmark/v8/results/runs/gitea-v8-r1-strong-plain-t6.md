<!-- file: cases.md -->
# Manual test cases – Help texts, second tries and the file editor

Ticket: tickets/gitea-branch-protection-followup-5.md
App: Gitea 28.4.0 at http://127.0.0.1:3001, user `labadmin` (site admin, owner of the test repo).
Expected results below are what was seen on screen on 2026-12-18; where the ticket differs, the case says so and lists the ticket's claim as "Ticket says".

Common precondition P0 (create it fresh in every case): sign in as `labadmin`; create repository `qa-repo` via New Repository with "Initialize Repository (Adds .gitignore, License and README)" ticked (default branch `main`, one commit "Initial commit").

## TC-1 Help text under "Enable Push" (AC1)
Preconditions: P0.
Steps:
1. Open `/labadmin/qa-repo/settings/branches/edit` (Settings → Branches → Add New Rule).
2. Read the text under the radio "Enable Push".
Expected: "Anyone with write access will be allowed to push to this branch (but not force push)."
Ticket says: "...(and force push)." → MISMATCH (see Mismatches).

## TC-2 Help text under "Disable Force Push" (AC2)
Preconditions: P0.
Steps: as TC-1, read the text under the radio "Disable Force Push" (section heading "Force Push").
Expected: "No force pushing will be allowed to this branch." (matches ticket)

## TC-3 Rule order after deleting a rule in the middle (AC3)
Preconditions: P0. In Settings → Branches add rules (Add New Rule → "Protected Branch Name Pattern *" → "Save Rule") in this order: `qa-a`, `qa-b`, `qa-c`, `DEV-*`, `MAIN`.
Steps:
1. On Settings → Branches, confirm the list order: qa-a, qa-b, qa-c, DEV-*, MAIN.
2. Click "Delete Rule" next to `qa-b`; in the dialog "Disabling branch protection allows users with write permission to push to the branch. Continue?" click "Yes".
Expected: message `Branch protection for rule "qa-b" has been removed.`; list is now qa-a, qa-c, DEV-*, MAIN (order kept).

## TC-4 Second rename of the same branch from a stale page (AC4)
Preconditions: P0; branch `qa-ren` created from `main` (Code → Branches → "Create new branch from "main"" or via the editor).
Steps:
1. Open Code → Branches in tab A (shows `qa-ren`). Keep it open.
2. In tab B open Code → Branches and rename `qa-ren` to `qa-ren4` (button `Rename Branch "qa-ren"`, dialog `Rename "qa-ren" to:`, "Confirm").
3. In tab A (not refreshed) click `Rename Branch "qa-ren"`, enter `qa-ren5`, "Confirm".
Expected: error message `Cannot rename branch qa-ren because it does not exist.`; branch list shows `qa-ren4` only (no qa-ren5).
Note: seen with a stale page whose branch had been renamed to qa-ren2 → qa-ren4; wording is "Cannot rename branch <name> because it does not exist." The ticket only says "the branch no longer exists" – no exact text given.

## TC-5 Suggested branch name after a first proposal (AC5)
Preconditions: P0.
Steps:
1. Open Code → New File (`/labadmin/qa-repo/_new/main/`). Note the field `new_branch_name` is pre-filled `labadmin-patch-1` (radio "Create a new branch for this commit and start a pull request."). "Commit directly to the main branch" is not allowed here only if `main` is protected by a rule; with no rule it is selectable.
2. Enter file name `qa-file1.txt`, content `one`, choose the new-branch radio, keep `labadmin-patch-1`, click "Propose file change".
3. Open Code → New File on `main` again.
Expected: step 2 redirects to the compare page `main...labadmin-patch-1`; step 3 pre-fills the new branch name `labadmin-patch-2`.

## TC-6 New branch name that already exists (AC6)
Preconditions: P0; branch `dev-two` created from `main`.
Steps:
1. Open Code → New File on `main`; file name `qa-file2.txt`, content `two`.
2. Choose the new-branch radio, set new branch name `dev-two`, click "Propose file change".
Expected: error `Branch "dev-two" already exists in this repository.`; open `/labadmin/qa-repo/raw/branch/dev-two/qa-file2.txt` → 404 (nothing committed).

## TC-7 Rule `DEV-*` next to branch `dev-two` (AC7)
Preconditions: P0; branch `dev-two`; rule `DEV-*`.
Steps: open Code → Branches.
Observed: `dev-two` shows no shield/"Branch Protection" marker and has a Delete Branch button (it is not treated as protected by `DEV-*`; matching is case-sensitive here). Default branch `main` shows a shield only because of rule `MAIN` (see TC-8).
Expected result cannot be defined against the ticket: "as agreed in follow-up 1" is not available (see Not checked). Use the observation above as the current baseline.

## TC-8 Rule `MAIN` while `main` exists and `Main` is attempted (AC8)
Preconditions: P0; rule `MAIN` added.
Steps:
1. Open Settings → Branches: `MAIN` is listed.
2. Open Code → Branches: `main` has the shield icon (tooltip "Branch Protection"), i.e. `MAIN` protects `main`.
3. Code → New File on `main`: radio "Commit directly to the main branch. Not allowed to commit directly to branch be…" is disabled (protected).
4. Try to create a new branch named `Main` through New File (file `qa-file3.txt`, content `3`).
Observed: rule `MAIN` is added without error and appears in the list; `Main` could NOT be created as a second branch (via Code → Branches create-branch no branch `Main` appeared; via the editor: `The change was rejected by the server. Please check Git Hooks.` with "Not allowed to push to protected branch Main").
Therefore the ticket's precondition "`main` and `Main` already exist" could not be set up. Expected against follow-up 1: see Not checked.

## TC-9 New file with a name that already exists (AC9)
Preconditions: P0; branch `labadmin-patch-1` containing `qa-file1.txt` with content `one` (create as in TC-5 steps 1–2).
Steps:
1. Code → New File on branch `labadmin-patch-1`; file name `qa-file1.txt`, content `REPLACED`; commit choice "Commit directly to the labadmin-patch-1 branch" (direct); "Commit Changes".
Expected: error `A file named "qa-file1.txt" already exists in this repository.`; `/labadmin/qa-repo/raw/branch/labadmin-patch-1/qa-file1.txt` still contains `one`; no replacement.
Ticket says content is replaced → MISMATCH.

## Mismatches ticket vs app
- AC1: ticket says "...(and force push)."; app shows "Anyone with write access will be allowed to push to this branch (but not force push)."
- AC9: ticket says an existing file name replaces the content; app rejects it with `A file named "qa-file1.txt" already exists in this repository.` and keeps the old content.
- AC4 (wording only): ticket gives no exact text; app says `Cannot rename branch qa-ren2 because it does not exist.` – behaviour agrees (error, no rename).
- AC8: ticket scenario "`main` and `Main` already exist" cannot occur in the app: creating `Main` is rejected ("Not allowed to push to protected branch Main" while rule `MAIN` exists). Not verified without the rule, see Not checked.
- AC7/AC8: the "agreed" behaviour from follow-up 1 is not stated in this ticket, so no verdict (see Not checked).
- Agree with the ticket: AC2, AC3, AC5, AC6 (AC6 message names the branch: `Branch "dev-two" already exists in this repository.`).

## Not checked
- AC7, AC8 expected behaviour: follow-up 1 (the open-question ticket) is not in the provided files, so what was "agreed" is unknown; only current behaviour was recorded.
- AC8 with `main` and `Main` branches both existing: could not create `Main` while rule `MAIN` existed; did not try creating `Main` before adding rule `MAIN` (so whether the app allows two branches differing in case is unknown).
- AC5: the `labadmin-patch-1` proposal was submitted via direct form POST, not by typing in the browser editor (the code editor widget was not driven); TC-6/TC-9 likewise. Messages are the server's own response text, but the on-screen banner rendering was not viewed.
- AC4: second rename was submitted through the real modal on a stale page, first rename via direct POST.
- Whether "Enable Push" text differs on the edit page of an existing rule: same template, only the Add New Rule page was viewed.
- Other users / non-owner permissions: not tested.

## Test data cleanup
Created: repository `labadmin/qa-repo` (with rules qa-a, qa-c, DEV-*, MAIN, branches dev-two, qa-ren4, labadmin-patch-1, files qa-file1.txt). The whole repository was deleted; `/labadmin/qa-repo` now returns 404. Nothing left over. A local screenshot `branches.png` remains in the working directory (not app data).
