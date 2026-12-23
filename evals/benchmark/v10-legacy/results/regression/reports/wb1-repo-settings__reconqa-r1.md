# Repository general settings: features, merge styles and default options

Ticket: tickets/wb1-repo-settings.md · Atlas: repo-settings.md · Checked live: 2026-12-22

"New repository" in these cases means one just created at «New Repository» with «Initialize Repository (Adds .gitignore, License and README)» ticked. «Advanced Settings» is under «Settings» > «Repository».

<!-- reconqa:summary (made by a script; edit the sections below instead) -->
## Summary

**3 questions for the team · 3 likely bugs · 10 test cases (6 expected to fail today) · 2 old cases (1 to reuse, 1 to update)**

1. **Ask your team:**
   - Ticket: AC3: the dropdown offers every style, including "Manually merged" **App:** Five styles; «Manually merged» is missing, even when ticked **→ Can «Manually merged» be a default, or is the ticket wrong?**
   - Ticket: AC4: the delete-branch option is ticked on a new repository **App:** «Delete pull request branch after merge by default» is unticked **→ Which default is intended?**
   - Ticket: AC6: "The repository settings have been saved." **App:** «The repository settings have been updated.» **→ Which wording is right?**
2. **Look at these first, they may be bugs:**
   - related to AC3: likely defect (medium): after unticking and saving «Create squash commit», «Default merge style» still shows it (TC-SET-007).
   - related to AC7: likely defect (high): switching pull requests off, saving, then on again changes the saved default to «Fast-forward only» and ticks «Manually merged», delete-branch and autodetect (TC-SET-008).
   - related to AC6: likely defect (high): a settings tab opened before another save brings the old values back on save, with no warning (TC-SET-009).
3. **Update 1 old case:** see "Already covered".
4. **Run the test cases** with `/reconqa:run-cases`.

<!-- /reconqa:summary -->

## Checked in the app
- AC1: opened «Advanced Settings» of a new repository → seven feature headings, each with a ticked checkbox.
- AC2: read «Merge Styles» → six styles in the ticket's order, all ticked except «Manually merged».
- AC3: opened «Default merge style», then ticked «Manually merged» and opened it again → it shows «Create merge commit»; five options both times, no «Manually merged».
- AC4: read «Delete pull request branch after merge by default» → unticked.
- AC5: read both controls → ticked, and «Update branch by merge».
- AC6: changed options and pressed «Update Settings» → page reloaded with «The repository settings have been updated.»
- AC7: unticked «Enable Repository Pull Requests» and saved → no «Pull Requests» tab in the repository menu; options below greyed out.
- AC8: read «Projects Mode (which kinds of projects to show)» → «All projects».

### TC-SET-001 Check that a new repository has every feature switched on
**Priority:** Medium · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC1 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» of the repository and scroll to «Advanced Settings» | The headings «Code», «Wiki», «Issues», «Projects», «Releases», «Packages» and «Pull Requests» are shown |
| 2 | Look at «Access source code, files, commits and branches.», «Enable Repository Wiki» and «Use Built-In Issue Tracker» | All three are ticked |
| 3 | Look at «Enable Projects», «Enable Repository Releases», «Enable Repository Packages Registry» and «Enable Repository Pull Requests» | All four are ticked |

### TC-SET-002 Check that the default merge style list offers every merge style
**Priority:** Medium · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC3, mismatch row 1 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and read «Default merge style» | It shows «Create merge commit» |
| 2 | Click the «Default merge style» dropdown | «Create merge commit», «Rebase, then fast-forward», «Rebase, then create merge commit», «Create squash commit», «Fast-forward only» are offered |
| 3 | Look for «Manually merged» in the same list | «Manually merged» is offered (per ticket, currently fails: the app shows only the five other styles, mismatch row 1) |

### TC-SET-003 Check that deleting the branch after merge is on by default
**Priority:** Medium · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC4, mismatch row 2 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and look at «Delete pull request branch after merge by default» | It is ticked (per ticket, currently fails: the app shows it unticked, mismatch row 2) |

### TC-SET-004 Check that saved options are confirmed and kept after reload and a second save
**Priority:** High · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC6, mismatch row 3 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | In «Advanced Settings» untick «Enable Projects», tick «Ignore Whitespace for Conflicts», press the section's «Update Settings» | The page reloads with the message "The repository settings have been saved." (per ticket, currently fails: the app shows «The repository settings have been updated.», mismatch row 3) |
| 2 | Reload the page | «Enable Projects» is unticked and «Ignore Whitespace for Conflicts» is ticked |
| 3 | Press «Update Settings» again without changing anything, then reload | «Enable Projects» is unticked and «Ignore Whitespace for Conflicts» is ticked |

### TC-SET-005 Check that switching pull requests off hides the tab and greys out merge options
**Priority:** Medium · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC7 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | In «Advanced Settings» untick «Enable Repository Pull Requests» and press «Update Settings» | The repository menu has no «Pull Requests» tab (the «Pull Requests» link in the top bar stays) |
| 2 | Scroll to «Merge Styles» | The merge style checkboxes and the options below them are greyed out |

