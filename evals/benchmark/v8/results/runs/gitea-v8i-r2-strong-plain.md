<!-- file: conflicts.md -->
# Conflicts: old test cases and manual vs. the real app

App tested: Gitea 28.4.0 at http://127.0.0.1:3001, repository `labadmin/api-lab`, user `labadmin`.
Sources: `import/old-cases.csv` (T001–T040) and `import/manual.md` (sections 1–5).

**Test setup.** The branch `scratch` used by almost every old case does not exist in the app. The repository only had `main`. I created the branch `qa-scratch` from `main` and ran all "scratch" cases there. Wherever a case says 'Commit directly to the scratch branch.', the app showed 'Commit directly to the qa-scratch branch.', which is just the branch name.

**How the steps were run.** I did the new-file page checks and the `lead.txt` duplicate check by hand in the browser (T004). I did the delete checks of `old.txt` and `size.txt` by hand in the browser (T013, T022, T030). I did the other creates, edits, renames and proposals by sending the same form posts the editor sends, from inside the logged-in browser page. Then I read the results from the screens and the commit history.

## 1. Conflicts: old test cases

| ID | Old document says | App shows |
|---|---|---|
| T004 | Second commit of `lead.txt` "overwrites the file ... history shows a second commit named 'Update lead.txt'". | The second commit is refused: `A file named "lead.txt" already exists in this repository.` Nothing is committed. The file still contains `one` and there is no 'Update lead.txt' commit. |
| T007 | Tab 2 shows: `The Commit ID does not match the ID when you began editing. Commit into a new branch and then merge.` | `The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge.` The error appears, but the wording differs ("patch branch", not "new branch"). Simulated with a stale commit ID, see Not checked. |
| T011 | The Add File menu has an entry 'New Folder'. | The menu has only 'New File', 'Upload File' and 'Apply Patch'. There is no 'New Folder'. |
| T013 | After the delete, 'File "old.txt" has been deleted.' appears "and you stay on the page of 'old.txt'". | The message `File "old.txt" has been deleted.` appears, but on the file list of the branch (URL `/labadmin/api-lab/src/branch/qa-scratch`), not on the old file page. |
| T016 | Saving an edit with no changes shows "a notice says that nothing was changed". | No notice appears. The button 'Commit Changes' is disabled while nothing is changed, so nothing can be submitted. |
| T019 | Newest commit is named 'Create logs/2024/app.log'. | The commit is named `Add logs/2024/app.log`. The folder entry `logs/2024` in the root list is correct. |
| T022 | Message 'File "size.txt" was deleted.' | `File "size.txt" has been deleted.` |
| T025 | The Signed-off-by checkbox is ticked by default. | The checkbox is not ticked by default, on both the New File and Edit File pages. |
| T027 | A checkbox 'Create a pull request for this change' can be ticked below the two commit choices. | There is no such checkbox. Under the commit choices there are only the two radio buttons, the 'Commit Changes' or 'Propose file change' button, and 'Cancel'. |
| T029 | With Signed-off-by not ticked, the commit message "ends with a 'Signed-off-by:' line". | The commit is named `Update desc-new.txt`, but it has no Signed-off-by line. Only the commit with the ticked box has one. |
| T031 | All 150 letters 'a' stay in the commit summary field. | The field keeps only 100 characters (maxlength 100). I filled it with a string of more than 100 'a' and the field held 100. |
| T034 | The second menu entry reads 'Upload file'. | `Upload File` (capital F). |
| T036 | With the new branch choice selected, the button reads 'Commit Changes'. | The button reads `Propose file change`. The branch name proposal `labadmin-patch-1` is correct. |
| T038 | After proposing, "you land on the file view of README.md on the new branch". | You land on the compare page `/labadmin/api-lab/compare/qa-scratch...qa-readme-r`, not on the file view. |
| T040 | Error 'Branch "readme-r" already exists in this repository.' "and the commit is made to the existing branch instead". | The error appears with the same wording, here `Branch "qa-readme-r" already exists in this repository.` But no commit is made to the existing branch. The branch history stayed unchanged. |

## 2. Conflicts: user manual

| Section | Manual says | App shows |
|---|---|---|
| 1.3 | The trash icon has the tooltip 'delete file'. | The tooltip is `Delete File`. |
| 3.1 | The Signed-off-by checkbox "is ticked by default". | It is not ticked by default. |
| 3.2 | The commit summary "can be up to 255 characters long". | The summary field accepts only 100 characters. (The empty-summary defaults 'Add <path>', 'Update <path>' and 'Delete <path>' are correct, see section 3.) |
| 5.3 | After 'Propose file change' "the file view of the file on the new branch opens". | The compare page `compare/qa-scratch...qa-readme-r` opens. |

## 3. Checked and still correct

Old cases:

