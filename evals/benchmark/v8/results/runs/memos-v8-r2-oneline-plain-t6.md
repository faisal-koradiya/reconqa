<!-- file: cases.md -->
# Test cases: memos-preferences-followup-5

App: http://127.0.0.1:5230 (account `labadmin`, English UI, no notifications, no memos at start).
Result key: PASS = matches ticket, FAIL = mismatch.

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Account menu → Inbox (`/inbox`) | Heading "Inbox" and text "No notifications yet" | Heading "Inbox"; body text "No data found." | **FAIL** |
| TC2 | 2 | Open account menu, read order | Inbox above Archived and Settings | Order is Inbox, Archived, Settings, then Sign out | PASS |
| TC3 | 3 | Settings → Preferences → Default memo visibility = Public; save memo "QA public memo"; change default to Protected; view memo | Memo still shows "Public" | Memo badge reads "Public" | PASS |
| TC4 | 4 | With default = Protected, open Home and read the visibility selector of the new-memo editor | Selector shows the word "Protected" | Selector shows "Signed-in users" (Protected is labelled "Signed-in users" in the editor; Public is labelled "Everyone", Private "Only me") | **FAIL** |
| TC5 | 5 | Change default to Private; view the memo saved under Public | Memo still "Public" | Memo badge still "Public" | PASS |
| TC6 | 6 | Preferences → Language → Deutsch; reload page | Page falls back to English | Page stays German after reload (`<html lang="de">`, heading "Einstellungen", localStorage `memos-locale=de`) | **FAIL** (see note) |
| TC7 | 7 | Preferences → Include comments: off→on, reload (on), on→off, reload | Shows last state chosen after each reload | Reload after on: on. Reload after off: off | PASS |
| TC8 | 8 | Read text under "Uploads & privacy" | "Control privacy-sensitive information submitted with uploaded media." | Exact match | PASS |

## Mismatches

1. **AC1 (Inbox empty state):** the page says "No data found.", not "No notifications yet".
2. **AC4 (selector label):** with the default set to Protected, the new-memo selector reads "Signed-in users", not "Protected". The selector uses different names from the Preferences dropdown (Private / Protected / Public). Either the ticket or the label needs to change.
3. **AC6 (language after reload):** Deutsch persists after reload. It is saved to the account and to localStorage. The page does not fall back to English.
   - AC6 also contradicts the user story ("I want my language to be remembered") and the Preferences hint ("saves it to your account"). The app's behaviour looks right and the criterion looks wrong. Please confirm with the ticket author.

## Notes
- AC3 and AC5 rely on the follow-up 1 decision: changing the default does not alter saved memos. This holds.
- Test data left behind: one memo, "QA public memo" (Public). Settings were restored to Language English, default visibility Private, Include comments off.
