<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 4

Ticket: tickets/memos-preferences-followup-4.md
App: Memos at http://127.0.0.1:5230, checked in the browser on 2026-12-21 (user `labadmin`, English UI).

Every expected result below is text I saw on screen. Where the app's text differs from the ticket, the app's text is used and the difference is listed under "Ticket vs app".

Start state seen before testing: Language English, Theme "Sync with system", Default memo visibility "Private", "Save media metadata" off, "Link preview" on, "Double-click to edit" off, "Compact mode" off, "Include comments" off.

Path used: account button (bottom left, accessible name "Account: labadmin") → Settings → Preferences. Direct URL: /setting#preference.

## Cases

### TC-01 (AC1) Appearance group heading and text
- Preconditions: Signed in, UI language English.
- Steps: Open Settings → Preferences.
- Expected: The first group heading is "Appearance". Its text is "Choose how the app looks and which language it uses for your account." Its rows are "Language" ("Updates the interface language immediately and saves it to your account.") and "Theme" ("Applies the selected theme immediately on this device.").
- Result seen: Matches.

### TC-02 (AC2) Memo defaults group text
- Preconditions: Signed in, UI language English.
- Steps: Open Settings → Preferences and read the second group.
- Expected: The heading is "Memo defaults". Its text is "Set the defaults used when composing new memos." Its row is "Default memo visibility" ("Visibility applied to newly created memos unless changed in the editor.").
- Result seen: Matches.

### TC-03 (AC3) Save media metadata note
- Preconditions: Signed in, UI language English.
- Steps: Open Settings → Preferences and find the group "Uploads & privacy".
- Expected: The group text is "Control privacy-sensitive information submitted with uploaded media." The row "Save media metadata" has the note "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged." The switch is off by default.
- Result seen: Matches.

### TC-04 (AC4) German UI with Paper theme
- Preconditions: Signed in. Note the current Language and Theme so you can restore them at the end.
- Steps:
  1. Open Settings → Preferences. In Theme, choose "Paper".
  2. In Language, type "Deutsch" and choose the option "Deutsch de".
  3. Open the account menu (the button at bottom left).
- Expected:
  - The Preferences page title is "Einstellungen". The Theme row is labelled "Design" and shows "Papier". The first group is "Aussehen". Its text is "Wählen Sie aus, wie die App aussieht und welche Sprache sie für Ihr Konto verwendet."
  - The account menu lists "Eingang", "Archiviert", "Einstellungen", "Design" with the value "Papier", "Sprache" with the value "Deutsch", "Über" and "Abmelden".
- Result seen: Matches.
- Cleanup: Set Language back to English (type "English", choose the option) and Theme back to "Sync with system".

### TC-05 (AC5) Earlier memo keeps its visibility after the default changes
- Preconditions: Signed in, UI language English. Note the current Default memo visibility so you can restore it.
- Steps:
  1. In Preferences, set "Default memo visibility" to "Public".
  2. Click "New memo". The visibility button reads "Everyone". Type `qa-public memo` and click "Save".
  3. Back in Preferences, set "Default memo visibility" to "Private".
  4. Open Timeline (/) and look at the badge on the memo "qa-public memo".
- Expected: The memo's badge button reads "Public".
- Result seen: Matches.
- Cleanup: Delete the memo from its "More" menu → "Delete". Confirm "Are you sure you want to delete this memo?" with "Delete". Restore the default visibility.

### TC-06 (AC6) Next new memo uses the new default
- Preconditions: Signed in. Note the current default so you can restore it. Do not rely on any memo existing.
- Steps:
  1. In Preferences, set "Default memo visibility" to "Private".
  2. Click "New memo".
  3. Read the visibility button next to "Add".
- Expected: The button reads "Only me". Its menu also lists "Signed-in users" and "Everyone". "Save" is disabled with the message "Content, attachment, or file required".
- Result seen: Matches. Close the editor with "Cancel".
- Note: Preferences uses the labels Private / Protected / Public. The editor uses Only me / Signed-in users / Everyone. "Public" is "Everyone" and "Protected" is "Signed-in users" (I did not test Protected).

### TC-07 (AC7) Compact mode and Include comments are independent
- Preconditions: Signed in. In "This device", both "Compact mode" and "Include comments" are off. If not, switch them off first.
- Steps:
  1. Switch "Compact mode" on. Check "Include comments".
  2. Switch "Compact mode" off, then switch "Include comments" on. Check "Compact mode".
  3. Switch "Compact mode" on again. Check "Include comments".
- Expected: Step 1: Compact on, Include comments off. Step 2: Compact off, Include comments on. Step 3: both on.
- Result seen: Matches.
- Cleanup: Switch both off.

### TC-08 (AC8) Link preview after a reload
- Preconditions: Signed in. "Link preview" is on, which is its state at the start.
- Steps:
  1. Open Preferences. Switch "Link preview" off.
  2. Reload the page (browser reload).
  3. Read the "Link preview" switch.
- Expected (as seen in the app): The switch is still off after the reload. The setting is kept in this browser. The group text says "Reading and editing choices kept in this browser. They are not saved to your account."
- Result seen: The switch stayed off. This differs from the ticket (see AC8 below).
- Cleanup: Switch "Link preview" back on.

## Ticket vs app (disagreements)

- **AC8:** The ticket says that after "Link preview" is switched off and the page is reloaded, it is back on because the page always starts from defaults. In the app it stays off after a reload. The same was true of "Compact mode" and "Include comments", which were still on after the reload. The "This device" group says these choices are "kept in this browser".
- **AC5 and AC6 (labels):** The ticket uses "Public" for the preference and "Only me" for the editor, as if they were one scale. The app uses two label sets: Private / Protected / Public in Preferences, and Only me / Signed-in users / Everyone in the editor. A new memo made under the "Public" default shows "Everyone" in the editor, and its badge in the timeline reads "Public". The behaviour in AC5 and AC6 agrees with the app. Only the wording is easy to misread.
- **AC5 (premise):** The ticket speaks of changing the default "from Public". In the app the default I started with was "Private". Public has to be chosen first.
- **AC4:** Agrees. Extra detail: the Theme row in German is labelled "Design" (not "Theme"), and its option on the page and in the menu is "Papier".
- AC1, AC2, AC3, AC5 (behaviour), AC6 (behaviour) and AC7 agree with the app.

## Not checked

- **About page:** The ticket's "Where" line mentions it, but no criterion covers it. I did not open it.
- **Persistence after reload:** I did not reload to check that the Language, Theme and Default memo visibility choices persist.
- **Other German texts:** I did not check the German text of the other Preferences groups ("Uploads & privacy", "This device") or the Preferences labels in other languages.
- **Visibility option "Protected" / "Signed-in users":** Not selected, so memo behaviour under it was not checked.
- **Effects of "Compact mode", "Include comments" and "Link preview" on memo lists or link cards:** Only the switch states were checked. No long memo, comment or bare link was created.
- **"Save media metadata" switch:** I did not toggle it and did not upload media, so the effect on uploads is unchecked.
- **"Double-click to edit":** Not toggled.
- **Error paths and limits:** None found. Preferences has only switches and dropdowns with fixed options, and I found no text input or error message to trigger there. The language box accepts typed text for filtering, but I did not test unmatched input.

## Test data and settings

- Created: one memo `qa-public memo`. It was deleted and no "qa-" item remains on the Timeline.
- Preferences I changed on the existing account `labadmin` and put back to the start state: Language (English), Theme (Sync with system), Default memo visibility (Private), Link preview (on), Compact mode (off), Include comments (off).
- Could not remove: nothing.
