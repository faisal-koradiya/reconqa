<!-- file: qa/cases/memos-preferences-followup-4.md -->
Ticket: tickets/memos-preferences-followup-4.md · Atlas: preferences.md · Checked live: 2026-12-19

Notes: all cases run as a signed-in test user. Settings changed in a case are set back afterwards by the tester. Texts are quoted as shown in the app.

## Checked in the app
- AC1: opened Settings → Preferences → saw the first group heading «Appearance» with the text «Choose how the app looks and which language it uses for your account.» → match.
- AC2: same page → group «Memo defaults» with «Set the defaults used when composing new memos.» → match.
- AC3: same page → under «Save media metadata» the text «For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged.» → match.
- AC4: set theme Paper in the account menu, then Language → Deutsch → the menu showed «Einstellungen» for Settings and «Design Papier» in the Theme row → match.
- AC5: set default visibility to Public, saved a test memo, changed the default to Private, reloaded the timeline → the memo header still showed «Public» → match.
- AC6: same state → the new-memo editor button showed «Only me» → match.
- AC7: switched on «Compact mode», then «Include comments» → each switch left the other as it was → match.
- AC8: switched «Link preview» off, reloaded (F5), and also left the page and came back → it stayed off, it was not back on → mismatch (mismatch row 1).

### TC-PREF-001 Appearance group heading and text
**Priority:** Low · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Click the button «Account: labadmin» at the bottom of the sidebar, then click the link «Settings» | The settings page opens |
| 2 | Click the link «Preferences» in the Basic list | The first group on the page is called «Appearance» and its text reads «Choose how the app looks and which language it uses for your account.» |

---

### TC-PREF-002 Memo defaults group text
**Priority:** Low · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page at /setting#preference | The Preferences page opens |
| 2 | Find the group «Memo defaults» | Its text reads «Set the defaults used when composing new memos.» |

---

### TC-PREF-003 Save media metadata note
**Priority:** Medium · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in as a test user.

| # | Step | Expected |
|---|---|---|
| 1 | Open the page at /setting#preference | The Preferences page opens |
| 2 | Find the group «Uploads & privacy» and read the note under «Save media metadata» | The note reads «For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged.» |

---

### TC-PREF-004 Account menu in Deutsch with Paper theme
**Priority:** Medium · **Area:** Account menu · **Source:** AC4 + atlas preferences.md
**Preconditions:** Signed in as a test user with language English and theme «Sync with system».

| # | Step | Expected |
|---|---|---|
| 1 | Click the button «Account: labadmin», then click the row «Theme Sync with system» | A menu with Sync with system, Light, Dark, Paper opens |
| 2 | Choose «Paper» | The Theme row shows «Paper» |
| 3 | Click the row «Language English» and choose «Deutsch» | The menu changes language at once, without a reload |
| 4 | Read the menu | The link for Settings reads «Einstellungen» and the Theme row reads «Design Papier» |
| 5 | Set the language back to English and the theme back to «Sync with system» | The menu shows English and «Theme Sync with system» |

---

### TC-PREF-005 Existing memo keeps its visibility after the default changes
**Priority:** High · **Area:** Preferences · **Source:** AC5 + atlas preferences.md (team answer answers.md)
**Preconditions:** Signed in as a test user. Open /setting#preference and set «Default memo visibility» to «Public». On the timeline, create a memo with the text reconqa-dd279284 and save it (use a name from test-data).

| # | Step | Expected |
|---|---|---|
| 1 | Open the page at /setting#preference and set «Default memo visibility» to «Private» | The combobox shows «Private» |
| 2 | Open the timeline at / and reload it | The memo reconqa-dd279284 is listed |
| 3 | Read the visibility button in the memo header | It shows «Public» |
| 4 | Delete the memo through «More» → «Delete» and confirm | The memo is gone from the list |

---

### TC-PREF-006 New memo editor uses the new default
**Priority:** High · **Area:** Preferences · **Source:** AC6 + atlas preferences.md (team answer answers.md)
**Preconditions:** Signed in as a test user. Open /setting#preference and set «Default memo visibility» to «Public».

| # | Step | Expected |
|---|---|---|
| 1 | Open the timeline at / | The visibility button of the editor shows «Everyone» |
| 2 | Open /setting#preference and set «Default memo visibility» to «Private» | The combobox shows «Private» |
| 3 | Open the timeline at / again | The visibility button of the editor shows «Only me» |

---

### TC-PREF-007 Compact mode and Include comments are independent
**Priority:** Medium · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in as a test user; both switches off.

| # | Step | Expected |
|---|---|---|
| 1 | Open /setting#preference and switch on «Compact mode» | «Compact mode» is on and «Include comments» is still off |
| 2 | Switch on «Include comments» | Both switches are on |
| 3 | Switch off «Compact mode» | «Compact mode» is off and «Include comments» is still on |
| 4 | Switch off «Include comments» | Both switches are off |

---

### TC-PREF-008 Link preview returns to on after reload
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md, mismatch row 1
**Preconditions:** Signed in as a test user; «Link preview» is on.

| # | Step | Expected |
|---|---|---|
| 1 | Open /setting#preference and switch «Link preview» off | The switch is off |
| 2 | Reload the page (F5) | «Link preview» is on again (per ticket, currently fails: the app shows it still off, mismatch row 1) |
| 3 | If it is off, switch «Link preview» on again | The switch is on |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC8: «Link preview» is back on after a reload because the page always starts from the defaults | It stayed off after a reload and after leaving the page and coming back; the page says «Reading and editing choices kept in this browser. They are not saved to your account.» | mismatch | Should device switches reset on reload, or is keeping the choice in this browser the intended behaviour? |

## Answered by a team file
- AC5: answers.md: "an existing memo that was saved as Public still shows "Public" after the default is changed to Private or Protected". Followed.
- AC6: answers.md: "the visibility selector for the next new memo starts with the new default ("Only me" for Private, "Signed-in users" for Protected)". Followed.

## Not checked, and why
- Default Protected, and the other buttons of the memo delete dialog (Cancel), were not tried (outside the criteria).
- Other languages and the Light and Dark themes in the account menu were not tried.
- Grid layout behaviour of Compact mode was not tried.

## Test data
- Created: memo reconqa-dd279284 (timeline). Deleted afterwards.
- Settings changed and set back: language, theme, default visibility (Private), Link preview, Compact mode, Include comments.
