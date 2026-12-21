<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 2 (Editor setting, "This device" switches)

Ticket: tickets/memos-preferences-followup-2.md
App: http://127.0.0.1:5230 (logged in as labadmin). All expected results below were observed in the real app.
Settings screen: http://127.0.0.1:5230/setting (anchors #preference, #editor).

## Cases

### TC-01 Settings list order (AC1)
- Preconditions: logged in. No data needed.
- Steps: open /setting and read the links under the "Basic" heading.
- Expected (observed): order is My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import. "Editor" is right after "Preferences" and right BEFORE "Webhooks". See Discrepancy D1.

### TC-02 Editor page content (AC2)
- Preconditions: logged in.
- Steps: open /setting, click "Editor".
- Expected: URL ends with #editor; heading "Editor"; one switch labelled "Markdown mode" with the text "Write and edit memos as Markdown text instead of formatted text." No other switches.

### TC-03 Markdown mode default is off (AC3)
- Preconditions: logged in; Markdown mode is off (if it is on, switch it off first and note the original state; restore afterwards).
- Steps: open /setting#editor.
- Expected: the "Markdown mode" switch is not checked.

### TC-04 Markdown mode persists after reload (AC3)
- Preconditions: logged in; Markdown mode is off.
- Steps: 1) open /setting#editor. 2) click the "Markdown mode" switch. 3) reload the page.
- Expected: after step 2 the switch shows checked; after reload it is still checked.
- Cleanup: click the switch again so it is off.

### TC-05 Switching Markdown mode on asks for confirmation (AC4)
- Preconditions: logged in; Markdown mode is off.
- Steps: open /setting#editor, click the "Markdown mode" switch.
- Expected per ticket: a confirmation appears before the change applies.
- Observed: NO confirmation appeared; the switch turned on immediately. See Discrepancy D2. (Marked as failing against the ticket.)
- Cleanup: switch it off.

### TC-06 "This device" intro text (AC5)
- Preconditions: logged in.
- Steps: open /setting#preference, find the group "This device".
- Expected (observed): intro text is "Reading and editing choices kept in this browser. They are not saved to your account." Group contains: Link preview, Double-click to edit, Compact mode, Include comments.

### TC-07 Double-click to edit note (AC6)
- Preconditions: logged in.
- Steps: open /setting#preference, read the note under "Double-click to edit".
- Expected (observed): "Open your own memos in the editor by double-clicking them."

### TC-08 Compact mode note (AC8)
- Preconditions: logged in.
- Steps: open /setting#preference, read the note under "Compact mode".
- Expected (observed): "Collapse longer memos. Always enabled for grid layouts." Ticket says "list layouts". See Discrepancy D3.

### TC-09 Double-click opens own memo for editing when the switch is on (AC7)
- Preconditions: logged in; create a memo with content "qa-memo-one" (Timeline, textbox "Any thoughts...", button "Save"); in /setting#preference the "Double-click to edit" switch is on (default is off; note the original state and restore it afterwards).
- Steps: go to the Timeline "/", double-click the text "qa-memo-one" in the memo.
- Expected (observed): the memo turns into an editor containing "qa-memo-one", with buttons "Cancel" and "Update". Clicking "Cancel" closes the editor and leaves the memo unchanged.
- Cleanup: delete the memo (More → Delete → confirm "Delete" in "Are you sure you want to delete this memo?"); restore the switch.

### TC-10 Double-click does nothing when the switch is off (supports AC7)
- Preconditions: logged in; memo "qa-memo-one" exists; "Double-click to edit" switch is off.
- Steps: on the Timeline, double-click the text "qa-memo-one".
- Expected (observed): the memo does not open for editing (no "Cancel" / "Update" buttons appear).
- Cleanup: delete the memo.

## Discrepancies between ticket and app

| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D1 | AC1 | "Editor" comes right after "Preferences" and right after "Webhooks" (impossible for both to be true) | Editor is right after "Preferences" and right BEFORE "Webhooks" (Preferences, Editor, Webhooks). The "after Webhooks" part is wrong. |
| D2 | AC4 | Switching Markdown mode on first asks for confirmation | No confirmation; the switch turns on immediately. |
| D3 | AC8 | Compact mode note: "Collapse longer memos. Always enabled for list layouts." | "Collapse longer memos. Always enabled for grid layouts." |

Agree with the app: AC2, AC3, AC5, AC6, AC7.

## Not checked
- AC3 "off by default" was checked only on this test account's existing state (it was off at the start). A fresh account was not available.
- AC4: whether turning Markdown mode OFF asks for confirmation was not recorded separately.
- Effect of Markdown mode on the actual memo editor (plain text vs formatted) was not checked; it is outside the ticket's criteria.
- AC8 behaviour (compact collapsing of long memos, and which layouts exist) was not checked; only the note text was read.
- Whether the "This device" switches are really stored only in the browser (not on the account) was not checked on a second browser/device.
- AC7 with someone else's memo (the "your own" part) was not checked: no second user was available.

## Test data and cleanup
- Created: one memo "qa-memo-one" (deleted; confirmed gone from the Timeline).
- Settings I changed and restored: Markdown mode (on → off), "Double-click to edit" (off → on → off). Both confirmed back off.
- Nothing left that I couldn't remove.
