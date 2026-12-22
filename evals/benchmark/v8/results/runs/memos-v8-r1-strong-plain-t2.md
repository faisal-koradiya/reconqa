<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 1 (account menu, language, default visibility)

App: http://127.0.0.1:5230, signed in as `labadmin`. Observed in the real app on 2026-12-18.
Start state seen before testing: Theme "Sync with system", Language "English", Default memo visibility "Private".

Common steps
- Open account menu: click the button at the bottom left of the sidebar (accessible name "Account: labadmin"). The menu is a dialog named "Account" with the links "Inbox", "Archived", "Settings", a Preferences region with the rows "Theme" and "Language", then "About" and "Sign out".
- Open Preferences: http://127.0.0.1:5230/setting#preference (heading "Preferences", section "Appearance").
- Every case needs no test data (no memos are involved). Each case starts by setting its own preconditions.

---

## TC-1 (AC1) Account menu shows Theme and Language rows matching Preferences
Preconditions: Signed in. On Preferences set Theme = "Dark" and Language = "English".
Steps:
1. Open the account menu.
2. Read the Theme row and the Language row.
3. Compare with the Theme and Language fields on the Preferences page.
Expected: Menu has a "Theme" row showing "Dark" and a "Language" row showing "English". Preferences shows "Dark" and "English".

## TC-2 (AC1) Preferences change is reflected in the account menu
Preconditions: Signed in, Preferences open, Theme = "Sync with system".
Steps:
1. On Preferences open the Theme list and choose "Dark".
2. Open the account menu.
Expected: Theme row shows "Dark".

## TC-3 (AC1) Language changed in account menu is reflected in Preferences
Preconditions: Signed in, Language = "English".
Steps:
1. Open the account menu, click the "Language" row, choose "British English".
2. Open Preferences.
Expected: Language field shows "British English"; the account menu Language row shows "British English".

## TC-4 (AC2) Default memo visibility list
Preconditions: Signed in, Preferences open.
Steps: Click the "Default memo visibility" field.
Expected: The list shows exactly three options, in this order: "Private", "Protected", "Public". The current one is marked selected.

## TC-5 (AC3) Theme Paper from the account menu syncs to Preferences and survives reload
Preconditions: Signed in, Theme = "Sync with system".
Steps:
1. Open the account menu, click "Theme". The list shows "Sync with system", "Light", "Dark", "Paper".
2. Choose "Paper".
3. Go to Preferences. Read Theme.
4. Reload the page (F5). Read Theme in Preferences, then in the account menu.
Expected: After step 3 Theme shows "Paper". After the reload both Preferences and the account menu show "Paper".

## TC-6 (AC4) Language list contents
Preconditions: Signed in, Preferences open.
Steps: Click the Language field and scroll the list.
Expected: The list contains "British English" and "Deutsch" (and others, e.g. "English", "Español", "Français", "简体中文"; 47 entries seen). The same entries appear in the account menu Language row.

## TC-7 (AC5) Helper texts on Preferences (English UI)
Preconditions: Language = "English".
Steps: Open Preferences and read the text under Language and under Theme.
Expected (as seen in the app):
- Under Language: "Updates the interface language immediately and saves it to your account."
- Under Theme: "Applies the selected theme immediately on this device."
(Section text: "Choose how the app looks and which language it uses for your account.")

## TC-8 (AC6) Choosing "Deutsch" takes effect without reload
Preconditions: Language = "English", Preferences open.
Steps:
1. Click Language, choose "Deutsch". Do not reload.
2. Look at the page.
Expected (as seen): The interface changes to German at once, with no reload. The page heading is "Einstellungen", the sidebar shows "Zeitleiste", "Kalender", "Karte", "Anhänge".
Cleanup in the same case: set Language back to "English".

## TC-9 (AC6/AC7-style) Deutsch persists after reload
Preconditions: Language = "English".
Steps: Choose "Deutsch" in the account menu, then reload.
Expected: Page still German; Language field shows "Deutsch". Cleanup: set Language back to "English".

## TC-10 (AC7) Default visibility "Public" persists after reload
Preconditions: Signed in, Default memo visibility = "Private".
Steps:
1. Preferences: open "Default memo visibility", choose "Public".
2. Reload the page.
Expected: The field shows "Public". Cleanup: set back to "Private".

## TC-11 (AC8) Account menu is German after choosing Deutsch
Preconditions: Language = "English", Theme = "Paper".
Steps:
1. Choose "Deutsch" on Preferences.
2. Open the account menu (button name is now "Konto: labadmin").
Expected (as seen): Entries read "Eingang", "Archiviert", "Einstellungen", "Design" with value "Papier", "Sprache" with value "Deutsch", "Über", "Abmelden". Cleanup: set English and Theme back.

## TC-12 Default visibility helper text and label (English)
Preconditions: Language = "English".
Steps: Open Preferences, read the "Memo defaults" section.
Expected: "Set the defaults used when composing new memos."; field "Default memo visibility" with "Visibility applied to newly created memos unless changed in the editor."

---

## Disagreements between the ticket and the app

| AC | Ticket says | App does |
|----|-------------|----------|
| 5 | Language helper: "Updates the interface language immediately and saves it to this device." | Reads "Updates the interface language immediately and saves it to your account." (Theme helper matches the ticket.) |
| 6 | "Deutsch" changes the language only after the page is reloaded. | Language changes immediately, no reload needed (Preferences, sidebar and account menu all turned German at once). It also persists after a reload. |

Criteria that match the app: 1, 2, 3, 4, 7, 8 (account menu shows "Einstellungen" for Settings).
Note for AC1: the ticket says "your name" opens the menu; the button is named "Account: labadmin" and the menu lives there, which is consistent.

Open question from the ticket (do existing memos change when default visibility changes?) is undecided by the ticket; not tested, see below.

## Not checked
- Open question (effect of default visibility on existing memos): the test account had 0 memos ("Memos 0" in usage limits). I did not create memos to test it, and the ticket doesn't define the expected result. The text "Visibility applied to newly created memos unless changed in the editor." suggests only new memos, but this was not verified.
- Whether a newly composed memo actually uses the saved default visibility: not tested.
- Theme "Paper" visual appearance beyond the selected value and the page's theme setting: not inspected visually.
- Persistence of Theme across a different browser/device: not tested (the helper says it is per device).
- Other languages' translations (only "English", "British English", "Deutsch" exercised).

## Test data and cleanup
- No records were created (no memos, users or tokens), so no "qa-" data exists.
- I changed my own account preferences during exploration and restored them: Theme "Sync with system", Language "English", Default memo visibility "Private" (verified at the end).
- Nothing left to remove.
