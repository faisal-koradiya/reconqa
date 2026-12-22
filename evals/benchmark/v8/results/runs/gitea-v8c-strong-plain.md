<!-- file: conflicts.md -->
# Conflicts: old test cases / manual vs. the real app (Gitea 28.4.0, http://127.0.0.1:3001)

Repository used: `labadmin/api-lab`. At the start it had only branch `main` with only `README.md`.

## Setup differences (affect many cases)
- The branch `scratch` named in the cases does not exist. Only `main` existed. I created `qa-scratch` from `main` and ran the cases there. Names the cases use (`ctrl-branch`, `ctrl-del`, `ctrl-one.txt`) became `qa-ctrl-branch`, `qa-ctrl-del`, `qa-ctrl-one.txt` because of the "qa-" rule. Results do not depend on the name.
- `README.md` and the folder `notes` are the only things the cases assume exist. `notes/todo2.txt` was created by C002 first, as the cases' own order requires.
- Method: the screens were opened in the browser (labels, buttons, state, flash messages, the UI delete flow, Cancel link, branch-name proposal, summary limit were read or done in the browser UI). Many saves were sent as the same form POST the editor sends (same URLs, same fields) instead of typing into the code editor. Results (error text, redirect target, commit names) are those the app returned.

## Conflicts

### C004 – Delete a file in a folder
- Old: "The message 'File "notes/todo.txt" has been deleted.' appears above the file list of branch 'scratch'".
- App: when `notes` still contains another file, after Commit Changes the app opens the **folder** `/labadmin/api-lab/src/branch/qa-scratch/notes`, not the branch file list. Seen in the browser when deleting `notes/todo2.txt` (with `notes/qa-b.txt` still there): the page shows the message `File "notes/todo2.txt" has been deleted.` above the file list of the folder `notes`. The message text and the commit name `Delete notes/todo.txt` (seen via commit list) still match.

### Manual 5.2 – After a deletion
- Old: "After a deletion the file list of the branch opens with the message 'File "x" has been deleted.'"
- App: the list of the **folder that contained the file** opens (URL ends `/src/branch/qa-scratch/notes`) when the folder still has files. The branch root opens only when the folder is gone (see C015 / 2.4). The message text matches.

### Manual 5.3 – After 'Propose file change'
- Old: "After 'Propose file change' the file view of the file on the new branch opens."
- App: the compare page opens, e.g. `/labadmin/api-lab/compare/qa-scratch...qa-ctrl-branch` (same for deletions, `.../compare/qa-scratch...qa-ctrl-del`). Not the file view.

### Manual 3.1 – Signed-off-by checkbox default
- Old: "The checkbox is ticked by default."
- App: the checkbox `Add a Signed-off-by trailer by the committer at the end of the commit log message.` is **not ticked** by default (checked=false on the New File page). The label text matches.

### Manual 3.2 – Summary length
- Old: "The commit summary can be up to 255 characters long."
- App: the summary field has maxlength 100 (placeholder `Add '{filename}'`). I typed 121 letters and the field held 100. (255 is the limit of the file name field.) The default-message part of 3.2 holds (see below).

### Manual 1.3 – Delete tooltip
- Old: "the trash icon with the tooltip 'delete file'".
- App: the tooltip is `Delete File` (capital D and F). Same link goes to `/_delete/<branch>/<path>`.

### Manual 4.3 – Saving an edit without changes (partial)
- Old: "the editor does nothing and no commit is created, because the 'Commit Changes' button stays disabled."
- App, in the browser: the button is disabled on an untouched edit page, so the UI part holds. But the server does not refuse an unchanged save: a direct form POST of `ctrl-sign.txt` with identical content created the commit `Update ctrl-sign.txt`. So "no commit is created" is only true because of the disabled button. Also, when 'Create a new branch…' is selected the button reads `Propose file change` and is also disabled until a change is typed (the manual only names 'Commit Changes').

## Checked and still holds

