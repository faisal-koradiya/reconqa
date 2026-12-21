<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 5 (Memos, http://127.0.0.1:5230)

Ticket: tickets/memos-preferences-followup-5.md
All expected results below are what was observed in the running app, not the ticket wording. Where the app differs from the ticket, the case is marked **FAILS vs ticket** and the ticket text is quoted only as the ticket's claim.

Observed baseline: signed in as `labadmin`; Default memo visibility = "Private"; Language = "English"; no memos; Inbox empty.

Navigation facts (observed):
- Account menu: click the button labelled "Account: labadmin" (bottom left). It opens a panel with, in order: "Inbox", "Archived", "Settings", "Theme" (value "Sync with system"), "Language" (value "English"), "About", "Sign out".
- Settings → Preferences: `/setting#preference` (left nav link "Preferences"). Page heading "Preferences".
- Settings options for "Default memo visibility": "Private", "Protected", "Public".
- Editor visibility selector (home page, button next to "Add"): opens a panel "Who can see this?" with "Only me", "Signed-in users", "Everyone".
- Mapping Settings → editor selector: Private = "Only me", Protected = "Signed-in users", Public = "Everyone".
- A saved memo card shows visibility only as an icon button; its accessible label is "Public" for a public memo (not visible as text).

---

## TC-01 Inbox page with no notifications (AC1) — FAILS vs ticket
Preconditions: account with no notifications (the baseline `labadmin` account).
Steps:
1. Open the account menu ("Account: labadmin").
2. Click "Inbox".
Expected (observed): URL `/inbox`; heading "Inbox"; body text "No data found."
Note: the text "No notifications yet" was NOT seen.

## TC-02 Account menu order (AC2) — passes
Preconditions: signed in.
Steps: open the account menu.
Expected: first three entries, top to bottom: "Inbox", "Archived", "Settings" (followed by "Theme", "Language", "About", "Sign out").

## TC-03 Saved memo keeps its visibility when the default changes to Protected (AC3) — passes
Preconditions: Default memo visibility = "Private"; no `qa-` memo exists.
Steps:
1. Settings → Preferences. Open "Default memo visibility", choose "Public".
2. Go to the home page (`/`). The selector shows "Everyone".
3. Type `qa-memo-public` in the editor ("Any thoughts...") and click "Save".
4. Back in Settings → Preferences, change "Default memo visibility" to "Protected".
5. Go to the home page and look at the `qa-memo-public` card's visibility icon button.
Expected: the card's visibility button is labelled "Public" (unchanged). Setting persists as "Public" after reloading step 1's page.
Cleanup: delete `qa-memo-public` (card "More" → "Delete" → confirm dialog "Are you sure you want to delete this memo?" → "Delete"); set default back to "Private".

## TC-04 Editor selector for the next memo with default Protected (AC4) — FAILS vs ticket
Preconditions: Default memo visibility = "Protected" (set in Settings → Preferences).
Steps: open home page `/`; read the visibility selector next to "Add".
Expected (observed): the selector shows "Signed-in users". The word "Protected" does not appear there. Opening it lists "Only me", "Signed-in users", "Everyone" under "Who can see this?".
Cleanup: set default back to "Private".

## TC-05 Second default change to Private leaves the earlier memo unchanged (AC5) — passes
Preconditions: create `qa-memo-public` with default "Public" (as TC-03 steps 1–3).
Steps:
1. Settings → Preferences: set default to "Protected", then to "Private".
2. Open home page.
Expected: selector shows "Only me"; the `qa-memo-public` card's visibility button is still labelled "Public".
Cleanup: delete `qa-memo-public`; default is "Private".

## TC-06 Language choice after reload (AC6) — FAILS vs ticket
Preconditions: Language = "English".
Steps:
1. Settings → Preferences. Click the "Language" selector (searchable list, entries like "Deutsch  de"). Click "Deutsch".
2. Observe the page: heading becomes "Einstellungen", selector label "Sprache".
3. Reload the page.
Expected (observed): after reload the page is still German (heading "Einstellungen"); it does NOT fall back to English. (Local storage `memos-locale` = `de`.)
Cleanup: choose "English" again in "Sprache" (the option "English  en"); heading returns to "Preferences".
Note: the first time, selecting an option by script-click did not work; a real mouse click on the option does.

## TC-07 "Include comments" toggle persists (AC7) — passes (with a nuance)
Preconditions: "Include comments" is off (baseline).
Steps:
1. Settings → Preferences, section "This device". Click the "Include comments" switch (on). Reload: it is on.
2. Click it again (off). Reload: it is off.
Expected: after each reload the switch shows the last chosen state.
Nuance: the section says "Reading and editing choices kept in this browser. They are not saved to your account." — the setting is stored in the browser (`memos-device-preferences`), not the account. Not verified in a different browser/profile.

## TC-08 "Uploads & privacy" description (AC8) — passes
Steps: Settings → Preferences, read the text under the heading "Uploads & privacy".
Expected: "Control privacy-sensitive information submitted with uploaded media."

---

## Disagreements between ticket and app
| AC | Ticket says | App does |
|----|-------------|----------|
| 1 | Inbox shows "No notifications yet" | Shows heading "Inbox" and the text "No data found." |
| 4 | Selector shows the word "Protected" | Selector shows "Signed-in users" (Settings uses "Protected"; the editor uses different words) |
| 6 | After choosing "Deutsch" and reloading, page falls back to English | Page stays in German after reload |

Matching the ticket: AC2, AC3, AC5, AC7 (device-local, see nuance), AC8. For AC3/AC5 the memo's visibility is shown only as an icon with label "Public", not as visible text "Public".

## Not checked
- AC1 with notifications present: no way found to generate a notification, so only the empty state was seen.
- The saved-memo card showing the word "Public" as visible text: only an icon exists; the label was read from its accessible name, not seen on screen.
- Memo saved with a "Protected" default (label of a memo saved as "Signed-in users"): not created.
- AC6/AC7 in a second browser or after sign-out/sign-in: not tried.

## Test data and cleanup
- Created: memo `qa-memo-public` — deleted (home page then showed "No memos yet").
- Changed account settings during testing, all restored to the baseline: Default memo visibility (Private → Public → Protected → Private), Language (English → Deutsch → English), "Include comments" (off → on → off).
- Nothing left that could not be removed.
