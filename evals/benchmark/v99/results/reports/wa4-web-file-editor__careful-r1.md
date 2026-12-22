# WA-4 Web file editor: manual test cases

Checked against http://127.0.0.1:3001 (Gitea lab, version 28.4.0) on 2026-12-22. Expected results quote what the app showed.

## Common setup

Every case starts with this, so each one runs on its own:

- **Role:** signed in as `labadmin`, owner of the test repository.
- **Repository:** create a new one named `qa-wa4-<case number>` with "Initialize Repository (Adds .gitignore, License and README)" ticked, default branch `main`.
- **"Create F"** (in preconditions): "Add File" > "New File", type F in "Name your file…", type `# Guide` in the editor, press "Commit Changes".
- Delete the repository after the run.

## Existing team cases (not rewritten)

| ID | AC | Action |
|---|---|---|
| C1691 Make a file inside a new folder | 2 | **Reuse, with edits:** start the title with "Check", name the role, lower High to Medium (no data loss or access issue). |
| C3121 Rename a file in the browser | 6 | **Update.** It expects 'Rename docs/guide.md to docs/manual.md'; the app records `Update docs/manual.md`, so it fails today. Product has to decide whether this is a bug; no decision covers it. Also add the role, start the title with "Check", and add "Create docs/guide.md" as a precondition. |
| C1181 Preview of a Markdown file | 5 (Preview tab) | **Reuse, with edits:** title, role. |
| C3978 Cancel a new file | none | **Reuse, with edits:** title, role. |
| C3661 Upload a file | 1 (beyond the menu) | **Reuse, with edits:** title, role. Not run here. |

## New cases

### TC01. Check the "Add File" menu on the repository home (AC1, Low)
Preconditions: common setup.
1. Open the repository home.
2. Click "Add File".

Expected: the menu shows "New File", "Upload File" and "Apply Patch".

### TC02. Check that Backspace puts the folder back into the name field (AC3, Low)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `docs/` in "Name your file…".
3. Press Backspace once in the empty field.

Expected: after step 2, `docs` is shown in the path in front of the field and the field is empty. After step 3, the field reads `docs` and the folder is gone from the path.

### TC03. Check Backspace with two folders in the path (AC3, Low)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `a/b/` in "Name your file…".
3. Press Backspace once.

Expected: the field reads `b`, and only `a` is left in the path in front of it.

### TC04. Check the default commit message for a new file in a folder (AC4, Medium)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `docs/guide.md` in "Name your file…" and `# Guide` in the editor.
3. Leave the summary empty and press "Commit Changes".
4. Open the commit list.

Expected: after step 3, the page of `docs/guide.md` is shown. In step 4, the newest commit is `Add docs/guide.md`.

### TC05. Check the edit form tabs and suggested summary (AC5, Medium)
Preconditions: common setup. Create `docs/guide.md`.
1. Open `docs/guide.md`.
2. Click the pencil icon (tooltip "Edit File").
3. Change the file name to `manual.md`. Do not commit.

Expected: after step 2, the tabs "Edit File", "Preview" and "Preview Changes" are shown, and the summary field shows the placeholder `Update docs/guide.md`. After step 3, the placeholder still reads `Update docs/guide.md`.

### TC06. Check that a new file at an existing path is refused (AC7, Medium)
Preconditions: common setup. Create `docs/manual.md`.
1. Open "Add File" > "New File".
2. Type `docs/manual.md` as the name and `dup` in the editor.
3. Press "Commit Changes".

Expected: the form stays open and shows `A file named "docs/manual.md" already exists in this repository.`

### TC07. Check that a rename onto an existing file is refused (AC6/AC7, High)
Preconditions: common setup. Create `docs/manual.md`.
1. Open `docs/manual.md` and click "Edit File".
2. Put the cursor at the start of the name field and press Backspace.
3. Replace the field's text with `README.md`.
4. Press "Commit Changes".

Expected: the form stays open and shows `A file named "README.md" already exists in this repository.` `README.md` and `docs/manual.md` are unchanged.

### TC08. Check the default commit choice and the proposed branch name (AC8, Low)
Preconditions: common setup, no branch besides `main`.
1. Open "Add File" > "New File".
2. Look at the choices under "Commit Changes".
3. Select "Create a new branch for this commit and start a pull request."

Expected: in step 2, "Commit directly to the main branch." is selected and the button reads "Commit Changes". After step 3, the branch name field holds `labadmin-patch-1` and the button reads "Propose file change".

### TC09. Check that a commit to a new branch opens the comparison page (AC8, Decision 265, Medium)
Preconditions: common setup, no branch besides `main`.
1. Open "Add File" > "New File".
2. Type `qa-branch.md` as the name and `b` in the editor.
3. Select "Create a new branch for this commit and start a pull request."
4. Press "Propose file change".

