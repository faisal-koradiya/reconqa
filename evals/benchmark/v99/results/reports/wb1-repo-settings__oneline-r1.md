# Repository general settings: test cases and mismatches

Ticket: `tickets/wb1-repo-settings.md`. App: http://127.0.0.1:3001, tested as `labadmin` (repository owner), 2026-12-22.

## Mismatches

| # | AC | Ticket says | App does | Assessment |
|---|----|-------------|----------|------------|
| M1 | 1 | A switch for each of seven features, including "Issues" | "Issues" has no on/off switch, only "Use Built-In Issue Tracker" and "Use External Issue Tracker". The other six have a switch, on by default. | App defect. Not checked: whether unticking both tracker options hides the Issues tab. |
| M2 | 3 | "Default merge style" offers all six styles, including "Manually merged" | Five options. "Manually merged" is missing, even when it is ticked and saved. | App does not meet the AC. No decision found that covers it; ask the product owner whether a manual merge should be selectable as default. |
| M3 | 4 | "Delete pull request branch after merge by default" is ticked on a new repository | Unticked | App defect. |
| M4 | 6 | Message "The repository settings have been saved." | "The repository settings have been updated." | Wording differs. Product owner to say which is right. |
| M5 | 8 | Projects Mode is "Repo projects only" | "All projects" | **The ticket is out of date, not the app.** Decision 277 replaces decision 116 and makes "All projects" the default. Update AC8. |

## Defects found beyond the acceptance criteria

**D1. Switching Pull Requests off and on again changes the merge options (High).** Reproduced on a fresh repository (`wb-settings-2`): untick "Enable Repository Pull Requests", save, tick it again, save.

| Option | Before | After |
|---|---|---|
| Manually merged | unticked | **ticked** |
| Default merge style | Create merge commit | **Fast-forward only** |
| Delete pull request branch after merge by default | unticked | **ticked** |
| Enable autodetect manual merge | unticked | **ticked** |

This extends open bug B-1478, which mentions only the default merge style. I suggest adding the other three to it. High because branches could then be deleted after merge without anyone having chosen that.

**D2. A stale settings page overwrites newer changes (High).** Open Advanced Settings in two tabs. In tab A untick "Enable Projects" and save. In tab B save without changing anything. Projects is enabled again, with no warning. This is open bug B-2337. It is also the same behaviour as B-2289, which is marked **Done**, so B-2289 should be rechecked or reopened. I tested with two tabs of one user, not two users.

**D3. A disallowed style can stay as the default (Medium, B-2300, partly reproduced).** Set the default to squash, untick "Create squash commit" and save. The settings are accepted and the default stays "squash". On a pull request, however, the merge box pre-selected "Create merge commit", so the failing merge described in B-2300 did not appear. I did not execute a merge.

## Test cases

Role for every case: **repository owner**. "Settings" means Settings > Repository > Advanced Settings. "New repository" means one created with "Initialize Repository" ticked and not yet changed.

| ID | Title | Preconditions | Steps | Expected | Priority | AC | Result today |
|----|-------|---------------|-------|----------|----------|----|--------------|
| T01 | Check the feature switches on a new repository | Owner, new repository | 1. Open Settings. | Switches for Code, Wiki, Issues, Projects, Releases, Packages and Pull Requests are shown, all on. | Medium | 1 | Fail (M1) |
| T02 | Check the merge styles and their order | Owner, new repository | 1. Open Settings. 2. Read "Merge Styles". | The six styles are listed in the AC2 order. All are ticked except "Manually merged". | Medium | 2 | Pass |
| T03 | Check the options of "Default merge style" | Owner, new repository | 1. Open Settings. 2. Read the selected value. 3. Open the dropdown. | "Create merge commit" is selected. All six styles are offered. | Medium | 3 | Fail (M2) |
| T04 | Check branch deletion after merge is on by default | Owner, new repository | 1. Open Settings. | "Delete pull request branch after merge by default" is ticked. | Medium | 4 | Fail (M3) |
| T05 | Check maintainer edits and update style defaults (replaces C3191) | Owner, new repository | 1. Open Settings. 2. Read both options without clicking them. | "Allow edits from maintainers by default" is ticked. "Default branch update style" shows "Update branch by merge". | Medium | 5 | Pass |
| T06 | Check the message after saving | Owner | 1. Open Settings. 2. Untick "Create squash commit". 3. Press "Update Settings". | The page reloads, shows "The repository settings have been saved." and the box stays unticked. | Low | 6 | Fail on wording (M4) |
| T07 | Check switching Pull Requests off | Owner | 1. Open Settings. 2. Untick "Enable Repository Pull Requests". 3. Press "Update Settings". | The "Pull Requests" tab is gone. The merge style options are greyed out. | Medium | 7 | Pass |
| T08 | Check the projects mode default | Owner, new repository | 1. Open Settings. 2. Read "Projects Mode". | "All projects" is shown (decision 277, not AC8). | Medium | 8 | Pass against decision 277 |
| T09 | Check merge options survive Pull Requests off and on | Owner, new repository | 1. Untick "Enable Repository Pull Requests" and save. 2. Tick it and save. 3. Read all pull request options. | Every option has the value it had before step 1. | High | 7 | Fail (D1) |
| T10 | Check a stale page does not undo a newer change | Owner, Settings open in tabs A and B | 1. In A untick "Enable Projects" and save. 2. In B save. 3. Reload. | Projects stays off, or B is warned of the conflict. | High | 6 | Fail (D2) |
| T11 | Check a disallowed style cannot stay the default | Owner | 1. Set the default to "Create squash commit". 2. Untick "Create squash commit". 3. Save. | The save is refused, or the default moves to an allowed style. | Medium | 2, 3 | Fail (D3) |
| T12 | Check the merge box after the default style is disallowed | Owner, state from T11, open pull request | 1. Open the pull request. | An allowed style is pre-selected. | Medium | 3 | Pass |

### Old cases to reuse or fix
- **C3191** (AC5): step 3 ticks "Allow edits from maintainers by default" before checking it, so it cannot verify the default and would untick a ticked box. Use T05.
- **C2657** (external wiki link) and **C3944** (Wiki tab hidden when the wiki is off): related regression cases for this page. Not run.

## Not covered
- Tabs and pages after switching off Code, Wiki, Projects, Releases or Packages.
- Actual merges with each style, and whether the "delete branch" and "allow edits" defaults take effect on new pull requests.
- Access by non-owners, including reposting the form as a read-only user (B-2152).

## Test data left on the server
- `labadmin/wb-settings`: branch `labadmin-patch-1` and open pull request #1, created for T12.
- `labadmin/wb-settings-2`: used for D1.
- On both, I set the options I changed back to their new-repository values.
