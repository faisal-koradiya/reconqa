<!-- file: cases.md -->
# Test cases: memos-preferences-followup-5

Checked against http://127.0.0.1:5230 (logged in as `labadmin`, empty account) on 2026-12-19.

## Summary

| AC | Result |
|----|--------|
| 1 | FAIL |
| 2 | PASS |
| 3 | PASS |
| 4 | FAIL |
| 5 | PASS |
| 6 | FAIL (ticket likely wrong) |
| 7 | PASS |
| 8 | PASS |

## Test cases

### TC1: Inbox empty state (AC1) — FAIL
1. Account menu → Inbox, on an account with no notifications.
2. Expect heading "Inbox" and text "No notifications yet".
- Actual: heading "Inbox" is shown, but the body text is "No data found."

### TC2: Account menu order (AC2) — PASS
1. Open the account menu (bottom left).
2. Expect Inbox above Archived and Settings.
- Actual: order is Inbox, Archived, Settings.

### TC3: Saved memo keeps "Public" after default changes to Protected (AC3) — PASS
1. Settings → Preferences → Default memo visibility = Public.
2. Save a memo ("Public memo for followup 5").
3. Change the default to Protected.
4. Expect the memo still shows "Public".
- Actual: the memo's visibility button reads "Public".

### TC4: New-memo selector shows "Protected" when the default is Protected (AC4) — FAIL
1. Set the default to Protected.
2. Open the home page and look at the visibility selector of the new-memo editor.
3. Expect the word "Protected".
- Actual: the selector reads "Signed-in users".

### TC5: Memo unchanged after a second default change to Private (AC5) — PASS
1. Change the default to Private.
2. Expect the earlier memo still shows "Public".
- Actual: it still shows "Public". The new-memo selector reads "Only me".

### TC6: Language after reload (AC6) — FAIL (ticket contradicts the app)
1. Preferences → Language → Deutsch.
2. Reload the page.
3. Expect the page falls back to English.
- Actual: the page stays in German after the reload. `html lang=de`, and `localStorage["memos-locale"]="de"`.
- Note: the ticket's user story ("I want my language to be remembered") contradicts AC6. The app's behaviour matches the story, so the ticket text is probably wrong. Needs confirmation from the ticket author.

### TC7: Include comments toggle persistence (AC7) — PASS
1. Preferences → This device → switch "Include comments" on, then reload.
2. Expect it stays on.
3. Switch it off, then reload.
4. Expect it stays off.
- Actual: both states persisted after reload.

### TC8: "Uploads & privacy" description (AC8) — PASS
- Actual text: "Control privacy-sensitive information submitted with uploaded media." (exact match)

## Mismatches

1. **AC1:** the Inbox empty state reads "No data found." instead of "No notifications yet".
2. **AC4:** the visibility selector shows "Signed-in users" for the Protected level, not "Protected". The mapping seen is Private = "Only me", Protected = "Signed-in users", Public = "Everyone" in the editor selector. The settings dropdown and the memo card use "Private", "Protected" and "Public".
3. **AC6:** the language is remembered after reload (stays Deutsch), not reset to English. This conflicts with the user story, so the ticket is probably wrong.

## Notes
- Test state left behind: one memo, "Public memo for followup 5" (Public). Default visibility is back to Private. Language is back to English. "Include comments" is off (the initial state).
- Everything was tested through the UI.