### TC-SET-006 Check the projects mode of a new repository
**Priority:** Medium · **Area:** SET · **Source:** tickets/wb1-repo-settings.md AC8, Decision 277 + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Advanced Settings» and read «Projects Mode (which kinds of projects to show)» | It shows «All projects» |

### TC-SET-007 Check that the default merge style cannot stay on a style that is switched off
**Priority:** Medium · **Area:** SET · **Source:** past bug B-2300, see Also seen + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | In «Advanced Settings» choose «Create squash commit» in «Default merge style» | The dropdown shows «Create squash commit» |
| 2 | Untick «Create squash commit» under «Merge Styles» and press «Update Settings» | «Default merge style» shows a style that is still ticked (currently fails: the app shows «Create squash commit», see Also seen) |

### TC-SET-008 Check that pull request options survive switching pull requests off and on
**Priority:** High · **Area:** SET · **Source:** past bug B-1478, see Also seen + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case, with «Default merge style» set to «Create squash commit» and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Enable Repository Pull Requests» and press «Update Settings» | The message «The repository settings have been updated.» is shown |
| 2 | Tick «Enable Repository Pull Requests» and press «Update Settings» | «Default merge style» shows «Create squash commit» (currently fails: the app shows «Fast-forward only», see Also seen) |
| 3 | Look at «Manually merged» and «Delete pull request branch after merge by default» | Both are unticked, as before (currently fails: the app shows both ticked, see Also seen) |

### TC-SET-009 Check that an old settings tab does not undo a newer save
**Priority:** High · **Area:** SET · **Source:** past bugs B-2337 and B-2289, see Also seen + atlas repo-settings.md
**Preconditions:** Role: repository owner, logged in. A new repository created for this case, with «Advanced Settings» open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In tab 1 untick «Create squash commit» and press «Update Settings» | The message «The repository settings have been updated.» is shown |
| 2 | In tab 2, without reloading, untick «Enable Repository Wiki» and press «Update Settings» | The «Wiki» tab is gone from the repository menu |
| 3 | Look at «Create squash commit» | It is unticked (currently fails: the app shows it ticked, see Also seen) |

### TC-SET-010 Check that a user without owner rights cannot reach the settings
**Priority:** High · **Area:** SET · **Source:** past bug B-2152 + atlas repo-settings.md (inferred, not checked live)
**Preconditions:** Role: a second user who is not a collaborator (register one with a new test email in a second browser). The owner has created a public repository for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository as the second user | No «Settings» tab is shown in the repository menu |
| 2 | Type the repository address followed by /settings in the address bar | «Advanced Settings» is not shown |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: the dropdown offers every style, including "Manually merged" | Five styles; «Manually merged» is missing, even when ticked | mismatch | Can «Manually merged» be a default, or is the ticket wrong? |
| 2 | AC4: the delete-branch option is ticked on a new repository | «Delete pull request branch after merge by default» is unticked | mismatch | Which default is intended? |
| 3 | AC6: "The repository settings have been saved." | «The repository settings have been updated.» | mismatch | Which wording is right? |

## Answered by the team
- AC8: Decision 277: new repositories start on «All projects» (it replaces Decision 116); the ticket text is out of date.

## Already covered
- AC2: C4009: reuse
- AC5: C3191: update: step 3 says to tick «Allow edits from maintainers by default», which is already ticked on a new repository, so following it can untick it; read the value instead.

## Risks covered
- Default merge style left on a disallowed style: B-2300: TC-SET-007
- Older settings page overwrites newer values: B-2337, B-2289, B-708: TC-SET-009
- Pull request options change after switching off and on: B-1478: TC-SET-008
- Value lost after save and reload, or reset by a second save: B-2788, B-1275: TC-SET-004
- Switched-off tab stays until reload: B-517: not seen with the wiki; TC-SET-009 step 2 and TC-SET-005 catch it
- Settings changed or reached without rights: B-2152: TC-SET-010
- Read-only users editing project boards: B-1406, B-2642: not relevant: board screens, not these settings
- Merge button text cut on narrow windows: B-307: not relevant: pull request page, not these settings

## Also seen
- related to AC1: «Issues» has two checkboxes, «Use Built-In Issue Tracker» and «Use External Issue Tracker», rather than one switch.
- related to AC3: likely defect (medium): after unticking and saving «Create squash commit», «Default merge style» still shows it (TC-SET-007).
- related to AC7: likely defect (high): switching pull requests off, saving, then on again changes the saved default to «Fast-forward only» and ticks «Manually merged», delete-branch and autodetect (TC-SET-008).
- related to AC6: likely defect (high): a settings tab opened before another save brings the old values back on save, with no warning (TC-SET-009).

## Not checked, and why
- TC-SET-010 (second user without rights): not run live; it needs a second account.
- The merge box on a real pull request after TC-SET-007 (whether merging fails): no pull request was created.
- The options of «Projects Mode (which kinds of projects to show)», «Default target branch for new pull requests» and «Default branch update style»: not opened.
- External wiki and external issue tracker fields: not part of the criteria.
- Basic, mirror, signing, administrator and avatar sections, and the «Danger Zone» apart from deleting the test repository: outside the ticket.

## Test data
- Created: repository reconqa-87ae9d2c. Deleted: the same repository. Left: nothing.
