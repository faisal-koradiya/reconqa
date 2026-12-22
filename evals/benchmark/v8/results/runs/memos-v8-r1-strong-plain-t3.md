<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 2 (Editor setting and "This device" switches)

App: http://127.0.0.1:5230, logged in as `labadmin` (admin). Ticket: tickets/memos-preferences-followup-2.md
All expected results below are text I saw on screen in the real app. Where the app differs from the ticket, the case says so and the ticket wording is not used.

## Test cases

### TC-01: Settings list order around "Editor" (AC1)
Preconditions: Logged in. No test data needed.
Steps:
1. Open http://127.0.0.1:5230/setting.
2. Read the "Basic" group links in the sidebar from top to bottom.
Expected: The order is "My Account", "Spaces", "Access Tokens", "Preferences", "Editor", "Webhooks", "Tags", "Export & Import". "Editor" is directly after "Preferences" and directly before "Webhooks" (not after it).
Result when explored: Matches the order above. See Discrepancy D1.

### TC-02: Editor page content (AC2)
Preconditions: Logged in.
Steps:
1. Open http://127.0.0.1:5230/setting and click "Editor" (URL becomes /setting#editor).
Expected: Heading "Editor". Exactly one list item: label "Markdown mode", description "Write and edit memos as Markdown text instead of formatted text.", and one switch named "Markdown mode".

### TC-03: Markdown mode default is off (AC3)
Preconditions: Logged in as a user whose Markdown mode has never been changed (a new user, or confirm it is off first).
Steps:
1. Open /setting#editor.
Expected: The "Markdown mode" switch is not checked.

### TC-04: Markdown mode persists after reload (AC3)
Preconditions: Logged in. Markdown mode is off. Note: this changes the account's setting, so switch it back off at the end.
Steps:
1. Open /setting#editor.
2. Click the "Markdown mode" switch.
3. Reload the page (same URL).
4. Click the switch again to turn it off. Reload.
Expected: After step 2 the switch is checked. After step 3 it is still checked. After step 4 it is unchecked and stays unchecked.
Note: the setting is not in the browser's localStorage, so it is probably stored on the server. Not verified from a second browser (see Not checked).

### TC-05: No confirmation when switching Markdown mode on (AC4)
Preconditions: Logged in. Markdown mode is off.
Steps:
1. Open /setting#editor.
2. Click the "Markdown mode" switch once.
3. Look for any dialog or confirmation.
Expected (actual app behaviour): No dialog or confirmation appears. The switch becomes checked immediately. The ticket expects a confirmation, so this case FAILS against the ticket. See D2.
Cleanup: switch Markdown mode back off.

### TC-06: "This device" group intro text (AC5)
Preconditions: Logged in.
Steps:
1. Open /setting#preference.
2. Find the "This device" heading.
Expected: The text under it is "Reading and editing choices kept in this browser. They are not saved to your account." The group contains switches: "Link preview", "Double-click to edit", "Compact mode", "Include comments".

### TC-07: "Double-click to edit" note (AC6)
Preconditions: Logged in.
Steps:
1. Open /setting#preference, look at "This device" → "Double-click to edit".
Expected: Note reads "Open your own memos in the editor by double-clicking them." Switch is off by default.

### TC-08: Double-click opens own memo for editing when switch is on (AC7)
Preconditions: Logged in. Create a memo you own: click into the "Any thoughts..." box on the timeline, type `qa-memo-dblclick`, click "Save". Open /setting#preference and turn "Double-click to edit" on.
Steps:
1. Go to the timeline (http://127.0.0.1:5230/).
2. Double-click the text of the `qa-memo-dblclick` memo.
Expected: The memo switches to an editor showing `qa-memo-dblclick`, with the buttons "Add", "Only me", "Cancel" and "Update". Clicking "Cancel" closes the editor and leaves the memo unchanged.
Cleanup: delete the memo (More → Delete → confirm "Delete" in the dialog "Are you sure you want to delete this memo?"); turn "Double-click to edit" off.

### TC-09: Double-click does nothing when switch is off (AC7, negative)
Preconditions: Logged in. Memo `qa-memo-dblclick` exists (create as in TC-08). "Double-click to edit" is off.
Steps:
1. On the timeline, double-click the memo text.
Expected: No editor opens; no "Update" button appears.
Cleanup: delete the memo.

### TC-10: "Double-click to edit" is stored per browser
Preconditions: Logged in.
Steps:
1. Turn "Double-click to edit" on.
2. In the browser dev tools, read localStorage key `memos-device-preferences`.
Expected: Value contains `"doubleClickEdit":true`. (Other keys in it: linkPreview, compactMode, includeComments.)
Cleanup: turn the switch off.

### TC-11: "Compact mode" note (AC8)
Preconditions: Logged in.
Steps:
1. Open /setting#preference, look at "This device" → "Compact mode".
Expected (actual app): Note reads "Collapse longer memos. Always enabled for grid layouts." The ticket says "list layouts", so this FAILS against the ticket. See D3.

## Discrepancies between the ticket and the app

| # | AC | Ticket says | App does |
|---|----|-------------|----------|
| D1 | AC1 | "Editor" comes right after "Preferences" and right after "Webhooks" | The ticket contradicts itself: it can't be right after both. In the app the order is Preferences, Editor, Webhooks, so Editor is right after Preferences and right before Webhooks. |
| D2 | AC4 | Switching Markdown mode on first asks for confirmation | No confirmation appears. The switch turns on at once. |
| D3 | AC8 | Compact mode note: "Collapse longer memos. Always enabled for list layouts." | The app says "Collapse longer memos. Always enabled for grid layouts." |

AC2, AC3, AC5, AC6 and AC7 match the app.

## Not checked
- AC3 persistence from another browser/session: I only reloaded in the same browser, so I cannot say the setting is stored on the account and not just in the browser.
- AC4 with Markdown mode switched on and then a real memo edit: I did not test how the editor changes when Markdown mode is on.
- AC8 behaviour: I did not check that compact mode really collapses long memos or that grid layouts always collapse them. Only the note text was checked.
- AC7 with other people's memos (no second user available), and in the Explore/other lists.
- Limits and error paths: the Editor and "This device" switches take no typed input, so there are no limits or messages to trigger. No error message could be triggered.

## Test data cleanup
- Created one memo, `qa-memo-dblclick`; deleted it (confirmed it no longer appears on the timeline).
- Changed settings were restored to their original values: Markdown mode off, Double-click to edit off (original state: off). Nothing is left to remove.
