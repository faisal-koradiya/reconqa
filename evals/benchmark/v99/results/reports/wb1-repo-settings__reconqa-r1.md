# Test cases: Repository general settings

Ticket: tickets/wb1-repo-settings.md · Atlas: repo-settings.md · Checked live: 2026-12-22

"New test repository" means: created at `/repo/create` by the tester with «Initialize Repository (Adds .gitignore, License and README)» ticked, using a fresh test name. «Advanced Settings» is on the repository's «Settings» tab. Criterion 2 is covered by old case C4009 and criterion 5 by C3191 (see Already covered).

## Checked in the app
- AC1: opened «Advanced Settings» of a new repository → all seven feature headings have a checkbox, all ticked.
- AC2: read «Merge Styles» → six styles in the ticket's order, all ticked except «Manually merged».
- AC3: opened «Default merge style» → shows «Create merge commit»; five options, no «Manually merged» (also after ticking it and saving).
- AC4: read the option on a new repository → unticked.
- AC5: read both options → ticked; «Update branch by merge».
- AC6: pressed «Update Settings» → page reloaded with «The repository settings have been updated.»
- AC7: unticked «Enable Repository Pull Requests» → options greyed; after save the «Pull Requests» tab was gone.
- AC8: read the projects mode → «All projects».

### TC-SET-001 Check that a new repository has every feature switched on
**Priority:** Medium · **Area:** Repository settings · **Source:** AC1 + atlas repo-settings.md
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Settings» and find «Advanced Settings» | Switches are shown under «Code», «Wiki», «Issues», «Projects», «Releases», «Packages» and «Pull Requests» |
| 2 | Read «Access source code, files, commits and branches.», «Enable Repository Wiki» and «Use Built-In Issue Tracker» | All three are ticked |
| 3 | Read «Enable Projects», «Enable Repository Releases», «Enable Repository Packages Registry» and «Enable Repository Pull Requests» | All four are ticked |

---

### TC-SET-002 Check that the default merge style dropdown offers every merge style
**Priority:** Medium · **Area:** Repository settings · **Source:** AC3 + atlas repo-settings.md, mismatch row 1
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and read «Default merge style» | It shows «Create merge commit» |
| 2 | Click the «Default merge style» dropdown | It offers «Create merge commit», «Rebase, then fast-forward», «Rebase, then create merge commit», «Create squash commit», «Fast-forward only» and «Manually merged» (per ticket, currently fails: the app shows no «Manually merged», mismatch row 1) |

---

### TC-SET-003 Check that branch deletion after merge is on for a new repository
**Priority:** Medium · **Area:** Repository settings · **Source:** AC4 + atlas repo-settings.md, mismatch row 2
**Preconditions:** Tester is logged in as the owner of a new test repository whose settings were never saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and read «Delete pull request branch after merge by default» | It is ticked (per ticket, currently fails: the app shows it unticked, mismatch row 2) |

---

### TC-SET-004 Check the message and saved value after updating settings
**Priority:** Medium · **Area:** Repository settings · **Source:** AC6 + atlas repo-settings.md, mismatch row 3
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and tick «Manually merged» | The box is ticked |
| 2 | Press «Update Settings» in the «Advanced Settings» section | The page reloads with the message "The repository settings have been saved." (per ticket, currently fails: the app shows «The repository settings have been updated.», mismatch row 3) |
| 3 | Reload the page | «Manually merged» is still ticked |

---

### TC-SET-005 Check that switching pull requests off hides the tab and greys the options
**Priority:** Medium · **Area:** Repository settings · **Source:** AC7 + atlas repo-settings.md
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and untick «Enable Repository Pull Requests» | The options under «Merge Styles» are greyed out |
| 2 | Press «Update Settings» in that section | The «Pull Requests» tab is gone from the repository menu and the merge options stay greyed out |
| 3 | Add `/pulls` to the repository address and open it | «Page Not Found» is shown |

---

### TC-SET-006 Check the projects mode of a new repository
**Priority:** Low · **Area:** Repository settings · **Source:** AC8 + atlas repo-settings.md, decision Decision 277
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and read «Projects Mode (which kinds of projects to show)» | It shows «All projects» |

---

### TC-SET-007 Check that a disallowed merge style is not kept as the default
**Priority:** Medium · **Area:** Repository settings · **Source:** past bug B-2300 + atlas repo-settings.md, see Also seen
**Preconditions:** Tester is logged in as the owner of a new test repository with one open pull request (add a file with «Create a new branch for this commit and start a pull request.»).

| # | Step | Expected |
|---|---|---|
| 1 | In «Advanced Settings» choose «Create squash commit» as «Default merge style» and press «Update Settings» | «Default merge style» shows «Create squash commit» |
| 2 | Untick «Create squash commit», press «Update Settings» and read «Default merge style» | It shows a style that is still ticked, or the save is refused (currently fails: the app shows «Create squash commit», see Also seen) |
| 3 | Open the pull request and open the menu next to the merge button | The menu has no «Create squash commit» and the button shows «Create merge commit» |

---

