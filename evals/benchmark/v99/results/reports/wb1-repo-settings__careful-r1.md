# Manual test cases: repository features, merge styles and default options

Ticket: `tickets/wb1-repo-settings.md`. Checked in the app at http://127.0.0.1:3001 on 2026-12-22.

**Common setup** (every case starts with this, using its own repository name):
signed in as the **repository owner**, open New Repository, enter the name, tick "Initialize Repository", press "Create Repository".
"Advanced Settings" means Settings > Repository > "Advanced Settings"; save with that section's "Update Settings" button.

## Ticket vs. app

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| 3 | "Default merge style" offers every style, including "Manually merged" | The dropdown offers five styles. "Manually merged" is missing, even after it is ticked and saved. The pull request merge menu does offer it. | Defect or ticket error; product to decide |
| 4 | "Delete pull request branch after merge by default" is ticked on a new repository | It is **unticked** | Defect or ticket error; no decision found |
| 6 | Message "The repository settings have been saved." | Message is "The repository settings have been updated." | Wording differs; no decision found |
| 8 | Projects Mode is "Repo projects only" | It is "All projects" | **Ticket is outdated**: Decision 277 replaces Decision 116. The app is right. |

AC 1, 2, 5 and 7 matched. Note on AC 1: "Code", "Wiki", "Issues" and so on are section headings. The switches have other labels, listed in TC-01.

## Other problems found (not tied to one criterion)

1. **B-1478 (open) reproduced.** Saving with "Enable Repository Pull Requests" unticked changes other options: "Manually merged" becomes ticked, "Default merge style" becomes "Fast-forward only", and "Delete pull request branch after merge by default" becomes ticked. They stay that way after pull requests are switched on again.
2. **B-2289 (marked Done) happens again.** A save from an older tab ticked "Create squash commit" again, with no warning.
3. **B-2337 (open) reproduced.** The same stale save switched "Enable Projects" back on.
4. **B-2300 (open), partly reproduced.** After the default style is unticked, the settings still keep it as "Default merge style". The merge box pre-selected "Create merge commit" instead. I did not press merge, so the reported merge error is unchecked.
5. With "Enable Repository Packages Registry" unticked, the Packages tab is hidden but `/<owner>/<repo>/packages` still opens (HTTP 200). The other six pages I tried return 404. No criterion covers this.

## Existing cases: reuse or update, not rewritten

| ID | Covers | Action |
|----|--------|--------|
| C4009 | AC 2: the six merge styles, their order and ticks | **Update**: its content matches the app. Start the title with "Check" and name the role (repository owner). |
| C3191 | AC 5: maintainer edits and update style | **Update**: step 3 ticks the box before the result is read, so the default is never tested. Replace it with "Without changing anything, read the box". Start the title with "Check" and name the role. |
| C3944 | Wiki tab hidden when the wiki is off | **Reuse** for the Wiki part of AC 1. Add the role and "Check". TC-03 covers the other features. |
| C2657 | External wiki link | **Reuse**; outside these criteria. |

## New cases

### TC-01 Check that every feature is switched on in a new repository (AC 1), Medium
**Preconditions:** common setup, repository `qa-tc01`.
1. Open "Advanced Settings".
2. Read these checkboxes without changing them: "Access source code, files, commits and branches.", "Enable Repository Wiki", "Use Built-In Issue Tracker", "Enable Projects", "Enable Repository Releases", "Enable Repository Packages Registry", "Enable Repository Pull Requests".

**Expected:** all seven are ticked.

### TC-02 Check the default merge style and the styles offered (AC 3), Medium
**Preconditions:** common setup, `qa-tc02`.
1. Open "Advanced Settings" and read "Default merge style".
2. Tick "Manually merged" and press "Update Settings".
3. Open the "Default merge style" dropdown.

**Expected:** step 1 shows "Create merge commit". Step 3 lists "Create merge commit", "Rebase, then fast-forward", "Rebase, then create merge commit", "Create squash commit", "Fast-forward only", "Manually merged".
**Today:** fails, "Manually merged" is not listed.

### TC-03 Check that a switched-off feature loses its tab and page (AC 1, 7), Medium
**Preconditions:** common setup, `qa-tc03`. Run steps 1-4 once per row, switching the feature back on in between.

| Checkbox to untick | Tab that disappears | Page to open |
|---|---|---|
| "Access source code, files, commits and branches." | "Code" | `/src/branch/main` |
| "Use Built-In Issue Tracker" | "Issues" | `/issues` |
| "Enable Projects" | "Projects" | `/projects` |
| "Enable Repository Releases" | "Releases" | `/releases` |
| "Enable Repository Packages Registry" | "Packages" | none (see problem 5) |

1. Open "Advanced Settings" and untick the checkbox.
2. Press "Update Settings".
3. Look at the repository menu.
4. Open the page in the table, after the repository address.

**Expected:** "The repository settings have been updated." is shown, the tab is not in the menu, and the page returns 404.

### TC-04 Check that not all features can be switched off (AC 1), Medium
**Preconditions:** common setup, `qa-tc04`.
1. Open "Advanced Settings".
2. Untick all seven checkboxes named in TC-01.
3. Press "Update Settings".
4. Reload "Advanced Settings".

**Expected:** step 3 shows "The repository should allow at least some sort of interaction." After the reload all seven are still ticked.

### TC-05 Check that "Delete pull request branch after merge by default" is ticked in a new repository (AC 4), Medium
**Preconditions:** common setup, `qa-tc05`.
1. Open "Advanced Settings".
2. Read "Delete pull request branch after merge by default".

**Expected:** ticked (per the ticket; confirm with product).
**Today:** fails, it is unticked.

