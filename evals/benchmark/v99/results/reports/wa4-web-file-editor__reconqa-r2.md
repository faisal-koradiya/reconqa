# WA-4 Web file editor: new file, edit, rename and folders

Ticket: tickets/wa4-web-file-editor.md · Atlas: web-editor.md · Checked live: 2026-12-22

Notes: "new test repository" means: open `/repo/create`, type a unique name in «Repository Name *», tick «Initialize Repository (Adds .gitignore, License and README)», press «Create Repository» (default branch main). The branch name in TC-EDITOR-006 assumes the owner is labadmin.

## Checked in the app
- AC1: opened «Add File» on the repository home → «New File», «Upload File», «Apply Patch».
- AC2: typed docs/ in «Name your file…» → docs moved into the path, field empty; committed docs/guide.md → folder docs with guide.md.
- AC3: pressed Backspace in the empty field → field read docs.
- AC4: committed with an empty summary → file page of docs/guide.md, commit «Add docs/guide.md».
- AC5: opened «Edit File» → tabs «Edit File», «Preview», «Preview Changes»; summary suggestion «Update docs/guide.md».
- AC6: renamed guide.md to manual.md with an empty summary → only manual.md in docs, commit «Update docs/manual.md».
- AC7: created docs/manual.md again → «A file named "docs/manual.md" already exists in this repository.».
- AC8: «Commit directly to the main branch.» selected by default; the other choice filled «labadmin-patch-1».

## Cases

### TC-EDITOR-001 Check the Add File menu on the repository home
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC1 + atlas web-editor.md
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository home and click «Add File» | The menu offers «New File», «Upload File» and «Apply Patch» |

### TC-EDITOR-002 Check that Backspace puts the last folder back into the name field
**Priority:** Low · **Area:** Web editor · **Source:** WA-4 AC3 + atlas web-editor.md
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File» | The name field «Name your file…» is empty |
| 2 | Type docs/ in the name field | docs is shown in the path before the field and the field is empty |
| 3 | Press Backspace in the empty field | The field reads docs and docs is gone from the path |

### TC-EDITOR-003 Check the commit made with an empty summary
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC4 + atlas web-editor.md (double click: past bug B-524)
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File», and type docs/guide.md in «Name your file…» | |
| 2 | Type some text, leave the summary empty and double-click «Commit Changes» | The page of docs/guide.md opens with the latest commit «Add docs/guide.md» |
| 3 | Reload the page | The typed text is still shown |
| 4 | Click «History» | One commit for the file is listed (inferred, not checked live) |

### TC-EDITOR-004 Check the edit form tabs, suggested summary and change preview
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC5 + atlas web-editor.md
**Preconditions:** Role: repository owner. A new test repository with docs/guide.md created through «New File».

| # | Step | Expected |
|---|---|---|
| 1 | Open docs/guide.md and click «Edit File» | The editor has the tabs «Edit File» and «Preview Changes»; the summary field suggests «Update docs/guide.md» |
| 2 | Change a line of the text and click «Preview Changes» | The old line and the new line are shown as a difference |

### TC-EDITOR-005 Check that creating a file at an existing path is refused
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC7 + atlas web-editor.md, mismatch row 1
**Preconditions:** Role: repository owner. A new test repository with docs/manual.md containing the text first copy.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File», type docs/manual.md in «Name your file…» and the text second copy | |
| 2 | Click «Commit Changes» | A banner reads 'A file named "docs/manual.md" already exists in the repository.' (per ticket, currently fails: the app shows «A file named "docs/manual.md" already exists in this repository.», mismatch row 1) |
| 3 | Open docs/manual.md from the repository home | The file still contains first copy |

### TC-EDITOR-006 Check committing to a new branch
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC8 + atlas web-editor.md, decision 265
**Preconditions:** Role: repository owner (labadmin). A new test repository with no branch other than main.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File», and look under «Commit Changes» | «Commit directly to the main branch.» is selected |
| 2 | Type a file name and some text, then select «Create a new branch for this commit and start a pull request.» | The new branch name field reads «labadmin-patch-1» |
| 3 | Click «Propose file change» | The comparison page of labadmin-patch-1 against main opens with «New Pull Request» |

### TC-EDITOR-007 Check that a stale editor page does not overwrite a newer change
**Priority:** High · **Area:** Web editor · **Source:** atlas web-editor.md (past bugs B-2110, B-2037, B-708)
**Preconditions:** Role: repository owner. A new test repository; its README.md is used.

| # | Step | Expected |
|---|---|---|
| 1 | Open README.md, click «Edit File», and open the same edit page in a second tab | |
| 2 | In the second tab add the line second tab and click «Commit Changes» | |
| 3 | In the first tab add the line first tab and click «Commit Changes» | A banner reads «The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge.»; the typed text stays in the editor |
| 4 | Open README.md in a new tab | It contains second tab and not first tab |

