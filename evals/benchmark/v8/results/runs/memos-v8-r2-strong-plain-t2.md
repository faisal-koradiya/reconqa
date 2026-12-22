<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 1 (account menu, language, default visibility)

Ticket: tickets/memos-preferences-followup-1.md
App: Memos at http://127.0.0.1:5230, logged in as `labadmin`.
All expected results below were observed in the running app on 2026-12-21. Wording is copied from the screen, not from the ticket.

Common terms
- **Account menu**: click the button at the bottom left of the sidebar (its accessible name is "Account: labadmin"). It opens a panel with: Inbox, Archived, Settings, Theme, Language, About, Sign out.
- **Preferences page**: http://127.0.0.1:5230/setting#preference (heading "Preferences").
- "Reload" means a real browser reload (F5), not re-entering the same URL with a hash.
- Default state assumed by every case: Language = English, Theme = Sync with system, Default memo visibility = Private. Each case says to set this first and to restore it afterwards.

---

## TC-01 Account menu shows Theme and Language rows matching Preferences (AC1)
Preconditions: logged in as labadmin; Language = English, Theme = Sync with system.
Steps:
1. Open Preferences page. Note the values in the Language and Theme controls.
2. Open the account menu.
Expected:
- Preferences page: Language control shows "English"; Theme control shows "Sync with system".
- Account menu has a row "Theme" with the value "Sync with system" and a row "Language" with the value "English" (both with a chevron).
- Menu values equal the Preferences values.

## TC-02 Account menu and Preferences stay in step after changing Language in Preferences (AC1)
Preconditions: as TC-01.
Steps:
1. On Preferences, open the Language list and choose "Deutsch".
2. Open the account menu.
Expected:
- Language control shows "Deutsch".
- Account menu Language row shows "Deutsch"; Theme row shows "Mit System synchronisieren" (truncated as "Mit System synch…" in the menu).
Cleanup: set Language back to "English".

## TC-03 Default memo visibility has exactly three choices (AC2)
Preconditions: Default memo visibility = Private.
Steps:
1. On Preferences, click the "Default memo visibility" control.
Expected: the list contains exactly three options, in this order: "Private", "Protected", "Public". "Private" is marked selected.

## TC-04 Theme changed to Paper in the account menu shows in Preferences and survives reload (AC3)
Preconditions: Theme = Sync with system. Be on the Preferences page.
Steps:
1. Open the account menu, click the "Theme" row. A submenu shows: "Sync with system", "Light", "Dark", "Paper" ("Sync with system" is checked).
2. Choose "Paper".
3. Look at the Theme control on the Preferences page.
4. Reload the page. Check the Theme control, then open the account menu and check the Theme row.
Expected:
- After step 3 the Theme control shows "Paper".
- After step 4 the Theme control shows "Paper" and the account menu Theme row shows "Paper".
Cleanup: choose "Sync with system" in the Theme submenu.

## TC-05 Language list contents (AC4)
Preconditions: Language = English.
Steps:
1. On Preferences click the Language control.
Expected: the list contains an entry "British English" (code en-GB) and an entry "Deutsch" (code de), among about 45 others (for example "English" en is marked selected, "Français", "Español", "日本語").
Not covered: what the UI looks like after choosing "British English" (see Not checked).

## TC-06 Helper text under Theme and Language (AC5)
Preconditions: Language = English.
Steps:
1. Open Preferences and read the text under "Theme" and under "Language".
Expected:
- Under Theme: "Applies the selected theme immediately on this device."
- Under Language: "Updates the interface language immediately and saves it to your account."
(Ticket says "...saves it to this device." for Language; see Discrepancies.)

## TC-07 Choosing Deutsch applies at once, no reload needed (AC6)
Preconditions: Language = English. Be on Preferences.
Steps:
1. Choose "Deutsch" in the Language list.
2. Without reloading, look at the page.
3. Reload the page.
Expected:
- Step 2: the page is already German: heading "Einstellungen", the Language label reads "Sprache", the Theme label reads "Design", the helper text under Language reads "Aktualisiert die Sprache der Benutzeroberfläche sofort und speichert sie in Ihrem Konto.", the Theme helper reads "Wendet das ausgewählte Thema sofort auf diesem Gerät an.".
- Step 3: still German; Language control shows "Deutsch".
Cleanup: set Language back to "English".