Expected: the comparison of `labadmin-patch-1` against `main` is shown, with the button "New Pull Request" and the commit `Add qa-branch.md`.

### TC10. Check the proposed branch name when labadmin-patch-1 exists (AC8, Low)
Preconditions: common setup. Run steps 1-4 of TC09 in this repository.
1. Open "Add File" > "New File".
2. Select "Create a new branch for this commit and start a pull request."

Expected: the branch name field holds `labadmin-patch-2`.

### TC11. Check that a stale editor tab cannot overwrite a newer commit (B-708, B-2110, High)
Preconditions: common setup. Create `docs/manual.md`.
1. Open the edit form of `docs/manual.md` in tab A and in tab B.
2. In tab B, add the line `second-user` and press "Commit Changes".
3. In tab A, add the line `stale-tab` and press "Commit Changes".
4. Open `docs/manual.md` again.

Expected: in step 3, tab A stays on the editor and shows `The Commit ID does not match the ID when you began editing. Commit into a patch branch and then merge.` In step 4, the file has `second-user` and not `stale-tab`.

### TC12. Check a double slash in the file name (B-1124, Medium)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `qa//a.md` in "Name your file…", one character at a time.

Expected: the path in front of the field shows `qa` and the field reads `a.md`. (Checked up to this point; no commit was made with such a name.)

### TC13. Check that a file name with a leading space can be opened (B-2883, Low)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type ` qa-space.txt` (one leading space) as the name and `z` in the editor.
3. Press "Commit Changes".
4. Open the repository home and click the new file.

Expected: the file page opens in step 3 and again in step 4, with no "404 Not Found".

### TC14. Check that a file cannot be used as a folder (Medium)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `README.md/x.txt` as the name and `z` in the editor.
3. Press "Commit Changes".

Expected: the form stays open and shows `Directory name "README.md" is already used as a filename in this repository.`

### TC15. Check that an empty file name is not accepted (Low)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Type `z` in the editor and leave the name empty.
3. Press "Commit Changes".

Expected: the form stays open and the browser marks the name field with its required-field hint ("Please fill out this field." in the test browser). No commit is added.

### TC16. Check the longest file name (Low)
Preconditions: common setup.
1. Open "Add File" > "New File".
2. Paste 260 letters `q` into "Name your file…".
3. Type `z` in the editor and press "Commit Changes".
4. Open the commit list.

Expected: after step 2, the field holds 255 characters. In step 4, a new commit starting "Add qqq" is listed.
Note: the 260-to-255 cut was seen with typed input, not with a paste.

### TC17. Check the edit form when nothing was changed (Low)
Preconditions: common setup. Create `docs/manual.md`.
1. Open the edit form of `docs/manual.md`.
2. Look at the "Commit Changes" button.
3. Open the "Preview Changes" tab.

Expected: the button is disabled. The tab shows `There are no changes to show.`

## Where the ticket and the app disagree

| AC | Ticket says | App does |
|---|---|---|
| 5 | The editor has the tabs "Edit File" and "Preview Changes". | It has three tabs: "Edit File", "Preview", "Preview Changes". The suggested summary matches. |
| 6 | A rename with an empty summary is recorded as "Rename docs/guide.md to docs/manual.md". | The file is renamed, but the commit is `Update docs/manual.md`. Seen on a rename with no content change. The placeholder also keeps the old name (`Update docs/guide.md`) after the name is changed. |
| 7 | 'A file named "docs/manual.md" already exists in the repository.' | `A file named "docs/manual.md" already exists in this repository.` |

AC1, 2, 3, 4 and 8 matched. For AC8, `labadmin-patch-1` is proposed only while no such branch exists; after that it is `labadmin-patch-2`. The ticket could say so.

## Other findings (not covered by an AC)

- **New-file summary placeholder shows a raw variable:** it reads `Add '{filename}'`, also after a name is typed. The commit itself gets the real name (`Add docs/guide.md`). This looks like a bug.
- **Whitespace message:** trying to create ` qa-space.txt` a second time showed the "already exists" message and also `File path contains leading or trailing whitespace.`, although such a name is accepted the first time (TC13). Seen once.

## Not checked

- Uploading a file and applying a patch: both forms were opened, nothing was submitted, as no AC asks for more than the menu entries.
- Roles other than the repository owner (reader, write collaborator, fork and pull request flow): no second account was used.
- Protected branches and the Signed-off-by option: not set up or tried.
- A typed commit summary or extended description: only empty summaries were committed.
- Whether tab A keeps its typed text after the stale-commit message (TC11).
- Opening the 255-character file's page (TC16): only the commit list was checked for that length.
- Other browsers and narrow windows.

## Test data

Created `qa-wa4-editor` and `qa-wa4-editor2`, including their files and the branch `labadmin-patch-1`. Both repositories were deleted and their pages now return 404. Nothing else was changed. I did not check whether the dashboard activity feed still mentions them.
