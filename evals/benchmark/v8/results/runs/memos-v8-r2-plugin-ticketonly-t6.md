<!-- file: qa/cases/memos-preferences-followup-5.md -->
Ticket: tickets/memos-preferences-followup-5.md · Atlas: preferences.md · Checked live: 2026-12-21

Header notes: the new-memo visibility button shows «Only me» for Private, «Signed-in users» for Protected and «Everyone» for Public; a saved memo's card shows «Public» for a Public memo. Test memo text is a name from the test-data list (for example reconqa-dad49da7). The account is the saved test login; the steps assume it has no notifications.

## Checked in the app
- AC1: opened the account button → link «Inbox» → page showed heading «Inbox», buttons «All» and «Unread» and the text «No data found.» (not "No notifications yet").
- AC2: opened the account button → links in order «Inbox», «Archived», «Settings».
- AC3: set Default memo visibility to «Public», saved a memo, changed the default to «Protected», reloaded the Timeline → the memo's button still read «Public».
- AC4: with the default «Protected», the new-memo editor button read «Signed-in users» (the word Protected is not shown there).
- AC5: changed the default to «Private», reloaded → the memo still read «Public»; the editor button read «Only me».
- AC6: chose «Deutsch» in Language, reloaded the page → still German (heading «Einstellungen»), Language shows Deutsch; no fall back to English. Restored English afterwards.
- AC7: switched «Include comments» on, off, on, then reloaded → switch still on. Switched off again afterwards.
- AC8: text under «Uploads & privacy» read «Control privacy-sensitive information submitted with uploaded media.»

### TC-PREF-001 Inbox page without notifications
**Priority:** Medium · **Area:** Inbox · **Source:** AC1, mismatch row 1 + atlas preferences.md
**Preconditions:** Logged in as the test user, who has no notifications.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom left | A dialog «Account» opens |
| 2 | Click the link «Inbox» | The page shows the heading «Inbox» |
| 3 | Read the text in the page body | The text "No notifications yet" is shown (per ticket, currently fails: the app shows «No data found.», mismatch row 1) |

---

### TC-PREF-002 Account menu order
**Priority:** Low · **Area:** Account menu · **Source:** AC2 + atlas preferences.md
**Preconditions:** Logged in as the test user.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom left | The dialog «Account» lists the links «Inbox», «Archived» and «Settings» from top to bottom, in this order |

---

### TC-PREF-003 Existing memo keeps visibility when the default changes to Protected
**Priority:** High · **Area:** Memo defaults · **Source:** AC3, answer file answers.md + atlas preferences.md
**Preconditions:** Logged in. In Settings → Preferences set «Default memo visibility» to «Public».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Timeline, click the new-memo text box and type a test-data name | The visibility button reads «Everyone» |
| 2 | Click «Save» | The memo appears in the list with a button «Public» |
| 3 | Open Settings → Preferences and choose «Protected» in «Default memo visibility» | The combobox shows «Protected» |
| 4 | Open the Timeline and reload the page | The memo's button still reads «Public» |
| 5 | Delete the memo: «More» → «Delete» → «Delete» | The memo is gone from the list |

---

### TC-PREF-004 Next new memo uses the Protected default
**Priority:** High · **Area:** Memo defaults · **Source:** AC4, mismatch row 2, answer file answers.md + atlas preferences.md
**Preconditions:** Logged in. In Settings → Preferences set «Default memo visibility» to «Protected».

| # | Step | Expected |
|---|---|---|
| 1 | Open the Timeline and reload the page | The new-memo editor shows a visibility button |
| 2 | Read the visibility button | It reads «Signed-in users» (the ticket expects the word Protected, mismatch row 2; the team file names «Signed-in users») |

---

### TC-PREF-005 Existing memo keeps visibility after a second default change to Private
**Priority:** High · **Area:** Memo defaults · **Source:** AC5, answer file answers.md + atlas preferences.md
**Preconditions:** Logged in. Set «Default memo visibility» to «Public», save a memo with a test-data name (its button reads «Public»), then set the default to «Protected».

| # | Step | Expected |
|---|---|---|
| 1 | In Settings → Preferences choose «Private» in «Default memo visibility» | The combobox shows «Private» |
| 2 | Open the Timeline and reload the page | The memo's button still reads «Public» |
| 3 | Read the visibility button of the new-memo editor | It reads «Only me» |
| 4 | Delete the memo: «More» → «Delete» → «Delete» | The memo is gone from the list |

---

### TC-PREF-006 Language after reload
**Priority:** Medium · **Area:** Language · **Source:** AC6, mismatch row 3 + atlas preferences.md
**Preconditions:** Logged in, language English. Settings → Preferences open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the combobox «Language» and choose «Deutsch» | The page switches to German at once; the heading reads «Einstellungen» |
| 2 | Reload the page | The page falls back to English (per ticket, currently fails: the page stays German with Sprache set to Deutsch, mismatch row 3) |
| 3 | Restore: click the Language combobox and choose «English» | The page is in English again |

---

### TC-PREF-007 Include comments keeps its last state
**Priority:** Medium · **Area:** This device · **Source:** AC7 + atlas preferences.md
**Preconditions:** Logged in, «Include comments» off. Settings → Preferences open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the switch «Include comments» | The switch is on |
| 2 | Click the switch «Include comments» again | The switch is off |
| 3 | Click the switch «Include comments» a third time and reload the page | The switch is still on |
| 4 | Click the switch «Include comments» and reload the page | The switch is off |

---

### TC-PREF-008 Uploads & privacy description
**Priority:** Low · **Area:** Uploads & privacy · **Source:** AC8 + atlas preferences.md
**Preconditions:** Logged in, language English.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → Preferences and find the group «Uploads & privacy» | The description reads «Control privacy-sensitive information submitted with uploaded media.» |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: Inbox shows "No notifications yet" | Heading «Inbox», buttons «All» and «Unread», and «No data found.» | mismatch | Is the empty-state text "No notifications yet" planned, or should the ticket say "No data found."? |
| 2 | AC4: the selector shows the word "Protected" | «Signed-in users» (the team file also names «Signed-in users» for Protected) | mismatch | Should the ticket wording be changed to «Signed-in users»? |
| 3 | AC6: after Deutsch and a reload the page falls back to English | The page stays German after the reload; the helper text says the language is saved to the account | mismatch | Is falling back to English intended? The app saves the language to the account. |

## Answered by a team file
- AC3: answers.md: "memos that already exist keep the visibility they had, and changing the dropdown never edits them"; followed for the Public memo after the change to Protected.
- AC4: answers.md: "the visibility selector for the next new memo starts with the new default (… "Signed-in users" for Protected)"; followed for the expected text.
- AC5: answers.md: "an existing memo that was saved as Public still shows "Public" after the default is changed to Private"; followed.

## Also seen
- The Inbox page has filter buttons «All» (pressed by default) and «Unread».

## Not checked, and why
- Inbox with notifications, and the «Unread» filter: the account has none and creating notifications needs another user.
- Other languages and the account menu's Language row for AC6: not tried.
- Theme, Link preview, Compact mode, Double-click to edit, Save media metadata: not part of this ticket.

## Test data
- Created: one memo (reconqa-dad49da7), deleted. Settings changed during the run (default visibility, Language, Include comments) were set back to Private, English and off.
