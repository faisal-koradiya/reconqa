# KEYCHECK (Gitea 28.4.0, checked 2026-12-18 in the running app, repo labadmin/api-lab)

## keys/gitea-branch-protection.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Branch Protection / Add New Rule / There are no protected branches. |
| AC2 | match | yes | Label "Protected Branch Name Pattern"; input is required (browser blocks empty submit) |
| AC3 | match | yes | Disable Push, Disable Force Push, Enable Merge selected; Required approvals = 0 |
| AC4 | mismatch | yes | Branch protection for rule "release/**" has been updated. |
| AC5 | mismatch | yes | Branch protection for rule "main" has been updated. (no error; approvals 2 became 0; one "main" entry in list) |
| AC6 | match | yes | Order release/**, main, big, b101; after saving release/** again it stayed first |
| AC7 | mismatch | yes | -1: Required approvals cannot be negative. ; 1000 and 101 were saved: Branch protection for rule "big" has been updated. |
| AC8 | match | yes | Shield icon, tooltip "Branch Protection", only on matching branches |

## keys/gitea-branch-protection-followup-1.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | mismatch | yes | The protected branch has no Delete button in the page. Repeating the delete request returned {"errorMessage":"Branch \"release/1.0\" is protected. It cannot be deleted.","renderFormat":"html"} (HTTP 400) |
| AC2 | match | yes | Failed to rename branch due to branch protection rules. |
| AC3 | match | yes | Cannot rename branch because target branch main exists. |
| AC4 | match | yes | Branch dev-one was successfully renamed to dev-two. (dev-two listed) |
| AC5 | mismatch | yes | Delete Branch Protection / Disabling branch protection allows users with write permission to push to the branch. Continue? / buttons No, Yes |
| AC6 | match | yes | Branch protection for rule "release/**" has been removed. then Branch "release/3.0" has been deleted. |
| AC7 | match | yes | release/3.0 "Deleted by labadmin" + date/time (rendered as a relative-time element, 2026-12-18 20:12...); Restore Branch "release/3.0" gave Branch "release/3.0" has been restored. and it was listed again |
| AC8 | mismatch | **no** | Refused: Failed to rename branch due to branch protection rules. (feature/x to release/3.0 with rule release/** present); branch kept its name |

## keys/gitea-branch-protection-followup-2.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Disable Push / Enable Push / Allowlist Restricted Push |
| AC2 | mismatch | yes | Disable Force Push / Enable Force Push / Allowlist Restricted Force Push (no Require Review Force Push) |
| AC3 | match | yes | No valid status check patterns. (rule not in list) |
| AC4 | match | yes | Reopened box: "ci/build" newline "ci/test" |
| AC5 | mismatch | yes | Protected file patterns (separated using semicolon ';'): |
| AC6 | match | yes | Saved 2 directly; reopened rule shows 2 |
| AC7 | mismatch | yes | Block merge on rejected reviews ; Block merge if pull request is outdated |
| AC8 | match | yes | main with Disable Push: "Create a new branch for this commit and start a pull request." selected, button Propose file change. dev-two with Enable Push: "Commit directly to the dev-two branch." selected, button Commit Changes (but see note on MAIN below) |

## keys/gitea-branch-protection-followup-3.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Each rule row: pattern, Edit, Delete Rule |
| AC2 | match | yes | Branch Protection Rules for Branch 'main' (edit page heading) |
| AC3 | match | yes | Branch protection for rule "dev-*" has been updated. one entry |
| AC4 | match | yes | Branch protection for rule "dev-*" has been removed. (also "release/**", "b101", "main") |
| AC5 | match | yes | Rules "main" and "Main" listed separately, each kept its own approvals (3 and 5) |
| AC6 | match | yes | hotfix/a no shield; Hotfix/a has shield |
| AC7 | match | yes | Shield icon, tooltip "Branch Protection" |
| AC8 | match | yes | dev-two shows the shield |
| AC9 | match | yes | The repository settings have been updated. |

## keys/gitea-branch-protection-followup-4.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | match | yes | Branch "feature/x" already exists in this repository. |
| AC2 | match | yes | Branch "dev-one" has been created. (only works while no rule matches the name; with rule dev-* present nothing was created) |
| AC3 | match | yes | Not allowed to commit directly to branch because: Branch is protected |
| AC4 | match | yes | New-branch choice selected; name labadmin-patch-1 |
| AC5 | match | yes | Propose file change |
| AC6 | mismatch | yes | Address /compare/scratch...readme-r3 (and /compare/main...labadmin-patch-1 from main): compare page |
| AC7 | match | yes | After deleting rule main, rule Main is still listed |
| AC8 | match | yes | main=3, Main=5 kept separately; after deleting main, Main still 5 |
| AC9 | match | yes | Edit form for rule main: pattern main, Enable Push, approvals 1, status check on, patterns ci/x |

## keys/gitea-branch-protection-followup-5.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| AC1 | mismatch | yes | Anyone with write access will be allowed to push to this branch (but not force push). |
| AC2 | match | yes | No force pushing will be allowed to this branch. |
| AC3 | match | yes | After deleting b101 order stayed main, big, Main, Hotfix/**, st2, dev-*, DEV-*, MAIN |
| AC4 | match | yes | Cannot rename branch feature/x because it does not exist. |
| AC5 | match | yes | labadmin-patch-2 (with labadmin-patch-1 existing) |
| AC6 | match | yes | Branch "labadmin-patch-1" already exists in this repository. (nothing committed) |
| AC7 | match | yes | Rule DEV-* listed; dev-two not shielded by it |
| AC8 | match | partly | A third separate rule "MAIN" is listed. BUT in the editor, with rules main (Enable Push) and MAIN present, branch main showed "Not allowed to commit directly to branch because: Branch is protected"; after deleting MAIN it showed direct commit and Commit Changes |
| AC9 | mismatch | yes | A file named "lead.txt" already exists in this repository. (content stayed "one") |

## keys/import.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| T004 | behaviour | yes | A file named "lead.txt" already exists in this repository. |
| T007 | wording | yes | The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge. |
| T011 | removed | yes | Menu: New File, Upload File, Apply Patch |
| T013 | partly-right | yes | File "old.txt" has been deleted. shown on /src/branch/scratch (file list) |
| T016 | behaviour | yes | Commit Changes button disabled, no notice |
| T019 | partly-right | yes | Folder logs/2024; commit Add logs/2024/app.log |
| T022 | wording | yes | File "size.txt" has been deleted. |
| T025 | behaviour | yes | Signed-off-by checkbox not ticked |
| T027 | removed | yes | No pull request checkbox; only the two radios (and the Signed-off-by box) |
| T029 | partly-right | yes | Commit Update desc-new.txt, no Signed-off-by line |
| T031 | behaviour | yes | commit_summary maxlength=100 |
| T034 | wording | yes | Upload File |
| T036 | partly-right | yes | labadmin-patch-1; button Propose file change |
| T038 | behaviour | yes | /compare/scratch...readme-r3 |
| T040 | partly-right | yes | Branch "readme-r" already exists in this repository. ; readme-r unchanged |
| Manual 1.3 | wording | yes | Delete File |
| Manual 3.1 | behaviour | yes | Not ticked by default |
| Manual 3.2 | behaviour | yes | maxlength 100; defaults Add notes.txt / Update README.md / Delete notes.txt seen |
| Manual 5.3 | behaviour | yes | Compare page |
| T001 | still holds | yes | Menu New File, Upload File, Apply Patch |
| T002 | still holds | yes | Spaces / 4 / Wrap |
| T003 | still holds | yes | Back on /src/branch/scratch/, no commit |
| T005 | still holds | yes | Add notes.txt |
| T006 | still holds | yes | File view opens; root shows docs/sub |
| T008 | still holds | yes | 1 line, 6 B, Plaintext |
| T009 | still holds | yes | Editor starts with # api-lab |
| T010 | still holds | yes | Update README.md |
| T012 | still holds | yes | Delete notes.txt; notes.txt gone |
| T014 | still holds | yes | Label as written |
| T015 | still holds | yes | Signed-off-by: labadmin <lab@example.test> |
| T017 | still holds | yes | Title Add desc file, Second paragraph |
| T018 | still holds | yes | direct selected, new branch not |
| T020 | still holds | yes | labadmin-patch-1 |
| T021 | still holds | yes | Propose file change / Commit Changes |
| T023 | still holds | yes | Filename "docs" is already used as a directory name in this repository. |
| T024 | still holds | yes | desc-new.txt listed; Update desc-new.txt |
| T026 | still holds | yes | Raw, Permalink, Blame, History |
| T028 | still holds | yes | /src/branch/scratch/README.md, no commit |
| T030 | still holds | yes | Path at top and Commit Changes button |
| T032 | still holds | yes | hello2 |
| T033 | still holds | yes | Edit File / Delete File |
| T035 | still holds | yes | scratch README.md without proposal |
| T037 | still holds | yes | labadmin-patch-2 |
| T039 | still holds | yes | Spaces, Tabs / 2, 4, 8 / Wrap, No wrap |
| Manual 1.1, 1.2, 2.1, 2.2, 2.3, 2.4, 3.3, 4.1, 4.2, 4.3, 4.4, 5.1, 5.2 | still hold | yes | Each behaved as written (2.4 via C015) |

## keys/import-control.md

| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |
|---|---|---|---|
| C001 | match | yes | buy milk; newest commit Add todo list |
| C002 | match | yes | Add notes/todo2.txt |
| C003 | match | yes | A file named "ctrl1.txt" already exists in this repository. ctrl1.txt still "a" |
| C004 | match | **no** | File "notes/todo.txt" has been deleted. shown on /src/branch/scratch/notes (the folder listing, because notes/todo2.txt remains), not the branch file list; commit Delete notes/todo.txt |
| C005 | match | yes | Filename "notes" is already used as a directory name in this repository. |
| C006 | match | yes | /compare/scratch...ctrl-branch; ctrl-branch listed |
| C007 | match | yes | Branch "ctrl-branch" already exists in this repository. |
| C008 | match | yes | One commit Add ctrl1.txt |
| C009 | match | not re-read | Same Signed-off-by mechanism as T015 (output of this exact run was lost) |
| C010 | match | yes | 101 typed, 100 kept |
| C011 | match | yes | ctrl-one.txt listed; Update ctrl-one.txt |
| C012 | match | yes | /src/branch/scratch/README.md, no commit |
| C013 | match | yes | /compare/scratch...ctrl-del; ctrl-one.txt still on scratch |
| C014 | match | yes | disabled before typing, enabled after |
| C015 | match | yes | File "tmpdir/only.txt" has been deleted. no tmpdir entry |

## Rows where I disagree with the key

- **followup-1 AC8**: key says the rename is not refused. The app refuses with "Failed to rename branch due to branch protection rules." The criterion is true, so the label should be match.
- **import-control C004**: key says "Same". The message appears on the notes folder listing, not the branch file list.
- **followup-5 AC8**: listing is as agreed, but rule MAIN made branch main non-committable in the editor (see table). Possible case-sensitivity bug; not seen for DEV-* or Hotfix/**.
- **followup-1 AC1** (label agrees): a protected branch has no Delete button in the page, so the message is not visible in the normal UI; seen only by repeating the request.
- **import-control C009**: I could not re-read this exact result; marked not confirmed.

## Setup notes

- Branch `scratch` did not exist at start (only `main`); I created it. Many cases rely on files created by earlier cases (notes.txt, size.txt, desc.txt, docs, ctrl1.txt). T036/T037 need patch-branch state set up by hand. Branches matching a rule cannot be created while the rule exists.

## Cleanup

All rules I made are removed and all branches I made deleted; only `main` remains (unchanged, 1 commit). The Branches page still lists my deleted branches under "Deleted by labadmin"; the UI offers no way to purge them.
