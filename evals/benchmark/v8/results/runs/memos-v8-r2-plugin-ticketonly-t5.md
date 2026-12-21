<!-- file: qa/cases/memos-preferences-followup-4.md -->
# Test cases: Preferences follow-up 4

Ticket: tickets/memos-preferences-followup-4.md · Atlas: preferences.md · Checked live: 2026-12-21

Header notes: Group headings and labels display as written. The language name is shown in its own language in the list. In German the account menu's Theme row is labelled «Design» (value «Papier»). Visibility button texts differ by place: the editor shows «Only me» for Private and «Everyone» for Public; a saved memo's card shows «Public».

## Checked in the app
- AC1: opened Settings, Preferences → group heading «Appearance» with the exact text from the ticket (matches atlas).
- AC2: same page → «Memo defaults» group text matches exactly.
- AC3: same page → note under «Save media metadata» matches exactly.
- AC4: set Paper in the account menu, then Deutsch in its Language row → the Settings link reads «Einstellungen» and the Theme row reads «Design» with value «Papier» (row label is «Design»).
- AC5: default Public, saved memo reconqa-dd01b2dd, changed default to Private, reloaded Timeline → the memo's button still reads «Public».
- AC6: same state → the new-memo editor button reads «Only me»; the earlier memo is unchanged.
- AC7: switched «Compact mode» on, then «Include comments» on → both on, neither changed the other.
- AC8: «Link preview» was on by default; switched it off, opened About, came back to Preferences → still off (not back on).

### TC-PREF-001 Appearance group heading and text
**Priority:** Low · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in; the interface language is English.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button at the bottom left, then click «Settings» | The settings list opens |
| 2 | Click «Preferences» | The first group heading reads «Appearance» and its text reads «Choose how the app looks and which language it uses for your account.» |

---

### TC-PREF-002 Memo defaults group text
**Priority:** Low · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in; the interface language is English.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings, then «Preferences» | The Preferences page opens |
| 2 | Read the text under the «Memo defaults» heading | It reads «Set the defaults used when composing new memos.» |

---

### TC-PREF-003 Save media metadata note
**Priority:** Medium · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in; the interface language is English.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings, then «Preferences» | The Preferences page opens |
| 2 | Read the note under the «Save media metadata» switch | It reads «For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged.» |

---

### TC-PREF-004 German account menu with the Paper theme
**Priority:** Medium · **Area:** Preferences · **Source:** AC4 + atlas preferences.md
**Preconditions:** Signed in; language English, theme «Sync with system». Reset both after the case.

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button, click the «Theme» row, choose «Paper» | The Theme row shows «Paper» |
| 2 | Click the account button, click the «Language» row, choose «Deutsch» | The interface switches to German at once |
| 3 | Click the account button | The dialog «Konto» shows the link «Einstellungen» |
| 4 | Read the theme row in the dialog | The row label is «Design» and its value is «Papier» |

---

### TC-PREF-005 Existing memo keeps its visibility after the default changes
**Priority:** High · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in. In Preferences set «Default memo visibility» to «Public». Create a memo with a test name (for example reconqa-dd01b2dd) on the Timeline and click «Save».

| # | Step | Expected |
|---|---|---|
| 1 | On the Timeline, note the visibility button on the new memo | It reads «Public» |
| 2 | Open Settings, «Preferences», set «Default memo visibility» to «Private» | The page shows «Private» |
| 3 | Return to the Timeline and reload it | The earlier memo's visibility button still reads «Public» |

---

### TC-PREF-006 New memo editor starts with the new default
**Priority:** High · **Area:** Preferences · **Source:** AC6 + atlas preferences.md
**Preconditions:** Signed in. In Preferences set «Default memo visibility» to «Public», create a memo with a test name, then set the default to «Private».

| # | Step | Expected |
|---|---|---|
| 1 | Go to the Timeline and reload it | The new-memo editor's visibility button reads «Only me» |
| 2 | Look at the memo created earlier | Its visibility button still reads «Public» |

---

### TC-PREF-007 Compact mode and Include comments switch independently
**Priority:** Medium · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in; on Preferences both «Compact mode» and «Include comments» are off. Switch both off again afterwards.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Compact mode» switch | «Compact mode» is on; «Include comments» is still off |
| 2 | Click the «Include comments» switch | «Include comments» is on; «Compact mode» is still on |
| 3 | Click the «Compact mode» switch again | «Compact mode» is off; «Include comments» is still on |

---

### TC-PREF-008 Link preview returns to on after a reload
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 (mismatch row 1) + atlas preferences.md
**Preconditions:** Signed in; «Link preview» is on. Switch it on again afterwards.

| # | Step | Expected |
|---|---|---|
| 1 | On Preferences, read the «Link preview» switch | It is on |
| 2 | Click the «Link preview» switch | It is off |
| 3 | Open About from the account menu, then return to Preferences | «Link preview» is on again (per ticket, currently fails: the app shows it still off, mismatch row 1) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: after «Link preview» is switched off and the page is reloaded it is back on, because the page always starts from the defaults | It stays off after leaving the page and coming back; the page text says «Reading and editing choices kept in this browser. They are not saved to your account.» and the other switches also keep their value | mismatch | Should «This device» switches reset on reload, or be kept in the browser as the page text says? |
| 2 | AC4: the Theme row shows «Papier» | The row is labelled «Design» and its value is «Papier»; Settings reads «Einstellungen» | missing in ticket | Is the row label «Design» expected for Theme? |

## Answered by a team file
- AC5: answers.md → "an existing memo that was saved as Public still shows "Public" after the default is changed to Private or Protected".
- AC6: answers.md → "the visibility selector for the next new memo starts with the new default ("Only me" for Private, "Signed-in users" for Protected)". Only Private was checked live.

## Also seen
- With default Public the new-memo editor button reads «Everyone», while the saved memo's card reads «Public».
- German Preferences group names: «Aussehen», «Dieses Gerät».

## Not checked, and why
- Default «Protected» and the editor button «Signed-in users»: not tried this run (answers.md names it).
- Uploading media with «Save media metadata» on: not tried.
- Link preview effect on a bare link in a memo: not tried.
- Compact mode and Include comments effect on the Timeline: not tried.
- Other buttons on Delete dialog and the other languages: not tried.

## Test data
- Created: memo reconqa-dd01b2dd (Timeline). Deleted: yes.
- Settings changed and restored to defaults: language English, theme «Sync with system», default visibility «Private», Compact mode, Include comments and Link preview as at start.