### TC-06 Check that the delete-branch default reaches the merge form (AC 4, 6), Medium
**Preconditions:** common setup, `qa-tc06`. As the owner, edit `README.md`, commit to a new branch `qa-branch`, then create a pull request from it into `main` with "New Pull Request" and "Create Pull Request".
1. In "Advanced Settings" tick "Delete pull request branch after merge by default" and press "Update Settings".
2. Open the pull request and press "Create merge commit". Do not confirm.
3. Read the `Delete Branch "qa-branch"` checkbox, then press "Cancel".
4. In "Advanced Settings" untick the option and save.
5. Repeat steps 2 and 3.

**Expected:** step 1 shows "The repository settings have been updated." The checkbox is ticked at step 3 and unticked at step 5.

### TC-07 Check that a saved change shows the confirmation and is kept (AC 6), Medium
**Preconditions:** common setup, `qa-tc07`.
1. Open "Advanced Settings".
2. Choose "Create squash commit" in "Default merge style".
3. Press "Update Settings".
4. Reload the page.

**Expected:** after step 3 the page reloads and "The repository settings have been updated." is shown. After step 4 "Default merge style" shows "Create squash commit".

### TC-08 Check that switching pull requests off hides the tab and disables the options (AC 7), Medium
**Preconditions:** common setup, `qa-tc08`.
1. Open "Advanced Settings" and untick "Enable Repository Pull Requests".
2. Look at "Merge Styles" and the options below it.
3. Press "Update Settings".
4. Look at the repository menu and the options again.
5. Open `/pulls` after the repository address.

**Expected:** the options are greyed out at steps 2 and 4. "The repository settings have been updated." is shown, "Pull Requests" is not in the menu, and step 5 returns 404.

### TC-09 Check that switching pull requests off and on keeps the merge options (AC 7; B-1478), Medium
**Preconditions:** common setup, `qa-tc09`. Do not change any option.
1. In "Advanced Settings" untick "Enable Repository Pull Requests" and save.
2. Tick it again and save.
3. Read "Manually merged", "Default merge style" and "Delete pull request branch after merge by default".

**Expected:** "Manually merged" unticked, "Create merge commit" shown, delete option unticked (the values before step 1).
**Today:** fails: ticked, "Fast-forward only", ticked.

### TC-10 Check that an older settings tab does not undo newer changes (B-2289, B-2337), High
**Preconditions:** common setup, `qa-tc10`. Signed in as the owner, open "Advanced Settings" in two tabs, A and B.
1. In tab A untick "Create squash commit" and "Enable Projects", then save.
2. In tab B, without reloading, choose "Rebase, then fast-forward" in "Default merge style".
3. Save in tab B.
4. Reload and read all three options.

**Expected:** "Create squash commit" and "Enable Projects" stay unticked; tab B's change is kept or tab B's save is refused.
**Today:** fails, both are ticked again.

### TC-11 Check that an unticked style is not left as the default (AC 3; B-2300), Medium
**Preconditions:** common setup, `qa-tc11`. As the owner, create a pull request as in TC-06's preconditions.
1. In "Advanced Settings" choose "Create squash commit" in "Default merge style" and save.
2. Untick "Create squash commit" and save.
3. Read "Default merge style".
4. Open the pull request and read the merge button.

**Expected:** neither step 3 nor step 4 shows "Create squash commit".
**Today:** step 3 fails (still shown). Step 4 passes ("Create merge commit").

### TC-12 Check that a read-only user cannot open or post the settings (B-2152), High
**Preconditions:** common setup, `qa-tc12`. A site administrator creates user `qa-reader`; the owner adds it with "Add Collaborator" and sets its access to "Read". Signed in as **qa-reader** (read access).
1. Open the repository and look for "Settings" in the menu.
2. Open `/settings` after the repository address.
3. With an HTTP tool in the same session, POST to that address with the form fields `action=advanced`, `enable_code=on`, `enable_releases=on` and an `Origin` header equal to the site address.
4. As the owner, look at the repository menu.

**Expected:** there is no "Settings" tab; step 2 shows "404 Not Found"; step 3 returns 404; all tabs are still there.

### TC-13 Check the Projects Mode default and that each mode is saved (AC 8, Decision 277), Low
**Preconditions:** common setup, `qa-tc13`.
1. Open "Advanced Settings" and read "Projects Mode (which kinds of projects to show)".
2. Choose "Repo projects only", save and reload.
3. Choose "Only user or org projects", save and reload.
4. Choose "All projects", save and reload.

**Expected:** step 1 shows "All projects". After each reload the chosen mode is shown.

## Not checked

| What | Reason |
|------|--------|
| What "Allow edits from maintainers by default" does on a new pull request | Needs a pull request from a fork; I made none. Only the setting's default was checked. |
| What "Default branch update style" does on an outdated pull request | I did not make the base branch move ahead. Only the default was checked. |
| Actually merging with each style, branch deletion after merge, the B-2300 merge error | I did not merge any pull request. |
| Visual greying in AC 7 | I confirmed the block gets the "disabled" state but took no screenshot. |
| B-307 (merge button text cut on a narrow window) | Narrow widths were not tried. |
| Stale save by two different admins | Reproduced with two tabs of one owner only. |
| B-2152 on the basic settings form (the description) | Only the advanced form was posted. |
| Write or admin collaborators, organization repositories | Not tried. |
| External wiki and external issue tracker fields | Outside the criteria. |

## Test data

Created: repository `labadmin/qa-wb-settings` (with branch `qa-branch` and pull request #1) and user `qa-reader`. **Both were deleted**, and each address now returns 404. Nothing I could not remove. No records I did not create were changed.

The `qa-tcNN` repositories named above are for whoever runs the cases; I did not create them. The cases' steps were assembled from my checks and have not each been run start to finish as written.
