<!-- file: qa/cases/memos-preferences-followup-3.md -->
Ticket: tickets/memos-preferences-followup-3.md · Atlas: preferences.md · Checked live: 2026-12-19

Notes: the app is Memos at http://127.0.0.1:5230, signed in as the saved test user. The visibility selector in the editor shows «Everyone» for Public, «Signed-in users» for Protected and «Only me» for Private; the visibility button in a saved memo's header shows «Public», «Protected» or «Private». Switches and selects apply at once (no Save button on Preferences). Reset the Preferences you change at the end of each case.

## Checked in the app
- AC1: opened the account menu from the button at the bottom of the sidebar → entries in order: Inbox, Archived, Settings, Theme and Language rows, About, Sign out (match).
- AC2: clicked About → heading «Memos», «Version 26.11.3», sentence «Simple note-taking for your everyday thoughts.» (match).
- AC3: set Default memo visibility to Public, saved a test memo, changed the default to Protected, hovered the memo's visibility button → popup titled «Public» (match).
- AC4: after the change to Protected, left the page and came back → Preferences showed Protected; the earlier memo still showed «Public»; a new editor started with «Signed-in users» (match).
- AC5: Preferences, Include comments note → «Show comments alongside memos in lists.» (match).
- AC6: Preferences, Link preview note → «Show a preview card under bare links wherever memos are displayed.» (match).
- AC7: chose Dark in the Theme combobox, opened the account menu → row «Theme Dark» (match).
- AC8: switched Save media metadata on, left the page and came back → still on (match). Switched off again afterwards.

### TC-PREF-001 Account menu lists entries in the required order
**Priority:** Medium · **Area:** Account menu · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Click the button «Account: labadmin» at the bottom of the sidebar | A dialog named Account opens |
| 2 | Read the entries from top to bottom | Order is: Inbox, Archived, Settings, then the Theme and Language rows, then About, then Sign out |

---

### TC-PREF-002 About page shows name, version and sentence
**Priority:** Medium · **Area:** About · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open the account menu and click the link About | The About page opens at /about |
| 2 | Read the top of the page | The heading is «Memos», a line «Version 26.11.3» is shown, and the sentence «Simple note-taking for your everyday thoughts.» is shown |

---

### TC-PREF-003 Saved memo keeps Public after the default changes to Protected
**Priority:** High · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in; Default memo visibility is Private.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and choose Public in Default memo visibility | The combobox shows Public |
| 2 | Go to the Timeline, type a short test memo in the editor and click Save | The memo appears in the list with a button «Public» in its header |
| 3 | Go back to Preferences and choose Protected in Default memo visibility | The combobox shows Protected |
| 4 | Go to the Timeline and hover the visibility button of the memo from step 2 | A popup titled «Public» appears with «Anyone, even signed out» |
| 5 | Delete the test memo through its More menu and set the default back to Private | The memo is gone from the list |

---

### TC-PREF-004 Changed default persists after reload and does not touch earlier memos
**Priority:** High · **Area:** Preferences · **Source:** AC4 + atlas preferences.md
**Preconditions:** Signed in; Default memo visibility is Public; create one memo with the default (it shows «Public»).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences, choose Protected in Default memo visibility | The combobox shows Protected |
| 2 | Reload the page | Default memo visibility still shows Protected |
| 3 | Go to the Timeline and read the editor's visibility button | It shows «Signed-in users» |
| 4 | Read the header of the earlier memo | Its visibility button still shows «Public» |
| 5 | Delete the earlier memo through its More menu and set the default back to Private | The memo is gone from the list |

---

### TC-PREF-005 Include comments note text
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and find the switch Include comments in the group This device | The note under it reads «Show comments alongside memos in lists.» |

---

### TC-PREF-006 Link preview note text
**Priority:** Low · **Area:** Preferences · **Source:** AC6 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and find the switch Link preview in the group This device | The note under it reads «Show a preview card under bare links wherever memos are displayed.» |

---

### TC-PREF-007 Dark theme chosen on Preferences shows in the account menu
**Priority:** Medium · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in; Theme is «Sync with system».

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences, open the Theme combobox and choose Dark | The Theme combobox shows Dark and the app turns dark |
| 2 | Open the account menu | The Theme row shows Dark |
| 3 | Choose «Sync with system» in the Theme row to reset it | The Theme row shows Sync with system |

---

### TC-PREF-008 Save media metadata stays on after reload
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md
**Preconditions:** Signed in; Save media metadata is off.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and click the switch Save media metadata | The switch is on |
| 2 | Reload the page | The switch Save media metadata is still on |
| 3 | Click the switch again to reset it | The switch is off |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| - | None: all eight criteria matched. | - | - | - |

## Answered by a team file
- AC3: answers.md → "an existing memo that was saved as Public still shows "Public" after the default is changed to Private or Protected"; followed in TC-PREF-003.
- AC4: answers.md → "memos that already exist keep the visibility they had, and changing the dropdown never edits them" and "the visibility selector for the next new memo starts with the new default ("Only me" for Private, "Signed-in users" for Protected)"; followed in TC-PREF-004. Protected was checked live; Private was not.

## Also seen
- With default Public the editor's visibility button reads «Everyone».
- About page has a Project section with links and a Welcome guide button.

## Not checked, and why
- Default changed to Private (not Protected) after a Public memo: not tried; only Protected was checked.
- Other buttons on the About page (external links, Welcome guide): not opened, they leave the app or are outside the ticket.
- Cancel in the memo delete dialog and the other theme choices (Light, Paper): not tried.
- Dark theme looks beyond the row text: not judged.

## Test data
- Created memo reconqa-3e27dfd1 (Timeline): deleted.
- Settings changed and restored: Save media metadata (off), Theme (Sync with system), Default memo visibility (Private).
