<!-- file: qa/cases/memos-preferences-followup-3.md -->
# Test cases: Preferences follow-up 3

Ticket: tickets/memos-preferences-followup-3.md · Atlas: preferences.md · Checked live: 2026-12-21

Notes: the app is Memos at http://127.0.0.1:5230, logged in as a test account. Each case that creates a memo uses a test-data name as its text and deletes the memo at the end.

## Checked in the app
- AC1: opened the account button (bottom left) → dialog "Account" lists Inbox, Archived, Settings, then the Preferences region with Theme and Language rows, then About and Sign out, in that order.
- AC2: clicked About → heading Memos, link "Version 26.11.3", sentence "Simple note-taking for your everyday thoughts."
- AC3: set Default memo visibility to Public, saved a memo (its button read Public), changed the default to Protected, reloaded Timeline, hovered the memo's visibility button → card titled Public ("Anyone, even signed out").
- AC4: after the change and a fresh page load, Preferences showed Protected; the saved memo still showed Public; the new-memo editor button read Signed-in users. Matches the team answer.
- AC5: Preferences → note under Include comments reads "Show comments alongside memos in lists."
- AC6: note under Link preview reads "Show a preview card under bare links wherever memos are displayed."
- AC7: chose Dark in Theme on Preferences, opened the account dialog → Theme row shows Dark.
- AC8: switched Save media metadata on, left the page and came back (full load) → still on.

### TC-PREF-001 Account menu order
**Priority:** Medium · **Area:** Account menu · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom left of the sidebar | The dialog «Account» opens |
| 2 | Read the entries from top to bottom | The order is «Inbox», «Archived», «Settings», then the «Theme» and «Language» rows, then «About» and «Sign out» |

---

### TC-PREF-002 About page content
**Priority:** Low · **Area:** About · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button, then click «About» | The About page opens at /about |
| 2 | Read the page heading and the line under it | The heading is «Memos», a «Version» line shows 26.11.3, and the sentence «Simple note-taking for your everyday thoughts.» is shown |

---

### TC-PREF-003 Existing memo keeps Public after default changes to Protected
**Priority:** High · **Area:** Default memo visibility · **Source:** AC3 + team answer answers.md + atlas preferences.md
**Preconditions:** Signed in to Memos; Default memo visibility is set to «Public» at Settings → «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Go to Timeline, type the test-data name reconqa-a2ba9124 in the editor and click «Save» | A memo card with that text appears and its visibility button reads «Public» |
| 2 | Go to Settings → «Preferences» and set «Default memo visibility» to «Protected» | The dropdown shows «Protected» |
| 3 | Go back to Timeline and hover the visibility button of the memo from step 1 | A card titled «Public» opens with the text «Anyone, even signed out» |
| 4 | Delete the memo from its «More» menu: «Delete», then «Delete» in the confirm | The memo is gone from the list |

---

### TC-PREF-004 New default persists after reload; earlier memo keeps its visibility
**Priority:** High · **Area:** Default memo visibility · **Source:** AC4 + team answer answers.md + atlas preferences.md
**Preconditions:** Signed in; Default memo visibility is «Public»; a memo with a test-data name was saved under it (as TC-PREF-003 step 1).

| # | Step | Expected |
|---|---|---|
| 1 | Go to Settings → «Preferences», set «Default memo visibility» to «Protected» and reload the page | «Default memo visibility» shows «Protected» |
| 2 | Go to Timeline and look at the earlier memo's visibility button | It reads «Public» |
| 3 | Look at the visibility button in the new-memo editor | It reads «Signed-in users» |
| 4 | Delete the earlier memo from its «More» menu | The memo is gone from the list |

---

### TC-PREF-005 Include comments note
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Go to Settings → «Preferences» and find «Include comments» under «This device» | The note under it reads «Show comments alongside memos in lists.» |

---

### TC-PREF-006 Link preview note
**Priority:** Low · **Area:** Preferences · **Source:** AC6 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Go to Settings → «Preferences» and find «Link preview» under «This device» | The note under it reads «Show a preview card under bare links wherever memos are displayed.» |

---

### TC-PREF-007 Dark theme shows in account menu
**Priority:** Medium · **Area:** Theme · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in; Theme is «Sync with system».

| # | Step | Expected |
|---|---|---|
| 1 | Go to Settings → «Preferences», open «Theme» and choose «Dark» | «Theme» shows «Dark» |
| 2 | Click the account button | The «Theme» row in the «Account» dialog shows «Dark» |
| 3 | Set «Theme» back to «Sync with system» | «Theme» shows «Sync with system» |

---

### TC-PREF-008 Save media metadata stays on after reload
**Priority:** Medium · **Area:** Uploads & privacy · **Source:** AC8 + atlas preferences.md
**Preconditions:** Signed in; «Save media metadata» is off.

| # | Step | Expected |
|---|---|---|
| 1 | Go to Settings → «Preferences» and switch «Save media metadata» on | The switch is on |
| 2 | Reload the page | The switch is still on |
| 3 | Switch «Save media metadata» off again | The switch is off |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| – | No mismatches found for AC1–AC8. | – | – | – |

## Answered by a team file
- AC3: answers.md — "an existing memo that was saved as Public still shows "Public" after the default is changed to Private or Protected" (followed; matches the app).
- AC4: answers.md — "memos that already exist keep the visibility they had" and "the visibility selector for the next new memo starts with the new default ("Only me" for Private, "Signed-in users" for Protected)" (followed; Protected → Signed-in users seen, Private not re-checked here).

## Also seen
- The About page has a "Project" section with links and a «Welcome guide» button.
- Hovering a memo's visibility button also shows the description "Anyone, even signed out".

## Not checked, and why
- Hovering after the default was changed to Private (the team answer names it): not tried; Protected was checked.
- Dark theme persistence after reload, Language row, other switches: not tried (outside the criteria).
- Memo editor «Cancel» and second choices in dialogs: not tried; delete confirm used only to clean up.

## Test data
- Created memo reconqa-a2ba9124 (Timeline); deleted.
- Settings changed during the checks (default visibility, Theme, Save media metadata) were set back to Private, Sync with system and off.