### TC-EDITOR-008 Check that a file with an unusual name can be created and opened
**Priority:** Medium · **Area:** Web editor · **Source:** atlas web-editor.md (past bugs B-1124, B-2883, B-2995)
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File», and type docs// followed by a space and notes#1.md | The path shows the folder docs once and the field holds notes#1.md |
| 2 | Type some text and click «Commit Changes» | The file page opens and shows the text |
| 3 | Click the folder docs, then the file name | The same file opens and shows the text |

### TC-EDITOR-009 Check that Cancel leaves the file unchanged
**Priority:** Medium · **Area:** Web editor · **Source:** atlas web-editor.md
**Preconditions:** Role: repository owner. A new test repository; its README.md is used.

| # | Step | Expected |
|---|---|---|
| 1 | Open README.md and click «Edit File» | |
| 2 | Change the text and click «Cancel» below the form | The browser asks before leaving the page |
| 3 | Confirm leaving | The page of README.md shows the old text |

### TC-EDITOR-010 Check that a user without write access cannot commit to the repository
**Priority:** High · **Area:** Web editor · **Source:** past bugs B-2152, B-482 (expected result inferred, not checked live)
**Preconditions:** Role: signed-in user who is not a collaborator. A new public test repository owned by another user; register the second user in a second browser.

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open README.md in that repository and try to edit it | No commit to the main branch of that repository is offered |
| 2 | (second user) Open the address of the edit page for README.md on main directly | No commit to the main branch of that repository is offered |
| 3 | Open README.md as the owner | The text is unchanged |

### TC-EDITOR-011 Check that the New File summary suggestion names the file
**Priority:** Low · **Area:** Web editor · **Source:** atlas web-editor.md (finding under Also seen)
**Preconditions:** Role: repository owner. A new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File», and type notes.md in «Name your file…» | The summary suggestion contains notes.md and no placeholder in braces (currently fails: the app shows «Add '{filename}'») |

### TC-EDITOR-012 Check that the edit summary suggestion follows a changed file name
**Priority:** Low · **Area:** Web editor · **Source:** atlas web-editor.md, decision 285 (finding under Also seen)
**Preconditions:** Role: repository owner. A new test repository with docs/guide.md.

| # | Step | Expected |
|---|---|---|
| 1 | Open docs/guide.md, click «Edit File» and change the name field to manual.md | The summary suggestion names docs/manual.md (currently fails: the app shows «Update docs/guide.md») |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC7: 'A file named "docs/manual.md" already exists in the repository.' | «A file named "docs/manual.md" already exists in this repository.» | mismatch | Which wording is right, "the repository" or "this repository"? |

## Answered by the team
- AC6: decision 285: a browser rename with an empty summary is recorded as "Update <new path>", which the app does; the ticket text is out of date.

## Already covered
- AC2: C1691: reuse
- AC6: C3121: update: expected commit message should be «Update docs/manual.md» (decision 285), not the "Rename … to …" wording.

## Risks covered
- Stale editor overwrites a newer change: B-2110, B-2037, B-708: TC-EDITOR-007 (checked live, refused).
- Double submit: B-524: TC-EDITOR-003.
- Odd file or branch names break links: B-1124, B-2883, B-2995: TC-EDITOR-008 (checked live).
- Users without write access can change things: B-2152, B-482, B-1406, B-2449: TC-EDITOR-010.
- Saved value lost after reload: B-1435, B-2414, B-841 and the same kind: TC-EDITOR-003 step 3.
- Slow pull request pages, release or watcher display bugs (B-576, B-1430, B-2606): not relevant: other screens.

## Also seen
- related to AC4: the New File summary field suggests «Add '{filename}'» even after a name is typed (read from the page text, no screenshot); likely defect, low. The commit itself gets the right message.
- related to AC6: after the name is changed, the edit form still suggests «Update docs/guide.md», while the commit is recorded as «Update docs/manual.md»; low.
- related to AC5: Markdown files also have a «Preview» tab.

## Not checked, and why
- A user without write access (TC-EDITOR-010): needs a second user; not run.
- The commit history after the double click: not opened.
- «Upload File», «Apply Patch», «Delete File»: outside the criteria.
- «Find», «Command Palette», indentation and wrap selects, the Signed-off-by checkbox, the extended description, «Preview»: outside the criteria.
- «New Pull Request» on the comparison page: not pressed.

## Test data
- Created: repository reconqa-56179425 (with a branch labadmin-patch-1). Deleted: the repository, with its branch. Nothing left.
