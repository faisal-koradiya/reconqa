<!-- file: qa/cases/memos-preferences-followup-2.md -->
# Cases: Preferences follow-up 2 (Editor setting and "This device" switches)
Ticket: tickets/memos-preferences-followup-2.md · Atlas: preferences.md · Checked live: 2026-12-21

Header notes: signed in as the saved test user. Switches apply at once; there is no Save button.

## Checked in the app
- AC1: opened Settings → the Basic list reads My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import → Editor is right after Preferences and right before Webhooks (it cannot also be right after Webhooks).
- AC2: opened Editor → heading Editor, one switch Markdown mode with the ticket's text → match.
- AC3: Markdown mode was off on first open; switched it on, reloaded → still on (UpdateUserSetting 200) → match. Switched it off again afterwards.
- AC4: clicked the Markdown mode switch → no dialog or message appeared; the switch was on at once → mismatch.
- AC5: Preferences → This device intro reads as the ticket says → match.
- AC6: note under Double-click to edit reads as the ticket says → match.
- AC7: switched Double-click to edit on, created a memo, double-clicked its text on the Timeline → it opened for editing with Cancel and Update → match. Also clicked Cancel → editor closed.
- AC8: note under Compact mode ends "Always enabled for grid layouts." → mismatch with "list layouts".

### TC-PREF-001 Editor comes right after Preferences in the settings list
**Priority:** Medium · **Area:** Settings · **Source:** AC1 + atlas preferences.md (mismatch row 1)
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open the account menu and click «Settings». | The settings list shows the Basic group. |
| 2 | Read the Basic group from top to bottom. | The links in order: «Preferences», «Editor», «Webhooks». |

---

### TC-PREF-002 Editor page shows the Markdown mode switch
**Priority:** Medium · **Area:** Settings · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and click «Editor». | The page heading is «Editor». |
| 2 | Look at the page content. | One switch «Markdown mode» with the text «Write and edit memos as Markdown text instead of formatted text.» |

---

### TC-PREF-003 Markdown mode is off by default and stays on after reload
**Priority:** High · **Area:** Settings · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in with a user whose Markdown mode has never been switched on.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and click «Editor». | The «Markdown mode» switch is off. |
| 2 | Click the «Markdown mode» switch, then reload the page. | The «Markdown mode» switch is on. |
| 3 | Click the switch again to restore it. | The switch is off. |

---

### TC-PREF-004 Switching Markdown mode on asks for confirmation first
**Priority:** High · **Area:** Settings · **Source:** AC4 + atlas preferences.md (mismatch row 2)
**Preconditions:** Signed in; Markdown mode is off.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings, click «Editor», then click the «Markdown mode» switch. | A confirmation is asked before the change applies, and the switch is still off until it is confirmed (per ticket, currently fails: the app shows no confirmation and the switch is on at once, mismatch row 2). |
| 2 | Click the switch again if it is on, to restore it. | The switch is off. |

---

### TC-PREF-005 "This device" intro text
**Priority:** Low · **Area:** Settings · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and click «Preferences». | The page heading is «Preferences». |
| 2 | Find the group «This device». | Its intro reads «Reading and editing choices kept in this browser. They are not saved to your account.» |

---

### TC-PREF-006 Note under "Double-click to edit"
**Priority:** Low · **Area:** Settings · **Source:** AC6 + atlas preferences.md
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings, click «Preferences» and find «Double-click to edit» in the group «This device». | The note under it reads «Open your own memos in the editor by double-clicking them.» |

---

### TC-PREF-007 Double-click opens own memo for editing; Cancel closes it
**Priority:** High · **Area:** Timeline · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in. Create a memo on the Timeline with a test-data name as text (type it in the editor and click «Save»). In Settings → Preferences switch «Double-click to edit» on.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Timeline and double-click the text of your memo. | The memo opens for editing with the buttons «Cancel» and «Update». |
| 2 | Click «Cancel». | The editing view closes and the memo text is shown as before. |
| 3 | Clean up: delete the memo, and switch «Double-click to edit» off. | The memo is gone from the Timeline; the switch is off. |

---

### TC-PREF-008 Note under "Compact mode"
**Priority:** Low · **Area:** Settings · **Source:** AC8 + atlas preferences.md (mismatch row 3)
**Preconditions:** Signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings, click «Preferences» and find «Compact mode» in the group «This device». | The note under it reads: Collapse longer memos. Always enabled for list layouts. (per ticket, currently fails: the app shows «Collapse longer memos. Always enabled for grid layouts.», mismatch row 3) |

---

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: Editor comes right after "Preferences" and right after "Webhooks" | Editor is right after Preferences and right before Webhooks | mismatch | The two positions cannot both be true; should Editor sit between Preferences and Webhooks (as built), or after Webhooks? |
| 2 | AC4: switching Markdown mode on first asks for confirmation | No confirmation; the switch is on at once and saved (200) | mismatch | Should a confirmation be added? |
| 3 | AC8: "Always enabled for list layouts." | «Always enabled for grid layouts.» | mismatch | Which wording is correct? |

## Not checked, and why
- AC4 confirmation wording and the Cancel choice: no confirmation exists in the app.
- Markdown mode's effect on the memo editor: not in the ticket, not tried.
- "This device" claim (kept in this browser, not on the account): not tried with a second browser.
- Compact mode, Link preview and Include comments behaviour: not in the ticket.
- Updating the memo from the double-click editor (Update): not tried.
- Double-click on someone else's memo: not tried.

## Test data
- Created: memo reconqa-be172d79 (Timeline). Deleted.
- Settings changed and restored: Markdown mode (on then off), Double-click to edit (on then off).
