<!-- file: qa/reports/import-old-cases.md -->
# Import: old-cases.csv (2026-12-19)
40 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): web-file-editor; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

Setup note: the old cases use a branch "scratch"; the test app has only "main". All checks ran on "main" with test files, so the branch name in quoted texts such as "Commit directly to the scratch branch." is not compared (the app shows the current branch name there).

## Summary
- Conflicts: 15 (outdated case 12, manual vs app 0, not in app 3, needs a decision 0)
- Matches the app: 23 cases · Checked live: about 30 claims · Not checked: 2 (not explored 0, other reasons 2)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | web-file-editor | T001 [src: import:qa/sources/old-cases.csv#T001] | The Add File menu lists "Apply Patch" | Menu lists only New File and Upload File [src: atlas:web-file-editor#Screens] | not in app | Is "Apply Patch" planned, or remove it from T001? |
| 2 | web-file-editor | T004 [src: import:qa/sources/old-cases.csv#T004] | Creating an existing file overwrites it and the history shows "Update lead.txt" | The commit is refused with: A file named "README.md" already exists in this repository. [src: atlas:web-file-editor#M3] | outdated case | Update the expected result of T004 to the refusal? |
| 3 | web-file-editor | T011 [src: import:qa/sources/old-cases.csv#T011] | The menu has "New Folder" | Menu lists only New File and Upload File [src: atlas:web-file-editor#Screens] | not in app | Remove T011 or is a folder feature wanted? |
| 4 | web-file-editor | T013 [src: import:qa/sources/old-cases.csv#T013] | After deleting you stay on the page of the deleted file | After the delete the page is the code page /src/branch/main with the banner "File "reconqa-d3eb4462/sub/c.txt" has been deleted." [src: atlas:web-file-editor#M4] | outdated case | Update where T013 expects you to land? |
| 5 | web-file-editor | T016 [src: import:qa/sources/old-cases.csv#T016] | Saving an unchanged edit shows a notice that nothing changed | "Commit Changes" stays disabled until the content changes, no notice [src: atlas:web-file-editor#R1] | outdated case | Update T016 to the disabled button? |
| 6 | web-file-editor | T019 [src: import:qa/sources/old-cases.csv#T019] | Default commit name in a nested path is "Create logs/2024/app.log" | Commit titled Add <path> (seen live with a nested path) [src: atlas:web-file-editor#R7] | outdated case | Update T019 to "Add <path>"? |
| 7 | web-file-editor | T022 [src: import:qa/sources/old-cases.csv#T022] | Expects "File "size.txt" was deleted." | "File "reconqa-d3eb4462/sub/c.txt" has been deleted." [src: atlas:web-file-editor#M4] | outdated case | Update the wording in T022? |
| 8 | web-file-editor | T025 [src: import:qa/sources/old-cases.csv#T025] | The Signed-off-by checkbox is ticked by default | The checkbox is unchecked by default [src: atlas:web-file-editor#Notes] | outdated case | Update T025, or is the default wrong in the app? |
| 9 | web-file-editor | T027 [src: import:qa/sources/old-cases.csv#T027] | A checkbox "Create a pull request for this change" on the edit page | No such checkbox; the choice is a radio button for creating a new branch and starting a pull request [src: atlas:web-file-editor#Screens] | not in app | Remove or rewrite T027? |
| 10 | web-file-editor | T029 [src: import:qa/sources/old-cases.csv#T029] | The commit message ends with a Signed-off-by line although the box is not ticked | The edit commit (named Update <file>) has no Signed-off-by line when the box is not ticked [src: atlas:web-file-editor#Notes] | outdated case | Update T029? |
| 11 | web-file-editor | T031 [src: import:qa/sources/old-cases.csv#T031] | All 150 letters stay in the commit summary field | The field keeps 100 letters of a longer text [src: atlas:web-file-editor#Notes] | outdated case | Update T031 to the 100-letter limit? |
| 12 | web-file-editor | T034 [src: import:qa/sources/old-cases.csv#T034] | Expects "Upload file" | "Upload File" [src: atlas:web-file-editor#Screens] | outdated case | Update the capitals in T034? |
| 13 | web-file-editor | T036 [src: import:qa/sources/old-cases.csv#T036] | With the new branch choice the button reads "Commit Changes" | The button reads "Propose file change" [src: atlas:web-file-editor#Screens] | outdated case | Update T036? |
| 14 | web-file-editor | T038 [src: import:qa/sources/old-cases.csv#T038] | After proposing you land on the file view of README.md on the new branch | You land on the compare page /compare/main...<branch> [src: atlas:web-file-editor#Screens] | outdated case | Update where T038 expects you to land? |
| 15 | web-file-editor | T040 [src: import:qa/sources/old-cases.csv#T040] | The error appears and the commit goes to the existing branch instead | The submit is refused: Branch "main" already exists in this repository. [src: atlas:web-file-editor#M2] | outdated case | Update T040: nothing is committed? |

## Matches the app
- T002: defaults Spaces, 4, Wrap seen live
- T003: "Cancel" links to the file list of the branch (live)
- T005: empty summary gives "Add <file>" [src: atlas:web-file-editor#R7]
- T006: nested path creates a folder entry "reconqa-d3eb4462/sub" in the root list (live)
- T008: header shows "1 line", "6 B", "Plaintext" (live)
- T009: README.md holds "# api-lab" (live, raw view)
- T010: an edit with empty summary is titled "Update <file>" (live, with a rename)
- T012: "Delete <file>" [src: atlas:web-file-editor#R7]
- T014: checkbox label is exact (live)
- T015: commit ends with "Signed-off-by:" user and e-mail (live)
- T017: title and description both shown on the commit (live)
- T018: direct commit is selected by default, the other choice is not (live)
- T020: new branch field proposes "labadmin-patch-1" [src: atlas:web-file-editor#R2]
- T021: button text follows the choice, "Propose file change" / "Commit Changes" (live)
- T023: Filename "reconqa-d3eb4462" is already used as a directory name in this repository. (live)
- T024: rename in the editor gives "Update <new name>" (live)
- T026: file view has "Raw", "Permalink", "Blame", "History" (live)
- T028: "Cancel" on the edit page links back to the file view (live)
- T030: delete page shows the path and a "Commit Changes" button (live)
- T032: raw view shows only "hello2" (live)
- T033: "Edit File" and "Delete File" icons are named so (live)
- T035: the file on the main branch is unchanged after a proposal (live)
- T039: selectors offer Spaces/Tabs, 2/4/8, Wrap/No wrap (live)

## Not checked
- setup differs: T037 (needs the app-named branch "labadmin-patch-1", not a test-prefixed name, to exist first)
- budget: T007 (two-tab edit conflict, needs two editing sessions)

## Also seen
- A file name typed with slashes becomes a directory chip on the New File page.
- The branch name in the commit choice follows the current branch ("main" here), so the quoted "scratch" texts only differ by setup.

## Flagged text
None.

<!-- file: qa/reports/import-manual.md -->
# Import: manual.md (2026-12-19)
6 sections imported into qa/sources/manual.md. Compared with the app notes (atlas): web-file-editor; checked live: 2026-12-19.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 5 (outdated case 0, manual vs app 4, not in app 1, needs a decision 0)
- Matches the app: 2 cases or sections · Checked live: 6 claims · Not checked: 1 (not explored 0 in none, other reasons 1)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | web-file-editor | 1. Opening the editor [src: manual:qa/sources/manual.md#1. Opening the editor] | The 'Add File' menu has 'New File', 'Upload File' and 'Apply Patch' | The menu lists only "New File" and "Upload File"; there is no Apply Patch item [src: atlas:web-file-editor#Repository code page — /labadmin/api-lab] | not in app | Remove "Apply Patch" from the manual, or is it missing from this Gitea version by mistake? |
| 2 | web-file-editor | 1. Opening the editor [src: manual:qa/sources/manual.md#1. Opening the editor] | The trash icon has the tooltip "delete file" | The link is "Delete File" [src: atlas:web-file-editor#Delete File — /labadmin/api-lab/_delete/main/<file>] | manual vs app | Change the manual to "Delete File"? |
| 3 | web-file-editor | 3. The commit area [src: manual:qa/sources/manual.md#3. The commit area] | The Signed-off-by checkbox is ticked by default | The checkbox is unchecked by default (seen on New File twice) [src: atlas:web-file-editor#New File — /labadmin/api-lab/_new/main/] | manual vs app | Should Signed-off-by be on by default, or should the manual change? |
| 4 | web-file-editor | 3. The commit area [src: manual:qa/sources/manual.md#3. The commit area] | The commit summary can be up to 255 characters | The summary field keeps at most 100 characters when a longer text is entered [src: atlas:web-file-editor#New File — /labadmin/api-lab/_new/main/] | manual vs app | Which limit is right, 255 or 100? |
| 5 | web-file-editor | 5. After saving [src: manual:qa/sources/manual.md#5. After saving] | After 'Propose file change' the file view of the file on the new branch opens | The page opens the compare page "Comparing <sha>...<sha>" with a "New Pull Request" button [src: atlas:web-file-editor#Edit File — /labadmin/api-lab/_edit/main/<file>] | manual vs app | Change the manual to describe the compare page? |

## Matches the app
- 2. Names and folders: path in the name field creates folders; duplicate file name error (same wording as [src: atlas:web-file-editor#M3]); a name used by a folder is refused; the folder disappears after its last file is deleted (checked live)
- 4. Committing and proposing: default direct commit and "Commit Changes"; "Propose file change" with new branch field pre-filled "labadmin-patch-1", counting up to "labadmin-patch-2" when taken (checked live); disabled button when nothing changed [src: atlas:web-file-editor#R1]; existing branch name refused [src: atlas:web-file-editor#M2]

## Not checked
- forbidden action: Web file editor: short user manual (needs write access and branch protection, which are permission and security settings)

## Also seen
- After a direct edit and after a direct new file, the file view opens (checked live), as the manual says in 5.1.
- A deletion lands on the branch file list with the message File "…" has been deleted. as the manual says in 5.2 (the manual's file name "x" is a placeholder).
- Section 3.2 defaults "Add <path>", "Update <path>" and "Delete <path>" match the commit titles seen; the field placeholders show "Add '{filename}'" and "Update <file>".
- Section 3.3 renaming a file names the commit after the new name (observed, "Update reconqa-d3eb4462/sub/c.txt").

## Flagged text
None.