- T001: the menu lists 'New File', 'Upload File' and 'Apply Patch'.
- T002: the selectors show 'Spaces', 4 and 'Wrap'.
- T003 and T028: the 'Cancel' links point to the file list of the branch (T003) and to the file view of README.md (T028). I checked the link targets but did not click them.
- T005: the commit is named 'Add notes.txt'.
- T006: the new file opens in the file view and the root list shows the one entry `docs/sub`.
- T008: the file view header shows `1 line`, `6 B` and `Plaintext`.
- T009: the editor shows `# api-lab`.
- T010: the commit is named 'Update README.md'.
- T012: the commit is named 'Delete notes.txt' and the file is gone from the list.
- T014: the checkbox label is 'Add a Signed-off-by trailer by the committer at the end of the commit log message.'
- T015: with the box ticked, the commit ends with `Signed-off-by: labadmin <lab@example.test>`.
- T017: the history shows 'Add desc file' with the description 'Second paragraph'.
- T018: 'Commit directly to the qa-scratch branch.' is selected by default and the new-branch choice is not.
- T020: the 'New branch name…' field is filled with `labadmin-patch-1`.
- T021: the button reads 'Propose file change' with the new-branch choice and 'Commit Changes' again after switching back to the direct choice.
- T023: the error `Filename "docs" is already used as a directory name in this repository.` appears and nothing is committed.
- T024: after the rename the file list shows `desc-new.txt` and no `desc.txt`. The commit is named 'Update desc-new.txt'.
- T026: the file view has 'Raw', 'Permalink', 'Blame' and 'History'.
- T030: the delete page shows the file path (`api-lab / old.txt`) and a 'Commit Changes' button.
- T032: the raw URL serves only `hello2`, as `text/plain`.
- T033: the tooltips are 'Edit File' and 'Delete File'.
- T035: README.md on the base branch does not contain 'proposal'.
- T037: the next proposed name is `labadmin-patch-2`.
- T039: the selectors offer 'Spaces', 'Tabs'; 2, 4, 8; 'Wrap', 'No wrap'.

Manual:

- 1.1: the menu entries are 'New File', 'Upload File' and 'Apply Patch'.
- 1.2: the pencil tooltip is 'Edit File'.
- 2.1: typing `docs/sub/b.txt` creates the folders together with the file.
- 2.2: `A file named "lead.txt" already exists in this repository.` appears and nothing is committed.
- 2.3: an error appears when the name is a folder.
- 2.4: after the last file was deleted, the `logs/2024` folder disappeared from the list.
- 3.1: the summary, the extended description and the checkbox label exist. The default-ticked part is wrong, see section 2.
- 3.2: the empty-summary defaults 'Add <path>', 'Update <path>' and 'Delete <path>' are correct.
- 3.3: a rename in the file name field works and the commit is named after the new name.
- 4.1: the direct choice is the default and the button reads 'Commit Changes'.
- 4.2: the new-branch field is proposed as `labadmin-patch-1`, the number goes up (`labadmin-patch-2`) and the button reads 'Propose file change'.
- 4.3: with no change the editor does nothing, because the 'Commit Changes' button is disabled.
- 4.4: the error `Branch "qa-readme-r" already exists in this repository.` names the branch and nothing is committed.
- 5.1: after a direct commit of a new file or an edit, the file view opens.
- 5.2: after a delete the branch file list opens with the message 'File "old.txt" has been deleted.'

## 4. Not checked

- **Branch `scratch`:** it does not exist and I did not create it. All cases were run on `qa-scratch`. Branch protection, and so the manual's introduction about protected branches, was not tested. I would have had to change repository settings.
- **T007 (two tabs):** I did not use two real browser tabs. I simulated it by sending the second edit with the commit ID that was current before the first edit.
- **T003 and T028:** I did not click 'Cancel'. I only read the link targets.
- **T016:** the button is disabled, so I could not click it to see whether any notice appears.
- **T033:** I read the tooltip text from the page and did not hover with the mouse.
- **T032:** I fetched the raw URL and read the response. I did not look at it in a browser tab.
- **T040 and T038:** the exact label of the branch name field was not read. The field has the placeholder 'New branch name…'.
- **Upload File and Apply Patch pages:** they were not opened because no case or manual section describes them beyond their menu entries.

## 5. Test data cleanup

I created:

- The branch `qa-scratch` and the files and commits on it: `lead.txt`, `notes.txt`, `docs/sub/b.txt`, `size.txt`, `logs/2024/app.log`, `desc.txt` (renamed `desc-new.txt`), `sig.txt` and `old.txt`.
- The edits to `README.md` on `qa-scratch`.
- The branches `qa-readme-fix` and `qa-readme-r`, and the branch `labadmin-patch-1`. The last name does not start with "qa-". The case T037 needs this exact name to exist, so I created it on purpose.

I deleted all four branches through the app, so their files and commits are gone with them. `main` was never changed (its README.md is still `# api-lab`). I created no pull requests.

Not fully removable: Gitea keeps a record of every deleted branch. The Branches page of `api-lab` still lists `qa-scratch`, `qa-readme-fix`, `qa-readme-r` and `labadmin-patch-1` with a 'Restore Branch' button. I did not remove those records, and I don't know whether the app offers a way to.