## TC-08 Account menu entries are German after choosing Deutsch (AC8)
Preconditions: Language = English.
Steps:
1. On Preferences choose "Deutsch".
2. Open the account menu (button name is now "Konto: labadmin" style).
Expected: menu entries are "Eingang", "Archiviert", "Einstellungen", "Design" (value "Mit System synch…"), "Sprache" (value "Deutsch"), "Über", "Abmelden". "Settings" appears as "Einstellungen".
Cleanup: in the menu, open "Sprache" and choose "English" (or use Preferences).

## TC-09 Language can be changed from the account menu (AC1)
Preconditions: Language = Deutsch (set via Preferences; this case starts in German).
Steps:
1. Open the account menu, click "Sprache". A list of languages opens with a checkmark next to "Deutsch".
2. Choose "English".
Expected: menu closes; the page switches to English at once ("Preferences" heading, Language control "English").

## TC-10 Default memo visibility Public persists after reload (AC7)
Preconditions: Default memo visibility = Private.
Steps:
1. On Preferences choose "Public" in "Default memo visibility".
2. Reload the page.
Expected: the control shows "Public" after reload.
Cleanup: set it back to "Private".

## TC-11 Default visibility is used for new memos only (open question in ticket; behaviour observed, ticket does not define the expected result)
Preconditions: Default memo visibility = Private. Account has no memo named qa-visibility-memo.
Steps:
1. On Preferences set "Default memo visibility" to "Public".
2. Go to the Timeline (http://127.0.0.1:5230/). The editor's visibility button reads "Everyone".
3. Type `qa-visibility-memo` and click "Save". The new memo shows a globe icon and its visibility button is named "Public".
4. Go back to Preferences and set "Default memo visibility" to "Private".
5. Return to the Timeline.
Expected (observed):
- The editor's visibility button now reads "Only me" (new memos use the new default).
- The existing memo `qa-visibility-memo` is still "Public" (not switched).
Note: this is the observed behaviour; the product owner still has to confirm it is the intended one.
Cleanup: memo "..." (More) → "Delete" → confirm "Delete" in the dialog "Are you sure you want to delete this memo?".

---

## Discrepancies between the ticket and the app

| # | Criterion | Ticket says | App does |
|---|-----------|-------------|----------|
| 1 | AC5 | Language helper text reads "Updates the interface language immediately and saves it to this device." | It reads "Updates the interface language immediately and saves it to your account." (The Theme helper does match: "Applies the selected theme immediately on this device.") |
| 2 | AC6 | "Deutsch" changes the interface language only after the page is reloaded. | It changes immediately, with no reload. The page, the sidebar and the account menu were German right after choosing "Deutsch". It also persisted after a reload. |

Criteria that agree with the app: AC1, AC2, AC3, AC4, AC7, AC8 (the exact checks are in the cases above).

Other remarks (not a ticket-vs-app conflict, but worth knowing)
- Open question in the ticket: observed that existing memos keep their visibility and only new memos use the new default (TC-11). This is a description of current behaviour, not a decision.
- The Language row in the account menu is shown in the language list as "Deutsch"; in the menu the Theme value is truncated ("Mit System synch…") when the language is German.

## Not checked
- AC1 with Theme = "Light" and "Dark": only "Sync with system" and "Paper" were compared between menu and Preferences. Reason: not needed to cover the criterion; skipped to limit effort.
- AC1/AC4 with languages other than English and Deutsch (including choosing "British English" and seeing what changes). Reason: not tried.
- AC3 "after a reload" was checked on the Preferences page and in the account menu only, not on other screens.
- "Protected" as default visibility: its persistence and effect on a new memo were not tested (only that it is listed).
- Error paths and limits: neither the Theme/Language/visibility controls take free-text input, and I saw no error message for them, so no error message could be triggered.
- Behaviour for a second user or a non-admin account, and on a second device/browser (helper text claims the theme is stored on this device, and the language in the account): not tested; only one account was available.

## Test data and cleanup
- Created: one memo `qa-visibility-memo` (TC-11). Deleted at the end of testing; the Timeline showed "No memos yet" afterwards.
- Account settings of labadmin were changed during testing (Language, Theme, Default memo visibility) and restored to the values found at the start: English, Sync with system, Private.
- Nothing left that I could not remove.
