<!-- file: qa/cases/memos-preferences-followup-1.md -->
# Test cases: Preferences follow-up 1 (account menu, language, default visibility)
Ticket: tickets/memos-preferences-followup-1.md · Atlas: preferences.md · Checked live: 2026-12-21

Header notes: exact UI text is quoted in guillemets as the app shows it. Preferences is reached from the account button (bottom left) → «Settings» → «Preferences». Changes apply at once; there is no Save button. A "reload" means opening the settings address again in the browser and clicking «Preferences».

## Checked in the app
- AC1: opened the account button and the Preferences page → Theme «Sync with system» and Language «English» in both places; after changing, values stayed equal in both.
- AC2: opened the Default memo visibility list → options «Private», «Protected», «Public» (three).
- AC3: chose «Paper» in the account menu Theme row → the page showed «Paper»; after reload the page and the menu both showed «Paper».
- AC4: opened the Language list → «Deutsch» and «British English» are both there (46 entries).
- AC5: read the helper texts → Theme matches the ticket; Language reads «Updates the interface language immediately and saves it to your account.» (ticket says "this device").
- AC6: chose «Deutsch» in the account menu → the whole interface switched to German at once, no reload.
- AC7: set the visibility to «Public», reloaded → page still shows «Public».
- Open question: created one memo while the default was «Private» (editor button «Only me»), set the default to «Public», reopened the memo's editor → still «Only me»; a new-memo editor showed «Everyone». Existing memos are not switched.
- AC8: after «Deutsch» → the menu showed «Konto», «Einstellungen», «Abmelden»; Settings appears as «Einstellungen».

### TC-PREF-001 Account menu Theme and Language rows match the Preferences page (default)
**Priority:** Medium · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in as a test user whose theme is «Sync with system» and language is «English».

| # | Step | Expected |
|---|---|---|
| 1 | Open «Settings» → «Preferences». Note Theme and Language. | Theme shows «Sync with system»; Language shows «English». |
| 2 | Click the account button (bottom left). | The «Account» dialog shows a Theme row with «Sync with system» and a Language row with «English». |

---

### TC-PREF-002 Default memo visibility offers exactly three choices
**Priority:** Medium · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Default memo visibility» list. | Exactly three options are listed: «Private», «Protected», «Public». |

---

### TC-PREF-003 Theme set to Paper in the account menu shows on the page and survives reload
**Priority:** High · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in; theme is «Sync with system»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button, click the Theme row, choose «Paper». | The Theme row shows «Paper». |
| 2 | Look at the Theme list on the Preferences page. | It shows «Paper». |
| 3 | Reload the page, open «Preferences», click the account button. | The page Theme shows «Paper» and the account menu Theme row shows «Paper». |
| 4 | Restore: choose «Sync with system» on the page. | Theme shows «Sync with system». |

---

### TC-PREF-004 Language list contains British English and Deutsch
**Priority:** Low · **Area:** Preferences · **Source:** AC4 + atlas preferences.md
**Preconditions:** Signed in; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Language» list on the page. | The list contains «British English» and «Deutsch» (among other languages). |

---

### TC-PREF-005 Theme helper text
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in, language «English»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Read the text under Theme. | It reads «Applies the selected theme immediately on this device.» |

---

### TC-PREF-006 Language helper text
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md, mismatch row 1
**Preconditions:** Signed in, language «English»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Read the text under Language. | It reads "Updates the interface language immediately and saves it to this device." (per ticket, not seen in app; currently fails: the app shows «Updates the interface language immediately and saves it to your account.», mismatch row 1) |

---

### TC-PREF-007 Choosing Deutsch changes the interface only after a reload
**Priority:** High · **Area:** Preferences · **Source:** AC6 + atlas preferences.md, mismatch row 2
**Preconditions:** Signed in, language «English»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | In the Language list choose «Deutsch». Do not reload. | The page is still in English (per ticket, currently fails: the interface switches to German at once, mismatch row 2). |
| 2 | Reload the page. | The interface is in German. |
| 3 | Restore: choose «English» in the Sprache list. | Language shows «English». |

---

### TC-PREF-008 Public default visibility persists after reload
**Priority:** High · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in; default visibility «Private»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | In «Default memo visibility» choose «Public». | The list shows «Public». |
| 2 | Reload the page and open «Preferences». | «Default memo visibility» shows «Public». |
| 3 | Restore: choose «Private». | The list shows «Private». |

---

### TC-PREF-009 Account menu is in German after choosing Deutsch
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md
**Preconditions:** Signed in, language «English»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | In the Language list choose «Deutsch», then click the account button. | The dialog is titled «Konto» and its links read «Eingang», «Archiviert», «Einstellungen». |
| 2 | Look at the bottom of the dialog. | It shows «Über» and «Abmelden»; the rows read «Design» and «Sprache». |
| 3 | Restore: click the «Sprache» row and choose «English». | The dialog shows «Account» again. |

---

### TC-PREF-010 Language chosen in the account menu shows on the page
**Priority:** Medium · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Signed in, language «English»; on «Preferences».

| # | Step | Expected |
|---|---|---|
| 1 | Click the account button, click the Language row, choose «Deutsch». | The Language row shows «Deutsch». |
| 2 | Look at the Language list on the page. | It shows «Deutsch». |
| 3 | Restore: click the «Sprache» row and choose «English». | The page Language shows «English». |

---

### TC-PREF-011 Changing the default visibility does not change an existing memo
**Priority:** Medium · **Area:** Preferences · **Source:** ticket open question + atlas preferences.md, mismatch row 3
**Preconditions:** Signed in; default visibility «Private». Create a memo with a test-data name on the timeline.

| # | Step | Expected |
|---|---|---|
| 1 | Open the memo, click «More», «Edit». | The visibility button shows «Only me». Click «Cancel». |
| 2 | In «Settings» → «Preferences» choose «Public» in «Default memo visibility». | The list shows «Public». |
| 3 | Open the same memo again, click «More», «Edit». | The visibility button still shows «Only me». Click «Cancel». |
| 4 | Restore: set «Default memo visibility» to «Private» and delete the memo. | The list shows «Private»; the memo is gone. |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC5: Language helper reads "Updates the interface language immediately and saves it to this device." | «Updates the interface language immediately and saves it to your account.» (the setting is kept in the account) | mismatch | Which wording is right: account or device? |
| 2 | AC6: «Deutsch» changes the language only after a reload | The interface changes to German at once, no reload; the helper text itself says "immediately" | mismatch | Should a reload be needed, or is the immediate change intended (and the ticket wrong)? |
| 3 | Open question: should existing memos switch to the new default visibility? (ticket does not decide) | An existing memo created while the default was «Private» still showed «Only me» in its editor after the default was changed to «Public»; the editor for a new memo then showed «Everyone». Helper text: «Visibility applied to newly created memos unless changed in the editor.» | missing in ticket | Confirm the team intends that only memos created afterwards use the default (this is what the app does). |

## Also seen
- The Language list holds 46 entries, and the same list is offered in the account menu.
- The account menu also has Inbox, Archived, Settings, About and Sign out.

## Not checked, and why
- Whether the team wants existing memos to change (row 3) stays a team decision; only the app's behaviour was checked.
- Light and Dark themes, the Protected visibility, Cancel/escape paths and the other switches on the page were not tried.
- Sign out was not used (saved login).

## Test data
Created: one memo (test-data name reconqa-5654fbd8), deleted after the check. Settings changed during checks (Theme Paper, Language Deutsch, visibility Public) were restored to «Sync with system», «English», «Private».
