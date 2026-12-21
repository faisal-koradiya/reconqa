<!-- file: conflicts.md -->
# Conflicts: old test cases and manual vs. the running app

App checked: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab`, user `labadmin`.

**Setup note.** The repository only had the branch `main`. The old cases use a branch `scratch`, which does not exist. I created the test branch `qa-scratch` from `main` and ran every case there, reading "scratch" as "qa-scratch" and "Commit directly to the scratch branch." as "Commit directly to the qa-scratch branch." Some cases create their own files (e.g. `old.txt`, `desc.txt`); I created those myself.

**How I checked.** Screens (Add File menu, New File page, Edit page, Delete page, file view, branch page) were opened in the browser. Form submissions that save files were sent as the same POST the page's form sends, using the form's own fields and hidden values, and I read the app's responses (error message, redirect target). I did this for the repeated create, edit and delete steps. I did not click through every one of those with the mouse. The delete flash message was read on screen. Results that rely on a response or redirect rather than a rendered screen are marked "(POST)".

## 1. Conflicts: old test cases

| ID | Old document says | App shows today |
|---|---|---|
| T004 | Second commit of `lead.txt` "overwrites the file: 'lead.txt' now contains 'two' and the history shows a second commit named 'Update lead.txt'." | Nothing is overwritten. The second commit is refused with the error `A file named "lead.txt" already exists in this repository.` (POST). `lead.txt` still contains `one` and the history has only `Add lead.txt`. |
| T007 | Tab 2 error: `The Commit ID does not match the ID when you began editing. Commit into a new branch and then merge.` | Tab 2 error is `The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge.` (POST). The ending differs ("patch branch" vs "new branch"). |
| T011 | The Add File menu "has an entry 'New Folder'". | The menu has only `New File`, `Upload File`, `Apply Patch`. There is no 'New Folder' entry. |
| T013 | Message `File "old.txt" has been deleted.` appears and "you stay on the page of 'old.txt'". | The message `File "old.txt" has been deleted.` does appear, but you land on the file list of the branch (`/labadmin/api-lab/src/branch/qa-scratch`), not on the page of `old.txt`. Only the wording matches. |
| T016 | Saving an edit without changes: "A notice says that nothing was changed and no commit is created." | No notice. On the edit page the button `Commit Changes` is disabled until something is changed. Also, when I sent the unchanged form straight to the server (bypassing the disabled button), it answered with a redirect to the file view, and an extra `Update README.md` commit appeared in the history. So the server does not refuse an unchanged save. |
| T019 | The newest commit is named `Create logs/2024/app.log`. | The newest commit is named `Add logs/2024/app.log`. (The root list showing one folder entry `logs/2024` does hold.) |
| T022 | Message `File "size.txt" was deleted.` | The delete message reads `File "old.txt" has been deleted.`, i.e. "has been deleted", not "was deleted". I read this message after deleting `old.txt`; I did not separately delete `size.txt` on screen. The wording comes from the same delete flow. |
| T025 | Signed-off-by checkbox "is ticked by default". | The checkbox is not ticked by default (New File and Delete pages). |
| T027 | A checkbox `Create a pull request for this change` can be ticked below the two commit choices. | No such checkbox exists on the Edit page. Below the choices there is only the `New branch name` field (after selecting the new-branch choice). |
| T029 | Commit is named `Update desc-new.txt` and "its message ends with a 'Signed-off-by:' line" although the box was not ticked. | Title is `Update desc-new.txt`, but the commit has no `Signed-off-by:` line (no message body at all). |
| T031 | All 150 letters stay in the commit summary field. | The field keeps only 100 characters (`maxlength` 100); 150 pasted letters ended up as length 100. |
| T034 | The second menu entry reads `Upload file`. | The second menu entry reads `Upload File` (capital F). |
| T036 | New branch choice: field proposes `labadmin-patch-1` and "the button reads 'Commit Changes'". | The field does propose `labadmin-patch-1`, but the button reads `Propose file change`. |
| T038 | After `Propose file change` "you land on the file view of README.md on the new branch". | You land on the compare page `/labadmin/api-lab/compare/qa-scratch...qa-readme-fix` (POST redirect). Branch name I used: `qa-readme-fix`. |
| T040 | Error `Branch "readme-r" already exists in this repository.` and "the commit is made to the existing branch 'readme-r' instead". | The error text format matches (`Branch "qa-readme-fix" already exists in this repository.`), but no commit is made to the existing branch. The branch content was unchanged afterwards. The second half of the expected result is wrong. |

## 2. Conflicts: user manual

| Section | Manual says | App shows today |
|---|---|---|
| 1.3 | Trash icon with the tooltip `delete file`. | The tooltip is `Delete File` (capitalised). |
| 3.1 | The Signed-off-by checkbox "is ticked by default". | It is not ticked by default. |
| 3.2 | "The commit summary can be up to 255 characters long." | The summary field accepts only 100 characters. (The default messages `Add <path>`, `Update <path>`, `Delete <path>` in the same section do hold.) |
| 5.3 | After `Propose file change` "the file view of the file on the new branch opens". | The compare page `compare/<base>...<new branch>` opens. |

## 3. Checked and still holding

**Old cases**

- T001: menu lists `New File`, `Upload File`, `Apply Patch`.
- T002: indent `Spaces`, size `4`, wrap `Wrap`.
- T003: `Cancel` on the New File page returns to the branch file list (clicked); no new commit.
- T005: empty summary on a new file gives `Add notes.txt`.
- T006: nested path `docs/sub/b.txt` creates the file, redirects to its file view, and the root list shows one entry `docs/sub`.
- T008: file view shows `1 line`, `6 B`, `Plaintext`.
- T009: Edit page of `README.md` contains `# api-lab`.
- T010: empty summary on an edit gives `Update README.md`.
- T012: deleting with empty summary gives `Delete notes.txt` and the file is gone from the list.
- T014: checkbox label `Add a Signed-off-by trailer by the committer at the end of the commit log message.`
- T015: commit message ends with `Signed-off-by: labadmin <lab@example.test>`.
- T017: title `Add desc file`, description `Second paragraph`.
- T018: `Commit directly to the qa-scratch branch.` selected by default; the new-branch choice is not.
- T020: new-branch field proposes `labadmin-patch-1`.
- T021: button is `Propose file change` with the new-branch choice and `Commit Changes` with the direct choice.
- T023: error `Filename "docs" is already used as a directory name in this repository.` (POST); nothing committed.
- T024: renaming to `desc-new.txt` leaves `desc-new.txt` and no `desc.txt`; commit named `Update desc-new.txt`.
- T026: file view buttons `Raw`, `Permalink`, `Blame`, `History`.
- T028: `Cancel` on the Edit page links to the README.md file view. I did not click it; I checked the link target only.
- T030: Delete page shows the file path at the top (`api-lab / old.txt`) and a `Commit Changes` button.
- T032: Raw view returns `hello2` as `text/plain` (checked by fetching the raw URL, not by looking at the browser window).
- T033: tooltips `Edit File` and `Delete File`.
- T035: the proposed change is on the new branch only; `README.md` on the original branch does not contain `proposal`.
- T039: indent offers `Spaces`, `Tabs`; size offers 2, 4, 8; wrap offers `Wrap`, `No wrap`.

