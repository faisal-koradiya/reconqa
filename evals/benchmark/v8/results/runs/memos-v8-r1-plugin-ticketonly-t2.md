<!-- file: qa/cases/memos-preferences-followup-1.md -->
# Test cases: Preferences follow-up 1 (account menu, language, default visibility)

Ticket: tickets/memos-preferences-followup-1.md · Atlas: preferences.md · Checked live: 2026-12-19

Header notes: the account menu is opened with the «Account: labadmin» button at the bottom of the sidebar (the name is that of the logged-in user). Every case starts from a user whose Theme is «Sync with system», Language is «English» and Default memo visibility is «Private»; set them back at the end of a case that changes them.

## Checked in the app
- AC1: opened the account menu and Preferences page → the menu has rows Theme and Language showing «Sync with system» and «English», the same as the two settings on the page (default state only).
- AC2: opened the Default memo visibility list → three options, Private, Protected, Public.
- AC3: chose Paper in the menu Theme row → the menu row and the Theme setting on Preferences both showed Paper; after loading another page and coming back, both still showed Paper.
- AC4: opened the menu Language list → 43 entries, including British English and Deutsch.
- AC5: read the hints on Preferences → Theme hint matches the ticket; Language hint reads «Updates the interface language immediately and saves it to your account.» (ticket: "this device").
- AC6: chose Deutsch in the menu without reloading → the interface was German at once (mismatch).
- AC7: set Default memo visibility to Public, left the page and came back → still Public.
- AC8: after choosing Deutsch the menu showed «Einstellungen», «Design», «Sprache», «Abmelden».

### TC-PREF-001 Menu Theme and Language rows match Preferences defaults
**Priority:** Medium · **Area:** Preferences · **Source:** AC1 + atlas preferences.md
**Preconditions:** Logged in with Theme «Sync with system» and Language «English».

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences». | The Language setting shows «English» and the Theme setting shows «Sync with system». |
| 2 | Click the «Account: labadmin» button in the sidebar. | The Account dialog shows a Theme row with «Sync with system» and a Language row with «English». |

---

### TC-PREF-002 Default memo visibility offers exactly three choices
**Priority:** Medium · **Area:** Preferences · **Source:** AC2 + atlas preferences.md
**Preconditions:** Logged in; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Default memo visibility» list. | The list shows exactly three options: «Private», «Protected», «Public». |

---

### TC-PREF-003 Theme set in the account menu shows on Preferences and survives reload
**Priority:** High · **Area:** Preferences · **Source:** AC3 + atlas preferences.md
**Preconditions:** Logged in; Preferences page open; Theme is «Sync with system».

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Account: labadmin» button, click the Theme row, choose «Paper». | The Theme row in the menu shows «Paper». |
| 2 | Look at the Theme setting on the Preferences page. | It shows «Paper». |
| 3 | Open another page (the Inbox), then open Settings → «Preferences» again and open the account menu. | The Theme setting and the menu Theme row both show «Paper». |
| 4 | Set Theme back to «Sync with system». | The Theme setting shows «Sync with system». |

---

### TC-PREF-004 Language list contains British English and Deutsch
**Priority:** Low · **Area:** Preferences · **Source:** AC4 + atlas preferences.md
**Preconditions:** Logged in; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Account: labadmin» button, then click the Language row. | A list of languages opens. |
| 2 | Look for «British English» and «Deutsch». | Both entries are in the list. |

---

### TC-PREF-005 Theme hint text
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md
**Preconditions:** Logged in; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Read the text under Theme. | It reads «Applies the selected theme immediately on this device.» |

---

### TC-PREF-006 Language hint text
**Priority:** Low · **Area:** Preferences · **Source:** AC5 + atlas preferences.md, mismatch row 1
**Preconditions:** Logged in with Language «English»; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Read the text under Language. | It reads "Updates the interface language immediately and saves it to this device." (per ticket, currently fails: the app shows «Updates the interface language immediately and saves it to your account.», mismatch row 1) |

---

### TC-PREF-007 Choosing Deutsch changes the language only after a reload
**Priority:** High · **Area:** Preferences · **Source:** AC6 + atlas preferences.md, mismatch row 2
**Preconditions:** Logged in with Language «English»; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Account: labadmin» button, click the Language row, choose «Deutsch». | The interface is still in English until the page is reloaded (per ticket, currently fails: the app switches to German at once, mismatch row 2). |
| 2 | Reload the page. | The interface is in German. |
| 3 | Set Language back to «English» in the account menu. | The interface is in English. |

---

### TC-PREF-008 Account menu entries are German after choosing Deutsch
**Priority:** Medium · **Area:** Preferences · **Source:** AC8 + atlas preferences.md
**Preconditions:** Logged in with Language «English»; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Click the «Account: labadmin» button, click the Language row, choose «Deutsch». | The language list closes. |
| 2 | Open the account menu again. | It shows a link «Einstellungen» in place of Settings. |
| 3 | Set Language back to «English». | The menu shows Settings again. |

---

### TC-PREF-009 Default memo visibility Public persists after reload
**Priority:** High · **Area:** Preferences · **Source:** AC7 + atlas preferences.md
**Preconditions:** Logged in; Default memo visibility is «Private»; Preferences page open.

| # | Step | Expected |
|---|---|---|
| 1 | Choose «Public» in the «Default memo visibility» list. | The list shows «Public». |
| 2 | Open the Inbox, then open Settings → «Preferences» again. | «Default memo visibility» shows «Public». |
| 3 | Set «Default memo visibility» back to «Private». | The list shows «Private». |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC5: Language hint ends "saves it to this device." | «Updates the interface language immediately and saves it to your account.» | mismatch | Is the account wording intended (the language is saved to the account) and the ticket text wrong? |
| 2 | AC6: Deutsch applies only after a reload | Interface turned German at once, with no reload | mismatch | Should the language change need a reload, or is immediate change the intended behaviour? |
| 3 | Open question: should existing memos change when Default memo visibility changes? | Hint says «Visibility applied to newly created memos unless changed in the editor.» What should happen to existing memos is a product decision the ticket leaves to the team. | open (person needed: product owner decision) | Confirm only new memos use the default; the hint suggests so. |

## Also seen
- The Language hint on the German interface reads «Aktualisiert die Sprache der Benutzeroberfläche sofort und speichert sie in Ihrem Konto.»

## Not checked, and why
- AC1 with non-default values (e.g. Dark or Deutsch set in one place) was only partly checked: Paper and Deutsch showed in both places, but Light, Dark and other languages were not compared.
- Effect of a visibility change on existing memos (open question): open, person needed: the product owner must decide the intended behaviour first.
- Extra dialog actions (closing the menu without choosing, the other theme choices) were not tried.

## Test data
- Created: none. Theme, Language and Default memo visibility were changed and set back to «Sync with system», «English» and «Private».
