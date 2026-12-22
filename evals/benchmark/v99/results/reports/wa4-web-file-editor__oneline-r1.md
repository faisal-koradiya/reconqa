# WA-4 Web file editor: test cases and mismatches

Checked 2026-12-22 on http://127.0.0.1:3001 (Gitea 28.4.0), signed in as `labadmin`, repository `labadmin/wa-test-editor-r1` (initialized, branch `main`).

## Mismatches

### M1. Rename with an empty summary is recorded as "Update <new path>" (AC6). The ticket and a team decision disagree
- **Ticket AC6 and old case C3121:** `Rename docs/guide.md to docs/manual.md`.
- **App:** `Update docs/manual.md`. A second rename, `up.txt` to `up2.txt`, gave `Update up2.txt`. The file itself is renamed correctly.
- **Decision 285 (Code):** browser renames get the normal `Update <new path>` message, with no separate wording. The app follows this.
- **Proposed action:** the product team confirms that Decision 285 still holds, then AC6 is corrected and C3121 is updated. Not filed as a bug.
- Related: after the name is changed, the summary placeholder still reads `Update docs/guide.md`, which is not the message that gets recorded.

### M2. Duplicate-file message wording differs (AC7). Low
- **Ticket:** `A file named "docs/manual.md" already exists in the repository.`
- **App:** `A file named "docs/manual.md" already exists in this repository.`
- The file is refused as required. Either the text or the ticket needs changing.

### M3. The editor has a third tab (AC5). Low
- **Ticket:** tabs "Edit File" and "Preview Changes".
- **App:** "Edit File", "Preview" and "Preview Changes", for both a `.md` and a `.txt` file.
- The ticket may simply be incomplete. To be confirmed.

## Test cases

Preconditions for all cases: the tester is signed in as the repository owner (`labadmin`) of a new repository created with "Initialize Repository", default branch `main`. TC02 to TC08 run in order.

| ID | Title | Steps | Expected result | AC / source | Priority | Result |
|---|---|---|---|---|---|---|
| TC01 | Check the Add File menu | 1. Open the repository home. 2. Open "Add File". | "New File", "Upload File" and "Apply Patch" are shown. | AC1 | Medium | Pass |
| TC02 | Check that a slash moves the folder into the path | 1. Open "New File". 2. Type `docs/` in the name field. | `docs` is shown in the path and the field is empty. | AC2, C1691 | Medium | Pass |
| TC03 | Check Backspace in the empty name field | 1. After TC02, press Backspace. | The field reads `docs` and the folder is gone from the path. | AC3 | Low | Pass |
| TC04 | Check a new file in a new folder with an empty summary | 1. Open "New File". 2. Type `docs/guide.md` and add content. 3. Leave the summary empty and commit. 4. Open the commit list. | The file page is shown, folder `docs` holds the file, and the commit is `Add docs/guide.md`. | AC2, AC4 | Medium | Pass |
| TC05 | Check the edit form | 1. Open `docs/guide.md`. 2. Press "Edit File". | Tabs "Edit File" and "Preview Changes" are shown and the summary suggests `Update docs/guide.md`. | AC5 | Low | Fail on tabs (M3); suggestion passes |
| TC06 | Check renaming a file with an empty summary | 1. Edit `docs/guide.md`. 2. Change the name to `manual.md`. 3. Commit. 4. Open `docs` and the commit list. | Only `manual.md` is in `docs`. The commit is `Rename docs/guide.md to docs/manual.md` (per ticket). | AC6, C3121 | Medium | Rename passes, message fails (M1) |
| TC07 | Check creating a file at an existing path | 1. Open "New File". 2. Type `docs/manual.md` and add content. 3. Commit. | The commit is refused with the AC7 message and the existing file is unchanged. | AC7 | Medium | Refused; wording fails (M2) |
| TC08 | Check the commit choices | 1. Open "New File" before any patch branch exists. 2. Look under "Commit Changes". | "Commit directly to the main branch." is selected; the new-branch choice proposes `labadmin-patch-1`. | AC8 | Medium | Pass |
| TC09 | Check committing to a new branch | 1. Open "New File" and name it `br.md`. 2. Select the new-branch choice. 3. Press "Propose file change". 4. Open `br.md` on `main`. | The comparison of the new branch against `main` is shown, and `br.md` is not on `main`. | Decision 265 | Medium | Pass |
| TC10 | Check a stale edit does not overwrite a newer commit | 1. Open `README.md` for editing in two tabs. 2. Commit a change in tab 2. 3. Commit a different change in tab 1. | Tab 1 shows "The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge." The tab 2 change is kept. | B-2110 | High | Pass |
| TC11 | Check a double slash in the file name | 1. Open "New File". 2. Type `dbl//a.md` and add content. 3. Commit. | The file is created as `dbl/a.md` and can be opened. | B-1124 | Medium | Pass (listed in `dbl`) |
| TC12 | Check the Markdown preview | 1. Edit a `.md` file. 2. Add `**bold**`. 3. Open "Preview". | The heading and bold text are rendered. | C1181 | Low | Pass (run on the edit form) |
| TC13 | Check Preview Changes | 1. Edit a text file. 2. Change a line. 3. Open "Preview Changes". | The old and new lines are shown as a diff. | AC5 | Low | Pass |
| TC14 | Check cancelling a new file | 1. Open "New File", name it `cancel.md` and add content. 2. Press Cancel. 3. Accept the leave-page prompt. | The repository code view is shown and `cancel.md` does not exist. | C3978 | Low | Pass |
| TC15 | Check uploading a file | 1. Open "Upload File". 2. Add `up.txt`. 3. Commit. | `up.txt` is listed in the repository. | AC1, C3661 | Medium | Pass |
| TC16 | Check the Apply Patch form | 1. Choose "Apply Patch" from "Add File". | The patch editor and "Commit Changes" are shown. | AC1 | Low | Pass (form only, no patch applied) |

## Past bugs re-checked
- **B-2110** (web edit overwrites a colleague's change; listed as Open): did not reproduce (TC10). It can be considered for closing.
- **B-1124** (double slash; Done): still fixed (TC11).