**Manual**

- 1.1 (`Add File` menu: `New File`, `Upload File`, `Apply Patch`).
- 1.2 (pencil icon tooltip `Edit File`).
- 2.1 (path creates folders).
- 2.2 (error `A file named "lead.txt" already exists in this repository.`; nothing committed).
- 2.3 (error shown for a folder-name clash; nothing committed).
- 2.4 (after deleting the only file in `docs/sub`, the folder `docs` disappeared from the list).
- 3.1 (checkbox label and the optional extended description field exist; the "ticked by default" part conflicts, see above).
- 3.2 (default messages `Add <path>`, `Update <path>`, `Delete <path>`).
- 3.3 (renaming; commit named after the new name).
- 4.1 (direct choice default, button `Commit Changes`).
- 4.2 (field appears, proposes `labadmin-patch-1`, button `Propose file change`; the "number goes up" part was not checked, see below).
- 4.3 (the `Commit Changes` button is disabled on an unchanged edit page; see the T016 note that the server itself would accept a forced submit).
- 4.4 (error names the branch, nothing committed).
- 5.1 (after a direct commit of a new file or an edit, the file view opens).
- 5.2 (after a deletion the branch file list opens with `File "old.txt" has been deleted.`).

## 4. Not checked

- **T037** and the "number goes up when that name is taken" part of manual **4.2**: this needs the branch `labadmin-patch-1` to exist. Test data must be named `qa-…`, and I did not create a branch with that name. The first proposal stayed `labadmin-patch-1` throughout.
- **Protection rules** (the intro of the manual and the "a branch no protection rule matches" precondition of the cases): I did not open the repository's branch protection settings or test a protected branch.
- **Upload File** and **Apply Patch** pages: only their menu entries were checked.
- **T036 / T020 "your user has no earlier patch branches"** precondition: confirmed only by the branch list (`main` only at the start).

## 5. Test data and cleanup

Created: branches `qa-scratch` and `qa-readme-fix` in `labadmin/api-lab`, and the files and commits on them (`lead.txt`, `notes.txt`, `docs/sub/b.txt`, `size.txt`, `desc.txt`→`desc-new.txt`, `logs/2024/app.log`, `sig.txt`, `old.txt`, plus edits to `README.md` on my branches only). `main` was never changed.

Cleanup: both branches were deleted and the repository again shows `1 Branch`. Not removable: the Branches page still lists `qa-readme-fix` and `qa-scratch` as "Deleted by labadmin" (Gitea's restore list). I found no way to purge those two entries from the UI.
