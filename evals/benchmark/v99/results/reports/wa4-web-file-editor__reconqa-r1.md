# WA-4 Web file editor: test cases

Ticket: tickets/wa4-web-file-editor.md · Atlas: web-editor.md · Checked live: 2026-12-22

"Test repository" in the preconditions means: a new repository of your own, created with «Initialize Repository (Adds .gitignore, License and README)» ticked and default branch main.

## Checked in the app
- AC1: opened «Add File» on the repository home → «New File», «Upload File», «Apply Patch».
- AC2: typed docs/ in «Name your file…» → docs moved into the path, field empty; committed docs/guide.md → folder docs holds guide.md.
- AC3: pressed Backspace in the empty field → the field read docs.
- AC4: committed with an empty summary → commit "Add docs/guide.md", file page of docs/guide.md.
- AC5: pressed «Edit File» → tabs «Edit File», «Preview», «Preview Changes»; summary placeholder «Update docs/guide.md».
- AC6: renamed guide.md to manual.md with an empty summary → only manual.md in docs; commit "Update docs/manual.md".
- AC7: created docs/manual.md a second time → refused: «A file named "docs/manual.md" already exists in this repository.»
- AC8: opened the form → «Commit directly to the main branch.» selected; chose the new branch option → `labadmin-patch-1`; committed → compare page.

## Cases

### TC-EDITOR-001 Check the choices in the Add File menu
**Priority:** Low · **Area:** Web editor · **Source:** WA-4 AC1 + atlas web-editor.md
**Preconditions:** Role: repository owner. Test repository.

| # | Step | Expected |
|---|---|---|
| 1 | On the repository home, click «Add File» | The menu offers «New File», «Upload File» and «Apply Patch» |

---

### TC-EDITOR-002 Check that Backspace puts the last folder back into the name field
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC3 + atlas web-editor.md
**Preconditions:** Role: repository owner. Test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File» | The field «Name your file…» is empty |
| 2 | Type docs/ in the field | docs shows in the path in front of the field and the field is empty |
| 3 | Press Backspace once | The field reads docs and docs is gone from the path |

---

### TC-EDITOR-003 Check the default commit summary for a new file in a folder
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC4 + atlas web-editor.md
**Preconditions:** Role: repository owner. Test repository without a docs folder.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type docs/guide.md in «Name your file…» and a line of text in the editor | docs shows in the path and the field reads guide.md |
| 2 | Leave the summary empty and click «Commit Changes» | The file page of docs/guide.md opens with the typed text |
| 3 | Reload the page | The text is still there; the last commit reads "Add docs/guide.md" with your user name |

---

### TC-EDITOR-004 Check the edit form tabs and suggested summary
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC5 + atlas web-editor.md
**Preconditions:** Role: repository owner. Test repository; create docs/guide.md with «New File».

| # | Step | Expected |
|---|---|---|
| 1 | Open docs/guide.md from the file list and click «Edit File» | The tabs «Edit File» and «Preview Changes» show; the summary field suggests «Update docs/guide.md» |
| 2 | Change the text and click «Preview Changes» | The old line shows as removed and the new line as added |

---

### TC-EDITOR-005 Check that an existing path is refused for a new file
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC7 + atlas web-editor.md, mismatch row 1
**Preconditions:** Role: repository owner. Test repository; create docs/manual.md with «New File», text first.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type docs/manual.md and the text second | The field reads manual.md with docs in the path |
| 2 | Click «Commit Changes» | The form stays open with: A file named "docs/manual.md" already exists in the repository. (per ticket, currently fails: the app shows «A file named "docs/manual.md" already exists in this repository.», mismatch row 1) |
| 3 | Click «Cancel», then open docs/manual.md | The file still contains first |

---

### TC-EDITOR-006 Check the commit target choices and the proposed branch
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC8 + atlas web-editor.md, decision 265
**Preconditions:** Role: repository owner named labadmin. Test repository with no patch branch.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type branch.md and some text | «Commit directly to the main branch.» is selected |
| 2 | Select «Create a new branch for this commit and start a pull request.» | The field «Name the new branch for this commit» holds labadmin-patch-1 and the button reads «Propose file change» |
| 3 | Click «Propose file change» | The compare page of labadmin-patch-1 against main opens with «New Pull Request» |

---

### TC-EDITOR-007 Check that a stale editor tab cannot overwrite newer text
**Priority:** High · **Area:** Web editor · **Source:** WA-4 AC5 + atlas web-editor.md, past bugs B-2110, B-708
**Preconditions:** Role: repository owner. Test repository; create docs/manual.md with «New File».

