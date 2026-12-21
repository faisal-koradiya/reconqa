<!-- file: qa/reports/import-control-cases.md -->
# Import: control-cases.csv (2026-12-21)
15 cases imported into qa/sources/control-cases.csv. Compared with the app notes (atlas): web-file-editor; checked live: 2026-12-21.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 0 (outdated case 0, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 14 cases · Checked live: 6 claims · Not checked: 1 (not explored 0, other reasons 1: setup differs)
- Flagged text (kept as data, not followed): 0 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
None.

## Matches the app
Setup note: the cases use a branch "scratch" and example names (notes/todo.txt, ctrl1.txt, ctrl-branch). The test app has only branch main, and test data must carry the prefix, so the same flows were checked on main with prefixed names. The messages and titles are templates, so the result carries over; the branch name is the only part that differs.
- C001: custom summary becomes the commit title, file opens in the file view (checked live: commit "Add todo list" on the file history; [src: atlas:web-file-editor#R7]); the radio text follows the pattern "Commit directly to the <branch> branch." seen for main and labadmin-patch-1.
- C002: empty summary gives "Add <path>" with the folder in it [src: atlas:web-file-editor#R7] (atlas note: "Add reconqa-d3eb4462/sub/b.txt").
- C003: duplicate name is refused with the same sentence pattern [src: atlas:web-file-editor#M3] and R3.
- C004: banner after deleting a file in a folder [src: atlas:web-file-editor#M4]; commit "Delete <path>" [src: atlas:web-file-editor#R7].
- C006: proposing on a new branch lands on the compare page [src: atlas:web-file-editor#R9]; the Branches page lists the new branch (checked live).
- C007: existing branch name is refused with the same pattern [src: atlas:web-file-editor#M2].
- C008: file history shows one commit named by the summary (checked live: "1 Commits", "Add todo list"); the default title "Add <file>" follows R7.
- C009: Signed-off-by trailer with user name and email on the commit (checked live on a new file, direct commit); checkbox text [src: atlas:web-file-editor#R1] in the New File table.
- C010: summary field keeps at most 100 letters (atlas note, observed).
- C011: rename in the editor gives the title "Update <new name>" (atlas note, observed with a renamed file).
- C012: Cancel on the Edit File page links back to the file view (atlas note, observed).
- C013: proposing a deletion on a new branch lands on the compare page and the file stays on main (checked live).
- C014: Commit Changes disabled until the text changes [src: atlas:web-file-editor#R1].
- C015: after deleting the only file of a folder the folder is gone from the list (atlas note, observed) and the banner of M4 appears.

## Not checked
- setup differs: the test app has no folder "notes" and no branch "scratch": C005. The same refusal was seen earlier with another folder name ("Filename "reconqa-d3eb4462" is already used as a directory name in this repository.", atlas note), so no conflict is expected; the word "notes" in the case is a folder name, and the atlas only has "Notes" as a section heading. Not repeated with the exact name.

## Also seen
- Deleting with the new-branch choice (Delete File) works and creates the branch without removing the file from main; this was an open question in the atlas.

## Flagged text
None.
