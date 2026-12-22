<!-- file: qa/cases/memos-preferences-followup-2.md -->
Ticket: tickets/memos-preferences-followup-2.md · Atlas: preferences.md · Checked live: 2026-12-19

Header notes: the browser had a saved login (admin test user), so "off by default" was seen on a browser that may not be a clean first visit. Switches have no Save button; changes apply at once.

## Checked in the app
- AC1: opened Settings, read the Basic list → order is My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import. Editor is right after Preferences and right before Webhooks, not after it.
- AC2: opened Editor → one switch «Markdown mode» with the text «Write and edit memos as Markdown text instead of formatted text.» (match).
- AC3: switch was off on first visit; switched on, reloaded with F5 → still on (match). Switched it off again afterwards.
- AC4: clicked the switch → it turned on at once; no dialog or message appeared. Switching off also showed no dialog.
- AC5: Preferences → This device intro reads as in the ticket (match).
- AC6: note under Double-click to edit reads as in the ticket (match).
- AC7: switched Double-click to edit on, created a test memo, double-clicked its text in the timeline → it opened for editing with Cancel and Update buttons. Cancel closed it unchanged (match).
- AC8: note under Compact mode reads «Collapse longer memos. Always enabled for grid layouts.» (ticket says "list layouts").

### TC-PREF-001 Editor comes right after Preferences in the settings list
**Priority:** Low · **Area:** Settings · **Source:** AC1 + atlas preferences.md (mismatch row 1)
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and look at the list under "Basic". | The list shows «Preferences» followed directly by «Editor». |
| 2 | Look at the entry that comes after «Editor». | The next entry is «Webhooks». |

### TC-PREF-002 Editor page shows the Markdown mode switch and its text
**Priority:** Medium · **Area:** Settings · **Source:** AC2 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings and click «Editor». | The page heading is «Editor». |
| 2 | Look at the switches on the page. | There is one switch, «Markdown mode», with the text «Write and edit memos as Markdown text instead of formatted text.» |

### TC-PREF-003 Markdown mode is off by default and stays on after reload
**Priority:** High · **Area:** Settings · **Source:** AC3 + atlas preferences.md
**Preconditions:** Signed in to Memos with Markdown mode off (switch it off first if needed).

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Editor». | The «Markdown mode» switch is off. |
| 2 | Switch «Markdown mode» on. | The switch shows on. |
| 3 | Reload the page (F5). | The «Markdown mode» switch is still on. |
| 4 | Switch «Markdown mode» off again. | The switch shows off. |

### TC-PREF-004 Switching Markdown mode on asks for confirmation first
**Priority:** High · **Area:** Settings · **Source:** AC4 + atlas preferences.md (mismatch row 2)
**Preconditions:** Signed in to Memos with Markdown mode off.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Editor» and click the «Markdown mode» switch. | A confirmation is shown and the switch is not yet on (per ticket, currently fails: the app turns the switch on at once with no confirmation, mismatch row 2). |
| 2 | Switch «Markdown mode» off again if it is on. | The switch shows off. |

### TC-PREF-005 "This device" intro text
**Priority:** Low · **Area:** Settings · **Source:** AC5 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and find the group «This device». | The intro reads «Reading and editing choices kept in this browser. They are not saved to your account.» |

### TC-PREF-006 Note under Double-click to edit
**Priority:** Low · **Area:** Settings · **Source:** AC6 + atlas preferences.md
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and find «Double-click to edit» in the group «This device». | The note under it reads «Open your own memos in the editor by double-clicking them.» |

### TC-PREF-007 Double-clicking an own memo opens it for editing
**Priority:** High · **Area:** Timeline · **Source:** AC7 + atlas preferences.md
**Preconditions:** Signed in to Memos. Create a memo of your own (type a test name in the box on the timeline and click «Save»). Settings → «Preferences» → «Double-click to edit» is switched on.

| # | Step | Expected |
|---|---|---|
| 1 | Open the timeline and double-click the text of your memo. | The memo opens for editing in place, with buttons «Cancel» and «Update». |
| 2 | Click «Cancel». | The editor closes and the memo text is unchanged. |
| 3 | Clean up: delete the memo from its «More» menu with «Delete», then confirm; switch «Double-click to edit» off. | The memo is gone from the timeline. |

### TC-PREF-008 Note under Compact mode
**Priority:** Low · **Area:** Settings · **Source:** AC8 + atlas preferences.md (mismatch row 3)
**Preconditions:** Signed in to Memos.

| # | Step | Expected |
|---|---|---|
| 1 | Open Settings → «Preferences» and find «Compact mode» in the group «This device». | The note under it reads "Collapse longer memos. Always enabled for list layouts." (per ticket, currently fails: the app shows «Collapse longer memos. Always enabled for grid layouts.», mismatch row 3). |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC1: Editor comes right after "Preferences" and right after "Webhooks" | Editor is right after Preferences and right before Webhooks (it cannot be after both) | mismatch | Should Editor sit between Preferences and Webhooks (as built), or after Webhooks? |
| 2 | AC4: switching Markdown mode on first asks for confirmation | Switch turns on at once; no dialog, no message (also none on switching off) | missing in app | Is a confirmation required? If so, what should it say? |
| 3 | AC8: "Always enabled for list layouts." | «Always enabled for grid layouts.» | mismatch | Which wording is right: list or grid layouts? |

## Not checked, and why
- Memo editor behaviour with Markdown mode on (formatted vs Markdown text): outside the ticket's criteria.
- Whether Markdown mode and the "This device" switches are kept per account or per browser (second browser not used).
- Compact mode and Link preview, Include comments switches: not in the criteria (only Compact mode's note read).
- Clean first-visit default of Markdown mode: the browser had a saved login.

## Test data
- Created memo reconqa-2dce9cee (timeline); deleted, verified gone.
- Settings changed and restored: Markdown mode (off), Double-click to edit (off).
