<!-- file: cases.md -->
# Test cases: memos-preferences-followup-2 (Editor setting and "This device" switches)

App: http://127.0.0.1:5230 (logged in as labadmin). Checked 2026-12-19 via browser.

## Results summary

| # | Criterion | Result |
|---|-----------|--------|
| TC1 | Editor placement in settings list | PASS with a ticket inconsistency (see M1) |
| TC2 | Editor page switch and text | PASS |
| TC3 | Markdown mode default off, persists after reload | PASS |
| TC4 | Confirmation before Markdown mode turns on | **FAIL** (M2) |
| TC5 | "This device" intro text | PASS |
| TC6 | Double-click to edit note | PASS |
| TC7 | Double-click opens own memo for editing, with Cancel and Update | PASS |
| TC8 | Compact mode note | **FAIL** (M3) |

## Test cases

### TC1: Editor position in settings list
1. Open Settings (/setting).
2. Read the "Basic" list order.

Expected: Editor right after Preferences and right after Webhooks (AC1).
Actual: My Account, Spaces, Access Tokens, Preferences, **Editor**, Webhooks, Tags, Export & Import. Editor is after Preferences and *before* Webhooks.

### TC2: Editor page content
1. Open Settings → Editor.

Expected: one switch "Markdown mode" with the text "Write and edit memos as Markdown text instead of formatted text."
Actual: matches. It is the only item on the page.

### TC3: Markdown mode default and persistence
1. Open Settings → Editor and note the switch state.
2. Switch it on, then reload the page.

Expected: off by default; still on after reload.
Actual: off initially; still on after reload (aria-checked=true). Switched back off afterwards.

### TC4: Confirmation when turning Markdown mode on
1. Open Settings → Editor.
2. Click the "Markdown mode" switch.

Expected: a confirmation is requested before the change applies.
Actual: no dialog appeared. The switch turned on immediately.

### TC5: "This device" intro text
1. Open Settings → Preferences, find the "This device" group.

Expected: "Reading and editing choices kept in this browser. They are not saved to your account."
Actual: matches.

### TC6: Double-click to edit note
Expected: "Open your own memos in the editor by double-clicking them."
Actual: matches.

### TC7: Double-click opens own memo for editing
1. Create a memo (I created "QA dblclick test memo").
2. Turn on Preferences → This device → Double-click to edit.
3. On the timeline, double-click the memo.

Expected: the memo opens for editing with Cancel and Update buttons.
Actual: the editor opened inline with Cancel and Update buttons.

### TC8: Compact mode note
Expected: "Collapse longer memos. Always enabled for list layouts."
Actual: "Collapse longer memos. Always enabled for **grid** layouts."

## Mismatches

- **M1 (ticket inconsistency, low):** AC1 says Editor comes "right after Preferences and right after Webhooks". Both cannot be true, because Preferences and Webhooks are not adjacent. The app puts Editor after Preferences and before Webhooks. The ticket needs clarifying. The app matches the "after Preferences" half.
- **M2 (app bug, high):** AC4. Turning Markdown mode on applies immediately with no confirmation.
- **M3 (copy mismatch, low):** AC8. The Compact mode note says "grid layouts", but the ticket says "list layouts".

## Side effects left in the app
- Test memo "QA dblclick test memo" was created.
- "Double-click to edit" was turned on for this browser. I may have left it on.
- Markdown mode was restored to off.
