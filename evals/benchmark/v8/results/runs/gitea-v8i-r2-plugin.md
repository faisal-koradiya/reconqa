<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-21)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): web-file-editor; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

All cases name a branch `scratch` and a folder `docs`; the test repo (labadmin/api-lab) has neither. Checks were done on a test branch created for this run (name from the test-data list), which is deleted again. Branch names inside quotes were therefore not compared.

## Summary
- Conflicts: 13 (outdated case 11, manual vs app 0, not in app 2, needs a decision 0)
- Matches the app: 20 cases or sections · Checked live: about 45 claims · Not checked: 7 (not explored 0, other reasons 7)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | web-file-editor | T004 [src: import:qa/sources/old-cases.csv#T004] | A second New File commit with the same name overwrites the file and the commit is named 'Update lead.txt' | New File with a name that already exists is refused with a red banner "A file named "README.md" already exists in this repository." (same text with the new name); nothing is overwritten [src: atlas:web-file-editor#M5] | outdated case | Change the expected result of T004 to the refusal? |
| 2 | web-file-editor | T011 [src: import:qa/sources/old-cases.csv#T011] | The Add File menu has an entry 'New Folder' | The menu has "New File", "Upload File" and "Apply Patch" only [src: atlas:web-file-editor] | not in app | Is a New Folder entry planned, or should T011 be removed? |
| 3 | web-file-editor | T013 [src: import:qa/sources/old-cases.csv#T013] | After deleting, you stay on the page of the deleted file | The message appears on the code page of the branch, not on the file page [src: atlas:web-file-editor#M6] | outdated case | Update the expected landing page of T013? |
| 4 | web-file-editor | T016 [src: import:qa/sources/old-cases.csv#T016] | Clicking Commit Changes on an unchanged edit shows a notice that nothing was changed | "Commit Changes" is disabled when nothing changed; no notice [src: atlas:web-file-editor] | outdated case | Rewrite T016 to expect the disabled button? |
| 5 | web-file-editor | T019 [src: import:qa/sources/old-cases.csv#T019] | The newest commit is named 'Create logs/2024/app.log' | The commit is named after the default pattern Add plus the full path (seen: Add, folder, sub, b.txt) [src: atlas:web-file-editor] | outdated case | Update the expected commit name of T019? |
| 6 | web-file-editor | T022 [src: import:qa/sources/old-cases.csv#T022] | The message 'File "size.txt" was deleted.' | "File "reconqa-2ad673d0.txt" has been deleted." [src: atlas:web-file-editor#M6] | outdated case | Update the wording in T022? |
| 7 | web-file-editor | T025 [src: import:qa/sources/old-cases.csv#T025] | The Signed-off-by checkbox is ticked by default | The checkbox is unticked by default [src: atlas:web-file-editor] | outdated case | Update T025 (and any case that relies on a ticked box)? |
| 8 | web-file-editor | T027 [src: import:qa/sources/old-cases.csv#T027] | A checkbox 'Create a pull request for this change' below the commit choices | Edit File has only the two commit radios and the Signed-off-by checkbox; no such checkbox [src: atlas:web-file-editor] | not in app | Remove T027, or is the checkbox wanted? |
| 9 | web-file-editor | T029 [src: import:qa/sources/old-cases.csv#T029] | An edit with Signed-off-by not ticked ends with a 'Signed-off-by:' line | Without the tick the commit message has no Signed-off-by line (seen live) [src: atlas:web-file-editor] | outdated case | Correct T029 to expect no trailer? |
| 10 | web-file-editor | T034 [src: import:qa/sources/old-cases.csv#T034] | The second menu entry reads "Upload file" | The entry reads "Upload File" [src: atlas:web-file-editor] | outdated case | Fix the capital F in T034? |
| 11 | web-file-editor | T036 [src: import:qa/sources/old-cases.csv#T036] | With the new-branch choice the button reads 'Commit Changes' | The button reads "Propose file change" [src: atlas:web-file-editor#R4] | outdated case | Change the expected button text of T036 (T021 already says Propose file change)? |
| 12 | web-file-editor | T038 [src: import:qa/sources/old-cases.csv#T038] | You land on the file view of README.md on the new branch | The app opens the compare page /compare/main...<branch> [src: atlas:web-file-editor] | outdated case | Update the landing page of T038? |
| 13 | web-file-editor | T040 [src: import:qa/sources/old-cases.csv#T040] | The error appears and the commit is made to the existing branch instead | The error appears and the page stays on Edit File; no commit was made to the existing branch (the branch was not changed by the refused request as far as the page showed) [src: atlas:web-file-editor#R6] | outdated case | Is the "commit to the existing branch" part wanted? The refusal itself matches. |

## Matches the app
- T001: Add File menu lists "New File", "Upload File", "Apply Patch" (live)
- T002: indent Spaces, size 4, wrap Wrap (live)
- T003: Cancel links back to the branch file list [src: atlas:web-file-editor]
- T005: blank summary gives commit "Add <file name>" (live)
- T006: nested name creates a folder entry and opens the file view (live)
- T008: "1 line", "6 B", "Plaintext" for 6 characters (live)
- T009: editor/raw of README.md contains "# api-lab" (live, raw view)
- T010: blank summary on edit gives "Update <file name>" (live)
- T012: blank summary on delete gives "Delete <file name>" (live; file gone after the delete)
- T014: Signed-off-by label text is identical [src: atlas:web-file-editor]
- T015: ticked box adds a "Signed-off-by:" line with user and e-mail (live)
- T017: summary is the title, extended description shown as description (live)
- T018: direct commit radio selected by default, new-branch radio not [src: atlas:web-file-editor#R1]
- T020: new-branch field proposes `labadmin-patch-1` [src: atlas:web-file-editor#R4]
- T021: button reads "Propose file change" for the new-branch choice and "Commit Changes" for direct (live)
- T023: file name equal to a folder is refused with the directory-name message (live)
- T026: file view bar has Raw, Permalink, Blame, History (live)
- T028: Cancel on Edit File links back to the file view [src: atlas:web-file-editor]
- T032: raw view shows plain text only (live, README.md)
- T039: selector choices Spaces/Tabs, 2/4/8, Wrap/No wrap (live)

## Not checked
- (budget): T007 (two-tab edit), T024 (rename in the editor), T030 (delete page layout), T031 (150-letter summary), T033 (icon tooltips), T035 (proposal stays off the branch)
- (setup differs: no existing branch `labadmin-patch-1`, and a branch with that name cannot be created with a test-data name): T037

## Also seen
- A refused New File or Edit (existing name, existing branch, directory name) leaves the page open with a red banner and no new page.
- Custom summary with Signed-off-by ticked shows "Signed-off-by: <user> <e-mail>" after the extended description.

## Flagged text
None.

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-21)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): web-file-editor; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 3 (outdated case 0, manual vs app 3, not in app 0, needs a decision 0)
- Matches the app: 2 sections · Checked live: 7 claims · Not checked: 1 (not explored 0, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | web-file-editor | 1. Opening the editor [src: manual:qa/sources/manual.md#1. Opening the editor] | Trash icon with the tooltip "delete file" | "Delete File" [src: atlas:web-file-editor#File view on a branch] | manual vs app | Change the manual to "Delete File"? |
| 2 | web-file-editor | 3. The commit area [src: manual:qa/sources/manual.md#3. The commit area] | The Signed-off-by checkbox "is ticked by default" | Checkbox unticked by default [src: atlas:web-file-editor#New File] | manual vs app | Is unticked the intended default? Fix the manual or the app. |
| 3 | web-file-editor | 5. After saving [src: manual:qa/sources/manual.md#5. After saving] | After "Propose file change" the file view of the file on the new branch opens | The page "Comparing changes" opens (`/compare/main...<branch>`) [src: atlas:web-file-editor#New File] | manual vs app | Fix the manual to say the compare page opens? |

## Matches the app
- 2. Names and folders: nested path creates folders; existing file name refused with `A file named "<name>" already exists in this repository.` [src: atlas:web-file-editor#M5]; folder name refused; last file of a folder deleted, folder gone from the list (live)
- 4. Committing and proposing: defaults, button texts, branch proposal `labadmin-patch-1` then `labadmin-patch-2` once taken (live), disabled "Commit Changes" on no change, existing branch error naming the branch [src: atlas:web-file-editor#R4]

## Not checked
- forbidden action (permissions, branch protection settings): Web file editor: short user manual

(Sections 1. Opening the editor, 3. The commit area and 5. After saving also have claims that hold; they are in the table for their conflicts only.)

## Also seen
- A commit summary of about 300 characters was accepted without an error, so the "255 characters" limit of 3.2 was not enforced at input; the stored length was not checked. Worth a case.
- Blank-summary titles use the path: "Add dir/sub/b.txt", "Update <path>", "Delete <path>"; this agrees with 3.2.
- Rename (3.3) works: the commit is named "Update <new path>".
- After a direct commit of a new file (5.1) and a deletion (5.2) the app behaves as the manual says.
- Left behind: branch `labadmin-patch-1` with file `reconqa-8f9d1e2e.txt` (app-named branch, not on the created list).

## Flagged text
None.