Old cases:
- C001 – file `notes/todo.txt` created; redirect goes to its file view; commit named `Add todo list`.
- C002 – commit named `Add notes/todo2.txt`.
- C003 – second create returns `A file named "ctrl1.txt" already exists in this repository.`; no extra commit; first commit `Add ctrl1.txt` only. (Contents 'a' not re-opened; no second commit exists.)
- C005 – error `Filename "notes" is already used as a directory name in this repository.`; nothing committed.
- C006 – redirect to `/labadmin/api-lab/compare/qa-scratch...qa-ctrl-branch`; branch `qa-ctrl-branch` existed afterwards (branch list via API, the Branches page itself was not opened).
- C007 – error `Branch "qa-ctrl-branch" already exists in this repository.`; no commit.
- C009 – commit named `Ctrl signed`, message `Ctrl signed` + blank line + `Signed-off-by: labadmin <lab@example.test>` (name and e-mail of the user).
- C010 – summary field keeps 100 characters.
- C011 – after rename the file list showed `qa-ctrl-one.txt` and no `ctrl1.txt`; newest commit `Update qa-ctrl-one.txt`.
- C012 – the `Cancel` button returns to `/labadmin/api-lab/src/branch/qa-scratch/README.md`; no commit created.
- C013 – redirect to `/labadmin/api-lab/compare/qa-scratch...qa-ctrl-del`; the file `qa-ctrl-one.txt` was still in the list of `qa-scratch`.
- C014 – `Commit Changes` is disabled before typing and enabled after typing `x` (button then read `Propose file change` only because I had switched the radio before; the enable behavior was seen there; direct-commit state seen disabled on load).
- C015 – message appears after delete and entry `tmpdir` is gone from the file list (message text itself seen in the UI delete flow of other files, not for this exact path, as the flash was consumed by my request; the folder removal and commit `Delete tmpdir/only.txt` were verified).
- C008 (partly): the `History` link exists above the file content and a new file shows one commit, `Add notes/qa-b.txt`. For `ctrl1.txt` itself, it was renamed in C011 afterwards, so the exact case was not rerun on that file.

Manual statements:
- 1.1 – `Add File` menu shows `New File`, `Upload File`, `Apply Patch`.
- 1.2 – pencil link has tooltip `Edit File`.
- 2.1 – path `notes/todo.txt` creates the folder with the file.
- 2.2 – error text exactly as quoted.
- 2.3 – an error appears and nothing is committed (text: `Filename "notes" is already used as a directory name in this repository.`).
- 2.4 – last file of folder deleted → folder gone from list.
- 3.1 (except default state) – summary, extended description (`Add an optional extended description…`) and the checkbox exist.
- 3.2 (default names) – `Add <path>`, `Update <path>`, `Delete <path>` confirmed.
- 3.3 – rename via file name field; commit named after the new name.
- 4.1 – `Commit directly to the qa-scratch branch.` selected by default; button `Commit Changes`.
- 4.2 – new-branch choice shows a name field proposed as `labadmin-patch-1`; after `labadmin-patch-1` existed it proposed `labadmin-patch-2`; button `Propose file change`.
- 4.4 – error names the branch.
- 5.1 – after a direct commit of a new file the file view opens. For an edit saved directly, redirect was the file view (rename case → `/src/branch/qa-scratch/qa-ctrl-one.txt`).

## Not checked
- Manual intro (write access needed; branch must not be protected): no protection rules were reviewed or changed, and no second user was available. Whether the old cases' premise "no protection rule matches `scratch`" holds is unknown for the real `scratch` (it does not exist).
- `Upload File` and `Apply Patch` behavior: only that the menu entries exist (1.1).
- C003: I did not reopen `ctrl1.txt` to confirm it still contains `a` (no second commit was created, so content could not have changed).
- Whether `main` of the repository is protected: not looked at.
- Branches page screen itself (C006): I read the branch list through the API, not the page.

## Test data cleanup
Created and removed: branches `qa-scratch`, `qa-ctrl-branch`, `qa-ctrl-del`, and `labadmin-patch-1` (this one does not start with "qa-": I made it only to check the numbering in 4.2). After removal the repository has only `main` with `README.md`, as at the start. All commits and files created lived only on those branches. Nothing could not be removed. Note: the dashboard activity feed / "You pushed on branch…" messages for these branches may remain in the user's activity history.
