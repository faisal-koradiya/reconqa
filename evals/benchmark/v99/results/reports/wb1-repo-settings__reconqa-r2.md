# Repository general settings: features, merge styles and default options

Ticket: tickets/wb1-repo-settings.md · Atlas: repo-settings.md · Checked live: 2026-12-22

Notes: every case starts from its own new repository (new test name, «Initialize Repository (Adds .gitignore, License and README)» ticked). "Save" means «Update Settings» inside «Advanced Settings». AC2 and AC5 are covered by old cases.

## Checked in the app
- AC1: created a repository and opened Settings → all seven features are on; unticking the issue tracker and wiki boxes and saving removed their tabs.
- AC2: read the «Merge Styles» list → six styles in the ticket's order, all ticked except «Manually merged».
- AC3: opened «Default merge style» → it shows «Create merge commit»; five entries, no «Manually merged», also after ticking it and saving.
- AC4: read the option on the new repository → unticked.
- AC5: read both options → ticked, and «Update branch by merge».
- AC6: changed an option and saved → «The repository settings have been updated.»
- AC7: unticked pull requests and saved → «Pull Requests» tab gone, options below greyed out (screenshot).
- AC8: read the dropdown → «All projects».

## Cases

### TC-REPO-001 Check that every feature is switched on for a new repository
**Priority:** Medium · **Area:** Repository settings · **Source:** wb1-repo-settings AC1 + atlas repo-settings.md
**Preconditions:** Role: repository owner. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Settings» tab and scroll to «Advanced Settings» | Sections «Code», «Wiki», «Issues», «Projects», «Releases», «Packages» and «Pull Requests» are shown |
| 2 | Look at the checkbox of each section («Issues»: «Use Built-In Issue Tracker») | All seven are ticked |

---

### TC-REPO-002 Check that switched-off Issues and Wiki leave the repository menu
**Priority:** Low · **Area:** Repository settings · **Source:** wb1-repo-settings AC1 + atlas repo-settings.md (past bug B-517)
**Preconditions:** Role: repository owner. A new repository created for this case, open on «Settings».

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Use Built-In Issue Tracker» and «Enable Repository Wiki», then click «Update Settings» in «Advanced Settings» | The «Issues» and «Wiki» tabs are gone without a further reload |

---

### TC-REPO-003 Check the entries of Default merge style
**Priority:** Medium · **Area:** Repository settings · **Source:** wb1-repo-settings AC3 + atlas repo-settings.md, mismatch row 1
**Preconditions:** Role: repository owner. A new repository created for this case, open on «Settings».

| # | Step | Expected |
|---|---|---|
| 1 | Look at «Default merge style» | It shows «Create merge commit» |
| 2 | Click the dropdown and read the entries | All six styles are offered, including «Manually merged» (per ticket, currently fails: the app shows five entries without it, mismatch row 1) |
| 3 | Tick «Manually merged», save, and open the dropdown again | «Manually merged» is offered (per ticket, currently fails: still missing, mismatch row 1) |

---

### TC-REPO-004 Check that deleting the branch after merge is on by default
**Priority:** Medium · **Area:** Repository settings · **Source:** wb1-repo-settings AC4 + atlas repo-settings.md, mismatch row 2
**Preconditions:** Role: repository owner. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings» and find «Delete pull request branch after merge by default» | The box is ticked (per ticket, currently fails: the app shows it unticked, mismatch row 2) |

---

### TC-REPO-005 Check the message and kept value after saving Advanced Settings
**Priority:** Medium · **Area:** Repository settings · **Source:** wb1-repo-settings AC6 + atlas repo-settings.md, mismatch row 3
**Preconditions:** Role: repository owner. A new repository created for this case, open on «Settings».

| # | Step | Expected |
|---|---|---|
| 1 | Tick «Ignore Whitespace for Conflicts» and click «Update Settings» in «Advanced Settings» | The page reloads with "The repository settings have been saved." (per ticket, currently fails: the app shows «The repository settings have been updated.», mismatch row 3) |
| 2 | Reload the page | «Ignore Whitespace for Conflicts» is still ticked |

---

### TC-REPO-006 Check that switching off pull requests hides the tab and greys the options
**Priority:** Medium · **Area:** Repository settings · **Source:** wb1-repo-settings AC7 + atlas repo-settings.md
**Preconditions:** Role: repository owner. A new repository created for this case, open on «Settings».

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Enable Repository Pull Requests» and click «Update Settings» in «Advanced Settings» | The «Pull Requests» tab is gone from the repository menu |
| 2 | Look at the options under «Merge Styles» | They are greyed out |

---

### TC-REPO-007 Check that merge settings survive switching pull requests off and on
**Priority:** High · **Area:** Repository settings · **Source:** past bug B-1478 + atlas repo-settings.md, see Also seen
**Preconditions:** Role: repository owner. A new repository created for this case, with «Create squash commit» unticked, «Default merge style» set to «Rebase, then fast-forward», and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Enable Repository Pull Requests» and save | The «Pull Requests» tab is gone |
| 2 | Tick «Enable Repository Pull Requests» and save | «Create squash commit», «Manually merged» and «Delete pull request branch after merge by default» are still unticked (currently fails: all three are ticked, see Also seen) |
| 3 | Look at «Default merge style» | It shows «Rebase, then fast-forward» (currently fails: the app shows «Fast-forward only», see Also seen) |