### TC-SET-008 Check that merge settings survive switching pull requests off and on
**Priority:** High · **Area:** Repository settings · **Source:** past bug B-1478 + atlas repo-settings.md, see Also seen
**Preconditions:** Tester is logged in as the owner of a new test repository.

| # | Step | Expected |
|---|---|---|
| 1 | In «Advanced Settings» untick «Create squash commit», choose «Rebase, then fast-forward» as «Default merge style», press «Update Settings» | Both changes are shown after the reload |
| 2 | Untick «Enable Repository Pull Requests» and press «Update Settings» | The greyed options still show the choices just saved (currently fails: the app shows «Fast-forward only» and all styles ticked, see Also seen) |
| 3 | Tick «Enable Repository Pull Requests» and press «Update Settings» | «Create squash commit» is unticked and «Default merge style» shows «Rebase, then fast-forward» (currently fails: the app shows changed values, see Also seen) |
| 4 | Read «Delete pull request branch after merge by default» | It is unticked, as it was before pull requests were switched off (currently fails: the app shows it ticked, see Also seen) |

---

### TC-SET-009 Check that an older settings page does not undo newer changes
**Priority:** High · **Area:** Repository settings · **Source:** past bugs B-2337, B-2289 + atlas repo-settings.md, see Also seen
**Preconditions:** Tester is logged in as the owner of a new test repository, with «Advanced Settings» open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the second tab untick «Enable Repository Releases» and press «Update Settings» | The «Releases» tab is gone from the repository menu |
| 2 | In the first tab, without reloading, press «Update Settings» | The newer change is kept or a conflict warning is shown (currently fails: the app shows «The repository settings have been updated.» and turns releases on again, see Also seen) |
| 3 | Reload the page | «Enable Repository Releases» is unticked (currently fails: the app shows it ticked, see Also seen) |

---

### TC-SET-010 Check that another user cannot reach the repository settings
**Priority:** High · **Area:** Repository settings · **Source:** past bugs B-2449, B-2642, B-1406 + atlas repo-settings.md (inferred, not checked live)
**Preconditions:** Tester is logged in as a second user who is not a collaborator (register one with a new test email in a second browser); the owner has a new public test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the owner's repository | No «Settings» tab is shown |
| 2 | Add `/settings` to the repository address and open it | «Advanced Settings» is not shown |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: the dropdown offers every merge style, including «Manually merged» | Five styles; no «Manually merged», even when it is ticked and saved. The pull request merge menu does list it | mismatch | Is «Manually merged» meant to be selectable as default? |
| 2 | AC4: delete branch after merge is ticked on a new repository | Unticked | mismatch | Which default is intended? |
| 3 | AC6: "The repository settings have been saved." | «The repository settings have been updated.» | mismatch | Which wording is correct? |
## Answered by the team
AC8: Decision 277: new repositories start on «All projects» (replaces Decision 116); the ticket text is out of date.

## Already covered
- AC2: C4009: reuse
- AC5: C3191: update: step 3 says to check «Allow edits from maintainers by default», but it is already ticked on a new repository, so clicking it unticks it. The step has to only read it.

## Risks covered
- Disallowed default merge style: B-2300: TC-SET-007 (settings keep it; the merge button did not pre-select it)
- Settings changed by switching pull requests off and on: B-1478: TC-SET-008
- Older form overwrites newer values: B-2337, B-2289: TC-SET-009
- Value lost after save and reload: many "lost after a reload" bugs (for example B-2698): TC-SET-004
- User without rights changes things: B-2449, B-2642, B-1406: TC-SET-010
- Feature tab stays after switching the feature off: B-517: old case C3944 (live: the tab was gone on reload)
- Template checkbox not persisting: B-2788: not relevant: it is in Basic Settings, which this ticket does not change

## Also seen
- related to AC7: likely defect (high): after switching pull requests off and saving, the default merge style changed from "Create squash commit" to "Fast-forward only"; squash, delete branch and autodetect became ticked, and stayed so after switching on again (TC-SET-008). Are merge settings meant to be kept?
- related to AC6: likely defect (high): a settings page opened earlier and saved unchanged turned releases on again, with no warning (TC-SET-009). Is a conflict check wanted?
- related to AC3: likely defect (low): the default merge style can be unticked and is still shown as default; the merge button fell back to "Create merge commit" (TC-SET-007). Is the save meant to be refused or the default changed?
- related to AC1: «Issues» has two checkboxes, «Use Built-In Issue Tracker» and «Use External Issue Tracker», and no separate on/off switch for issues.
- related to AC1: the repository has an «Actions» tab, and «Advanced Settings» has no switch for it.

## Not checked, and why
- TC-SET-010: access by another user was not checked live (no second user was set up in this run).
- Switching «Code», «Issues», «Projects», «Releases» or «Packages» off and checking their tabs: not asked by a criterion (releases was only used for the two-tab check).
- External wiki and external issue tracker fields, «Ignore Whitespace for Conflicts», «Default target branch for new pull requests», update-by-merge/rebase checkboxes: not part of the criteria.
- Actually merging a pull request with each style: not part of the criteria.
- Signing, administrator, mirror and basic settings sections: outside the ticket.

## Test data
Created: repository reconqa-256dd2d5 (with one branch and pull request #1). Deleted: the repository. Left: none.
