<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 4 (ticket memos-preferences-followup-4.md)

App: http://127.0.0.1:5230 (Memos, logged in as labadmin). All expected results below were observed in the app on 2026-12-19.

Navigation used: account button at bottom left (label "Account: labadmin", shows "labadmin") → "Settings", or sidebar "Preferences" (URL /setting#preference). The page title is "Preferences".

Initial state found (restored at the end): Language English, Theme "Sync with system", Default memo visibility "Private", all switches off except "Link preview" on.

## TC-01 Appearance group text (AC 1)
Preconditions: Logged in; language English.
Steps: 1. Open /setting#preference.
Expected: The first group heading is "Appearance". Its text is "Choose how the app looks and which language it uses for your account." It contains "Language" and "Theme".
Result when run: matches ticket.

## TC-02 Memo defaults group text (AC 2)
Preconditions: Logged in; language English.
Steps: 1. Open /setting#preference.
Expected: A group headed "Memo defaults" with the text "Set the defaults used when composing new memos." It contains "Default memo visibility" with the note "Visibility applied to newly created memos unless changed in the editor."
Result when run: matches ticket.

## TC-03 Save media metadata note (AC 3)
Preconditions: Logged in; language English.
Steps: 1. Open /setting#preference. 2. Read the note under "Save media metadata" (group "Uploads & privacy").
Expected: "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged." The switch is off by default.
Result when run: matches ticket.

## TC-04 German and Paper theme in the account menu (AC 4)
Preconditions: Logged in. Note current Language and Theme to restore them later.
Steps:
1. Open /setting#preference.
2. Open the "Theme" dropdown (options: "Sync with system", "Light", "Dark", "Paper"). Pick "Paper".
3. Open the "Language" dropdown, pick "Deutsch".
4. Open the account menu (bottom-left button "labadmin").
Expected: The page heading becomes "Einstellungen". The Theme control is labelled "Design" and shows "Papier". The account menu lists: "Eingang", "Archiviert", "Einstellungen", "Design" (value "Papier"), "Sprache" (value "Deutsch"), "Über", "Abmelden". The Settings row reads "Einstellungen" and the Theme row value reads "Papier".
Result when run: matches ticket. Note: the row label is "Design", not "Theme", so the ticket's "Theme row" refers to this row.
Cleanup: Set "Sprache" back to English and "Design" back to "Sync with system" (in English: "Sync with system").

## TC-05 Earlier Public memo keeps its visibility after the default changes to Private (AC 5)
Preconditions: Logged in; language English. Set "Default memo visibility" to "Public". Create a memo "qa-memo-public" via the "New memo" button (the selector shows "Everyone"), then Save. Then set "Default memo visibility" to "Private".
Steps: 1. Open / (Timeline). 2. Look at the visibility button on the "qa-memo-public" card (top right, next to "More").
Expected: The card's visibility button has the accessible name "Public" (shown as a globe icon only, there is no visible "Public" text). The memo is unchanged.
Result when run: matches ticket (the "Public" label is only on the icon).
Cleanup: Delete "qa-memo-public" (card "More" → "Delete" → confirm dialog "Are you sure you want to delete this memo?" → "Delete"). Restore default visibility to the initial value.

## TC-06 Visibility selector for the next new memo shows "Only me" (AC 6)
Preconditions: Logged in; language English. Set "Default memo visibility" to "Private".
Steps: 1. Click "New memo" (or look at the composer on /). 2. Read the visibility button. 3. Open it.
Expected: The button reads "Only me". Its options are "Only me", "Signed-in users", "Everyone". (Preferences dropdown names are "Private", "Protected", "Public", so the composer uses different words.) With default "Public" the button shows "Everyone".
Result when run: matches ticket.
Cleanup: Press "Cancel" in the dialog; nothing is saved.

## TC-07 Compact mode and Include comments are independent (AC 7)
Preconditions: Logged in; open /setting#preference; both switches off.
Steps:
1. Switch "Compact mode" on. Check "Include comments".
2. Switch "Include comments" on. Check "Compact mode".
3. Switch "Compact mode" off. Check "Include comments".
Expected: After step 1 Compact mode is on and Include comments is still off. After step 2 both are on. After step 3 Compact mode is off and Include comments is still on.
Result when run: matches ticket.
Cleanup: Switch "Include comments" off.

## TC-08 Link preview after reload (AC 8)
Preconditions: Logged in; open /setting#preference; "Link preview" is on (the default seen).
Steps: 1. Switch "Link preview" off. 2. Reload the page (/setting#preference). 3. Read the "Link preview" switch.
Expected (observed): The switch is still off after the reload. The setting is kept; the page does not return to defaults. "Include comments", switched on in the same session, also stayed on after reload. This matches the note "Reading and editing choices kept in this browser. They are not saved to your account."
Result when run: DISAGREES with ticket (see below).
Cleanup: Switch "Link preview" on again.

## Disagreements between ticket and app

- **AC 8**: The ticket says that after "Link preview" is switched off and the page is reloaded, it is back on because the page always starts from the defaults. In the app it stays off after reload (switch value false), and other switches also keep their values. The group note on the page says the choices are kept in this browser.
- No other disagreement found. AC 1, 2, 3, 4, 5, 6 and 7 match what I saw. Wording notes (not disagreements): in AC 4 the row is labelled "Design" in German; in AC 5 "Public" exists only as the icon's accessible name; in AC 6 "Only me" is the composer wording while the Preferences dropdown says "Private".

## Not checked

- The About page (ticket "Where" says it is reached from the account menu): the acceptance criteria say nothing about it, so I did not open it.
- Whether the "Link preview" setting survives a different browser or a cleared browser storage: not tried.
- A real link preview card under a bare link, and the visible effect of Compact mode and Include comments on memo lists: not tried. Only the switch states were checked.
- Languages other than Deutsch: not tried.
- Theme names in German for "Light" and "Dark": not checked (only "Papier" was seen).

## Test data and cleanup

- Created: one memo "qa-memo-public". Deleted; the Timeline then showed 0 memo cards.
- Changed and restored: Language (English), Theme (Sync with system), Default memo visibility (Private), Compact mode (off), Include comments (off), Link preview (on). The account-level values (language, visibility) are the ones I found.
- Not removed: nothing.
