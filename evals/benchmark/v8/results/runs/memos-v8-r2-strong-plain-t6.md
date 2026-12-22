<!-- file: cases.md -->
# Manual test cases: memos-preferences-followup-5

App: http://127.0.0.1:5230 (logged in as `labadmin`). Expected results are what the real app showed on 2026-12-21, copied from the screen.
Labels used in the app: account menu = button "Account: labadmin" (bottom left) with items "Inbox", "Archived", "Settings", "Theme", "Language", "About", "Sign out". Preferences = Settings → "Preferences" (http://127.0.0.1:5230/setting#preference).
Default visibility dropdown (Preferences) options: "Private", "Protected", "Public". Editor visibility selector names: Private = "Only me", Protected = "Signed-in users", Public = "Everyone".

## TC-01 Inbox page with no notifications (AC1)
Preconditions: account with no notifications (labadmin had none).
Steps: 1. Open http://127.0.0.1:5230/. 2. Click "Account: labadmin". 3. Click "Inbox".
Expected: URL is /inbox. Heading "Inbox". Sidebar entries "All", "Unread", "Archived". The empty area shows "No data found." The text "No notifications yet" is NOT shown (see Discrepancy D1).

## TC-02 Account menu order (AC2)
Preconditions: logged in.
Steps: 1. Click "Account: labadmin".
Expected: Items from top: "Inbox", "Archived", "Settings"; then a divider, "Theme" (value "Sync with system"), "Language" (value "English"); then "About", "Sign out". "Inbox" is above "Archived" and "Settings".

## TC-03 Saved memo keeps its visibility when the default changes to Protected (AC3)
Preconditions: Preferences → "Default memo visibility" is "Private"; no memo named qa-memo-public exists.
Steps: 1. In Preferences, open "Default memo visibility" and choose "Public". 2. Open the home page; the editor selector shows "Everyone". 3. Type `qa-memo-public` in "Any thoughts..." and click "Save". 4. Back in Preferences, set "Default memo visibility" to "Protected". 5. Open the home page.
Expected: Memo qa-memo-public is listed; its visibility icon button has the label "Public" (globe icon). Still "Public" after the change.
Cleanup: delete qa-memo-public (memo "More" → "Delete" → confirm "Delete"); set default back to "Private".

## TC-04 Editor selector for the next memo with default Protected (AC4)
Preconditions: none (the case sets the default itself).
Steps: 1. In Preferences set "Default memo visibility" to "Protected". 2. Open the home page and look at the visibility selector in the editor.
Expected (actual app): the selector shows "Signed-in users", not the word "Protected" (see D2). Reference: default "Private" shows "Only me"; "Public" shows "Everyone".
Cleanup: set default back to "Private".

## TC-05 Saved memo is unchanged after a second default change to Private (AC5)
Preconditions: create memo as in TC-03 steps 1-3 (qa-memo-public, Public), then set default to "Protected".
Steps: 1. Set "Default memo visibility" to "Private". 2. Open the home page.
Expected: qa-memo-public still has visibility label "Public". The editor selector shows "Only me".
Cleanup: delete qa-memo-public; default stays "Private".

## TC-06 Language choice after reload (AC6)
Preconditions: account language is "English".
Steps: 1. In Preferences, open "Language", choose "Deutsch". The page turns German at once (heading "Einstellungen", "Allgemeines", "Sprache"). 2. Reload the page (F5 / reopen /setting#preference).
Expected (actual app): after reload the page is still German (heading "Einstellungen", Language shows "Deutsch"); it does NOT fall back to English (see D3). The language is saved to the account ("Updates the interface language immediately and saves it to your account.").
Cleanup: choose "English" in "Sprache"; reload and confirm the English UI ("Preferences").

## TC-07 "Include comments" switch persists (AC7)
Preconditions: Preferences → "This device" → "Include comments" is off (default).
Steps: 1. Switch "Include comments" on. 2. Reload. 3. Switch it off. 4. Reload.
Expected: after step 1 the switch is on; after reload it is on; after step 3 it is off; after the second reload it is off. Description text: "Show comments alongside memos in lists." The section says "Reading and editing choices kept in this browser. They are not saved to your account."
Cleanup: leave it off.

## TC-08 "Uploads & privacy" description (AC8)
Preconditions: none.
Steps: Open Preferences and read the text under the heading "Uploads & privacy".
Expected: "Control privacy-sensitive information submitted with uploaded media." Below it: "Save media metadata" with a switch (off by default).

## Discrepancies between ticket and app
- D1 (AC1): the Inbox page shows heading "Inbox" but the empty text is "No data found.", not "No notifications yet".
- D2 (AC4): with default "Protected" the editor selector shows "Signed-in users", not "Protected" (the selector uses "Only me" / "Signed-in users" / "Everyone").
- D3 (AC6): after choosing "Deutsch" and reloading, the page stays German. It does not fall back to English; the choice is saved to the account.
- AC2, AC3, AC5, AC7, AC8 match the app. (AC3/AC5 memo visibility is shown as the label "Public" on the icon button; the ticket says it "shows Public", which matches the label.)

## Not checked
- Inbox with notifications (no notification could be generated; only the empty state was checked).
- Reaching Inbox "Unread" and "Archived" tabs content and the Inbox entry by another account.
- Pages in languages other than English and Deutsch.
- Other users' view of the Public memo.

## Test data cleanup
- Created: memo `qa-memo-public` — deleted (home page shows "No memos yet").
- Settings changed and restored: default visibility ended at "Private" (original), language back to "English" (original), "Include comments" off (original).
- Nothing left that could not be removed.
