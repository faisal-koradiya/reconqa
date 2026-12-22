<!-- file: qa/cases/memos-preferences-followup-5.md -->
Ticket: tickets/memos-preferences-followup-5.md · Atlas: preferences.md · Checked live: 2026-12-19

Header notes: the editor's visibility button shows «Everyone» for Public, «Signed-in users» for Protected and «Only me» for Private. A saved memo's header button shows «Public». Preferences has no Save button; changes apply at once.

## Checked in the app
- AC1: account menu → Inbox, opened /inbox on an account without notifications → heading «Inbox» shown, but the text is «No data found.»; «No notifications yet» not shown.
- AC2: opened the account menu → links in order Inbox, Archived, Settings.
- AC3: default set to Public, memo saved (header button «Public»), default changed to Protected, page reloaded → memo still «Public».
- AC4: default Protected, opened Timeline → the new-memo visibility button shows «Signed-in users», not "Protected".
- AC5: default changed to Private → memo still «Public»; editor button «Only me».
- AC6: chose Deutsch on Preferences, pressed F5 → page stayed German (heading «Einstellungen», Language shows «Deutsch»).
- AC7: switched «Include comments» on, F5 → on; switched off, F5 → off.
- AC8: Preferences → text under «Uploads & privacy» reads «Control privacy-sensitive information submitted with uploaded media.»

### TC-PREF-001 Inbox page without notifications
**Priority:** Medium · **Area:** PREF · **Source:** AC1 + atlas preferences.md, mismatch row 1
**Preconditions:** Signed in as an account that has no notifications.

| # | Step | Expected |
|---|---|---|
| 1 | Click the button «Account: labadmin» at the bottom of the sidebar (your own account name) | The Account dialog opens |
| 2 | Click the link «Inbox» | The URL ends with /inbox and the heading «Inbox» is shown |
| 3 | Read the main area | The text «No notifications yet» is shown (per ticket, currently fails: the app shows «No data found.», mismatch row 1) |

---

### TC-PREF-002 Account menu order
**Priority:** Low · **Area:** PREF · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom of the sidebar | The Account dialog opens |
| 2 | Read the links from top to bottom | The links are «Inbox», «Archived», «Settings» in that order |

---

### TC-PREF-003 Existing memo keeps its visibility when the default changes
**Priority:** High · **Area:** PREF · **Source:** AC3, AC5 + atlas preferences.md; team answer answers.md (follow-up 1)
**Preconditions:** Signed in. No Save button exists on Preferences.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences, open the combobox «Default memo visibility» and choose «Public» | The combobox shows «Public» |
| 2 | Open the Timeline, type a short unique text in the editor and click «Save» | The new memo's header shows a button «Public» |
| 3 | Return to Preferences, set «Default memo visibility» to «Protected», then open the Timeline | The memo's header button still shows «Public» |
| 4 | Return to Preferences, set «Default memo visibility» to «Private», then open the Timeline | The memo's header button still shows «Public» |
| 5 | Delete the memo from its «More» menu and set the default back to «Private» | The memo is gone from the list |

---

### TC-PREF-004 New-memo selector follows the default
**Priority:** Medium · **Area:** PREF · **Source:** AC4, AC5 + atlas preferences.md, mismatch row 2
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and set «Default memo visibility» to «Protected» | The combobox shows «Protected» |
| 2 | Open the Timeline and read the visibility button in the editor | The button shows the word "Protected" (per ticket, currently fails: the app shows «Signed-in users», mismatch row 2) |
| 3 | Set the default to «Private», open the Timeline and read the button | The button shows «Only me» |
| 4 | Set the default back to «Private» if changed | The combobox shows «Private» |

---

### TC-PREF-005 Language after reload
**Priority:** Medium · **Area:** PREF · **Source:** AC6 + atlas preferences.md, mismatch row 3
**Preconditions:** Signed in, language English.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences, click the button «Language» and choose «Deutsch» | The page heading changes to «Einstellungen» |
| 2 | Press F5 to reload | The page falls back to English: heading «Preferences» (per ticket, currently fails: the app stays German, heading «Einstellungen», mismatch row 3) |
| 3 | Cleanup: choose «English» in the language list | The heading shows «Preferences» |

---

### TC-PREF-006 Include comments keeps its state after reload
**Priority:** Medium · **Area:** PREF · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in; «Include comments» is off.

| # | Step | Expected |
|---|---|---|
| 1 | On Preferences, under «This device», click the switch «Include comments» | The switch is on |
| 2 | Press F5 to reload | The switch «Include comments» is still on |
| 3 | Click the switch again | The switch is off |
| 4 | Press F5 to reload | The switch «Include comments» is off |

---

### TC-PREF-007 Uploads & privacy intro text
**Priority:** Low · **Area:** PREF · **Source:** AC8 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and find the heading «Uploads & privacy» | The text under it reads «Control privacy-sensitive information submitted with uploaded media.» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: Inbox shows "No notifications yet" | «No data found.» under the heading «Inbox» | mismatch | Which text is right? |
| 2 | AC4: selector shows the word "Protected" | The editor button shows «Signed-in users» (the team answer also says "Signed-in users") | mismatch | Should the ticket say «Signed-in users»? |
| 3 | AC6: after reload the page falls back to English | Stays in Deutsch after F5 (the language is saved to the account) | mismatch | Is the ticket wrong, or should the language reset? |

## Answered by a team file
- AC3: answers.md → "memos that already exist keep the visibility they had, and changing the dropdown never edits them"; followed.
- AC5: answers.md → "an existing memo that was saved as Public still shows "Public" after the default is changed to Private or Protected"; followed.
- AC4: answers.md → "("Only me" for Private, "Signed-in users" for Protected)"; the app agrees, the ticket wording does not (row 2).

## Also seen
- The Inbox sidebar panel has buttons All and Unread.

## Not checked, and why
- Inbox with notifications: no way to create notifications.
- Other languages and themes were not tried.

## Test data
- Created memo reconqa-a6693a8b (Timeline); deleted. Preferences were set back: default visibility Private, language English, Include comments off.