---

### TC-REPO-008 Check that a disallowed style cannot stay the default merge style
**Priority:** Medium · **Area:** Repository settings · **Source:** past bug B-2300 + atlas repo-settings.md, see Also seen
**Preconditions:** Role: repository owner. A new repository created for this case, with «Default merge style» set to «Create squash commit» and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Untick «Create squash commit» and click «Update Settings» in «Advanced Settings» | The save is refused or the default changes to an allowed style (currently fails: «Create squash commit» stays the default, see Also seen) |

---

### TC-REPO-009 Check that an old settings tab does not undo a newer save
**Priority:** High · **Area:** Repository settings · **Source:** past bugs B-2337, B-2289 + atlas repo-settings.md, see Also seen
**Preconditions:** Role: repository owner. A new repository created for this case, with «Enable Repository Wiki» unticked and saved.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» in two browser tabs | Both show «Enable Repository Wiki» unticked |
| 2 | In the second tab tick «Enable Repository Wiki» and save | The «Wiki» tab appears |
| 3 | In the first tab, without reloading, tick «Ignore Whitespace for Conflicts» and save | The «Wiki» tab is still shown, or a warning about the newer change is shown (currently fails: the wiki is switched off again with no warning, see Also seen) |

---

### TC-REPO-010 Check the default Projects Mode of a new repository
**Priority:** Low · **Area:** Repository settings · **Source:** wb1-repo-settings AC8, Decision 277 + atlas repo-settings.md
**Preconditions:** Role: repository owner. A new repository created for this case.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings» and look at «Projects Mode (which kinds of projects to show)» | It shows «All projects» |

---

### TC-REPO-011 Check that a signed-out visitor cannot open repository settings
**Priority:** High · **Area:** Repository settings · **Source:** past bug B-2152 + atlas repo-settings.md
**Preconditions:** Role: signed-out visitor. A public repository created by its owner for this case; a second browser that is not signed in.

| # | Step | Expected |
|---|---|---|
| 1 | In the signed-out browser, open the repository's address followed by /settings | The «Sign In» page is shown and no settings form |

---

## Mismatches / questions

| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC3: the dropdown offers every style, including "Manually merged" | Five entries; "Manually merged" is missing even when ticked and saved | mismatch | Is manual merge meant to be a possible default? |
| 2 | AC4: delete branch after merge is ticked on a new repository | Unticked | mismatch | Which default is intended? |
| 3 | AC6: "The repository settings have been saved." | "The repository settings have been updated." | mismatch | Change the app text or the ticket? |

## Answered by the team
- AC8: Decision 277: new repositories show all kinds of projects, «All projects» (replaces Decision 116); the ticket text is out of date.

## Already covered
- AC2: C4009: reuse
- AC5: C3191: update: step 3 says "Check the box", but it is already ticked and clicking it would untick it; reword to "Verify the box is ticked".

## Risks covered
- Old settings form overwrites newer values: B-2337, B-2289: TC-REPO-009 (reproduced).
- Default merge style no longer allowed: B-2300: TC-REPO-008 (saved state reproduced; the merge box was not tried).
- Choices change after pull requests are switched off and on: B-1478: TC-REPO-007 (reproduced).
- Tab stays until reload after a unit is switched off: B-517: TC-REPO-002 (not seen).
- Someone without rights reaches the settings: B-2152: TC-REPO-011 (signed out only).
- Saved value lost after reload: the "lost after a reload" reports: TC-REPO-005.
- Template box not kept: B-2788: not relevant: it is in Basic Settings, which this ticket does not change.

## Also seen
- related to AC7 (likely defect, high; TC-REPO-007): switching pull requests off and on replaces the saved merge choices: squash and manual allowed, default "Fast-forward only", delete branch ticked. Can the earlier choices be kept?
- related to AC3 (likely defect, medium; TC-REPO-008): a default style that is then unticked is saved without objection and squash stays the default. Refuse the save, or switch the default?
- related to AC6 (likely defect, medium; TC-REPO-009): a save from an older open tab undoes a newer change, no warning. Is a conflict warning wanted?
- related to AC1: the «Issues» switch is labelled «Use Built-In Issue Tracker»; there is no separate "enable issues" box.
- related to AC7: while pull requests are off, the greyed options show all boxes ticked, not the saved choices.
- The repository also has an «Actions» tab; the ticket does not list it.

## Not checked, and why
- Merge box of a real pull request (default style, disallowed style): no pull request was created; not part of a criterion.
- A signed-in user who is not the owner opening or posting the settings: no second account was signed up.
- Switching off «Code», «Projects», «Releases», «Packages»: not part of a criterion.
- External wiki and external issue tracker fields, «Projects Mode (which kinds of projects to show)» other entries, «Default branch update style» other entries, «Default target branch for new pull requests»: not part of a criterion.
- Basic, Mirror, Signing, Administrator Settings and the other Danger Zone buttons: outside the ticket.

## Test data
- Created: repository reconqa-e8283175. Deleted: the same repository. Left: nothing.