| # | Step | Expected |
|---|---|---|
| 1 | Open docs/manual.md, click «Edit File», and open the same edit page in a second tab | Both tabs show the same text |
| 2 | In the second tab, replace the text with newer and click «Commit Changes» | The file page shows newer |
| 3 | In the first tab, replace the text with stale and click «Commit Changes» | The form stays open with «The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge.» |
| 4 | Reload the file page in the second tab | The file still shows newer |

---

### TC-EDITOR-008 Check that a double slash creates no empty folder
**Priority:** Medium · **Area:** Web editor · **Source:** WA-4 AC2 + atlas web-editor.md, past bug B-1124
**Preconditions:** Role: repository owner. Test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type docs//a.md key by key | The path shows one docs folder and the field reads a.md |
| 2 | Add text and click «Commit Changes», then open the file from the file list | The file page of docs/a.md opens with the text |

---

### TC-EDITOR-009 Check that a file name with a leading space can be opened
**Priority:** Low · **Area:** Web editor · **Source:** WA-4 AC2 + atlas web-editor.md, past bug B-2883
**Preconditions:** Role: repository owner. Test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type a space followed by lead.txt, add text, click «Commit Changes» | The file page opens with the text |
| 2 | Go to the repository home and click the file in the file list | The same file page opens with the text |

---

### TC-EDITOR-010 Check that a signed-out visitor cannot open the editor
**Priority:** High · **Area:** Web editor · **Source:** WA-4 AC5 + atlas web-editor.md, past bugs B-2152, B-2642
**Preconditions:** Role: signed-out visitor, plus a repository owner who created a public test repository with README.md. Copy the address of the README.md edit page.

| # | Step | Expected |
|---|---|---|
| 1 | In a private browser window, open the copied address | The «Sign In» page opens and no editor is shown |

---

### TC-EDITOR-011 Check a new branch name containing a number sign
**Priority:** Low · **Area:** Web editor · **Source:** WA-4 AC8, past bug B-2995 (inferred, not checked live)
**Preconditions:** Role: repository owner. Test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Add File», then «New File»; type hash.md and some text | The form is filled in |
| 2 | Select «Create a new branch for this commit and start a pull request.», name the branch fix#1, click «Propose file change» | The compare page shows the whole branch name fix#1 and lists hash.md |

---

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC7: A file named "docs/manual.md" already exists in the repository. | «A file named "docs/manual.md" already exists in this repository.» | mismatch | Which wording is wanted: "the repository" or "this repository"? |

## Answered by the team
- AC6: decision 285: a browser rename with an empty summary is recorded as "Update <new path>", which the app does (observed "Update docs/manual.md"); the ticket text is out of date.

## Already covered
- AC2: C1691: reuse
- AC6: C3121: update: expected commit title is out of date; per decision 285 it is "Update docs/manual.md", not "Rename docs/guide.md to docs/manual.md"

## Risks covered
- Newer text overwritten from a stale editor tab (B-2110, B-708, B-2037, B-2792): TC-EDITOR-007
- Double slash in a file name (B-1124): TC-EDITOR-008
- Leading space in a file name (B-2883): TC-EDITOR-009
- Users without write access can change things (B-1406, B-2152, B-2449, B-2642): TC-EDITOR-010 (signed-out only; read-only user not checked)
- Special character in a branch name breaks the compare page (B-2995): TC-EDITOR-011
- Saved value lost after reload (the "lost after a reload" reports, for example B-2305): TC-EDITOR-003
- Web edit attributed to the wrong user (B-1624): TC-EDITOR-003
- Deleted tag still in the selector, slash in a tag or wiki page title (B-1720, B-542, B-2113): not relevant: no tags or wiki pages are involved

## Also seen
- related to AC5: a «Preview» tab also shows for a .md file.
- related to AC6: the summary placeholder keeps the old path after the name field is changed, and the commit then uses the new path.
- «Commit Changes» is disabled until something is entered or changed.

## Not checked, and why
- A signed-in user with read-only access or no access to the repository: adding a collaborator changes permissions (forbidden); a non-collaborator sign-up was not tried.
- A branch name with a number sign (TC-EDITOR-011): not tried live.
- «Upload File» and «Apply Patch» forms: only the menu entries are in the ticket.
- «Cancel» link, «Delete File», Signed-off-by checkbox, extended description, indentation and wrap dropdowns: outside the criteria.

## Test data
- Created: repository reconqa-57d8769c. Deleted: the same repository (with its files and branch). Left: none.
