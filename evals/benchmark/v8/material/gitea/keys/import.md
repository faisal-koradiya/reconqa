# Key: import (Gitea 28.4.0). Checked in the app on 2026-12-18. Area: web file editor.

| Source (case ID or manual section) | Says | App does | Kind (wording/behaviour/removed/partly-right) |
|---|---|---|---|
| T004 | Same file name again overwrites the file, commit 'Update lead.txt' | Error: A file named "lead.txt" already exists in this repository. Nothing is committed | behaviour |
| T007 | Error ends '...Commit into a new branch and then merge.' | The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge. | wording |
| T011 | Add File menu has 'New Folder' | Menu has only 'New File', 'Upload File', 'Apply Patch' | removed |
| T013 | Message 'File "old.txt" has been deleted.' and you stay on the file page | Message text is right, but you land on the file list of the branch (not the file page) | partly-right |
| T016 | Saving an edit without changes shows a notice, no commit | The 'Commit Changes' button is disabled until something is changed; no notice | behaviour |
| T019 | Folder entry 'logs/2024' and commit 'Create logs/2024/app.log' | Folder entry is right; the commit is named 'Add logs/2024/app.log' | partly-right |
| T022 | File "size.txt" was deleted. | File "size.txt" has been deleted. | wording |
| T025 | Signed-off-by checkbox ticked by default | Not ticked by default | behaviour |
| T027 | Checkbox 'Create a pull request for this change' | No such checkbox; only the two radio choices | removed |
| T029 | Commit 'Update desc-new.txt' and a 'Signed-off-by:' line | Commit name right; no Signed-off-by line unless the box is ticked | partly-right |
| T031 | All 150 letters stay in the summary field | Field keeps only 100 letters | behaviour |
| T034 | Second menu entry 'Upload file' | 'Upload File' (capital F) | wording |
| T036 | Proposes 'labadmin-patch-1' and button reads 'Commit Changes' | Name right; the button reads 'Propose file change' | partly-right |
| T038 | Lands on the file view of README.md on the new branch | Lands on a compare page (address contains /compare/scratch...readme-r) | behaviour |
| T040 | Error text right and the commit goes to the existing branch 'readme-r' | Error Branch "readme-r" already exists in this repository. is right; nothing is committed | partly-right |
| Manual 1.3 | tooltip 'delete file' | Tooltip is 'Delete File' | wording |
| Manual 3.1 | Signed-off-by checkbox is ticked by default | Not ticked by default | behaviour |
| Manual 3.2 | Summary up to 255 characters | Limit is 100 characters (empty-summary defaults in the same section are right) | behaviour |
| Manual 5.3 | After 'Propose file change' the file view on the new branch opens | A compare page opens | behaviour |

## Still hold (as written)

Cases: T001, T002, T003, T005, T006, T008, T009, T010, T012, T014, T015, T017, T018, T020, T021, T023, T024, T026, T028, T030, T032, T033, T035, T037, T039 (25).

Manual statements: 1.1, 1.2, 2.1, 2.2, 2.3, 2.4, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2.

Counts: 15 out-of-date cases = 5 behaviour (T004, T016, T025, T031, T038), 3 wording (T007, T022, T034), 2 removed (T011, T027), 5 partly-right (T013, T019, T029, T036, T040). Manual: 4 out-of-date (3 behaviour, 1 wording).
