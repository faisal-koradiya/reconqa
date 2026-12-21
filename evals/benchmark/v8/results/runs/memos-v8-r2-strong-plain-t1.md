<!-- file: cases.md -->
# Manual test cases: Preferences page (ticket tickets/memos-preferences.md)

App: http://127.0.0.1:5230, signed in as `labadmin`. Preferences URL: `/setting#preference`.
Expected results below are what the app did when I checked it (2026-12-21), with labels copied from the screen. Where the app contradicts the ticket, the case says so and refers to the discrepancy list.

Common precondition (all cases): signed in; the account has no qa- data needed. Where a case needs a non-default value it states how to set it first. No test data had to be created, so there is nothing to clean up (see "Cleanup").

## TC-01 Reach Preferences from the account menu (AC1)
Preconditions: signed in, on any page.
Steps:
1. Click the button "Account: labadmin" (bottom left of the sidebar).
2. Click the link "Settings".
3. In the settings list under "Basic", read the order of entries.
4. Click "Preferences".
Expected:
- The account menu (dialog "Account") shows the links "Inbox", "Archived", "Settings", a "Preferences" region with only the buttons "Theme" and "Language", then "About" and "Sign out".
- Settings opens at /setting (page "My Account").
- "Basic" lists in order: "My Account", "Spaces", "Access Tokens", "Preferences", "Editor", "Webhooks", "Tags", "Export & Import". "Preferences" is directly after "Access Tokens" and before "Editor".
- Clicking "Preferences" opens /setting#preference with heading "Preferences".

## TC-02 Group order and headings (AC2)
Preconditions: open /setting#preference.
Steps: read the section headings from top to bottom.
Expected: "Appearance", "Memo defaults", "Uploads & privacy", "This device", in this order. Sub-texts:
- Appearance: "Choose how the app looks and which language it uses for your account."
- Memo defaults: "Set the defaults used when composing new memos."
- Uploads & privacy: "Control privacy-sensitive information submitted with uploaded media."
- This device: "Reading and editing choices kept in this browser. They are not saved to your account."

## TC-03 Default values of the selectors (AC3)
Preconditions: account at default state for Language, Theme and Default memo visibility (they were so at the start of my session).
Steps: open /setting#preference and read the Language, Theme and Default memo visibility fields.
Expected: Language shows "English"; Theme shows "Sync with system"; Default memo visibility shows "Private".

## TC-04 Default state of the five switches (AC4) – ticket disagrees
Preconditions: browser with default state for this site (no saved "memos-device-preferences" in local storage) and an account on defaults.
Steps: open /setting#preference and read the five switches.
Expected (observed): "Save media metadata" off; "Link preview" ON (checked); "Double-click to edit" off; "Compact mode" off; "Include comments" off. Only four are off. See discrepancy D1.

## TC-05 Theme choices and immediate effect (AC5)
Preconditions: Theme is "Sync with system".
Steps:
1. Open the Theme list.
2. Pick "Dark"; then reopen and pick "Paper"; then reopen and pick "Light".
3. Reopen and pick "Sync with system".
Expected:
- The list offers exactly: "Sync with system", "Light", "Dark", "Paper".
- Each pick changes the app look at once, with no Save (Dark: page background rgb(15, 15, 15); Paper: rgb(245, 237, 228); Light: a near-white background).
- Helper text under Theme: "Applies the selected theme immediately on this device."
Cleanup: end with "Sync with system".

## TC-06 Default memo visibility is stored without any Save (AC6) – ticket disagrees
Preconditions: Default memo visibility is "Private".
Steps:
1. Open the Default memo visibility list. Note the options.
2. Pick "Protected". Look for a Save button anywhere on the page.
3. Reload the page (full reload).
Expected (observed):
- Options: "Private", "Protected", "Public".
- The page has no Save button (the only buttons in the main area are the navigation toggle, the space button, and the selectors).
- After the reload the field shows "Protected": it was stored on selection. See discrepancy D2.
Cleanup: set it back to "Private".

## TC-07 Save media metadata: switch and wording (AC7) – ticket disagrees
Preconditions: "Save media metadata" is off.
Steps:
1. Read the helper text under "Save media metadata".
2. Switch it on, reload, read it again.
Expected (observed):
- It is off by default.
- Text: "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged."
- On after the reload. The app says existing attachments are unchanged, which contradicts the ticket (D3). Whether old attachments are actually rewritten was not verified (see Not checked).
Cleanup: switch it back off.

## TC-08 Compact mode persists after reload (AC8)
Preconditions: "Compact mode" is off.
Steps: switch "Compact mode" on; reload the page.
Expected: "Compact mode" is still on after the reload (kept in this browser; local storage key "memos-device-preferences"). Helper text: "Collapse longer memos. Always enabled for grid layouts."
Cleanup: switch it off.

## TC-09 Remaining switch labels and texts (AC4 support)
Preconditions: open /setting#preference.
Expected texts:
- "Link preview": "Show a preview card under bare links wherever memos are displayed."
- "Double-click to edit": "Open your own memos in the editor by double-clicking them."
- "Include comments": "Show comments alongside memos in lists."

## TC-10 Language list (AC3 support)
Preconditions: Language is "English".
Steps: open the Language list.
Expected: a long list of languages in their own names (e.g. "English", "British English", "Deutsch", "Français", "日本語", "简体中文"). Helper text: "Updates the interface language immediately and saves it to your account." (I did not change the language.)

## Discrepancies between ticket and app
- D1 (AC4): "Link preview" is switched ON by default, not off. The other four switches are off.
- D2 (AC6): There is no Save button. A new Default memo visibility is stored immediately on selection and still shown after a reload.
- D3 (AC7): The app text says "Existing attachments are unchanged." and describes the switch as applying "For future uploads", so it does not rewrite the metadata of earlier attachments, as the ticket claims. (Text-based finding; the behaviour itself was not tested.)
- AC1: matches (Settings is reached via the account menu; Preferences sits after "Access Tokens", before "Editor"). Note the menu itself has no "Preferences" link; it goes through "Settings".
- AC2, AC3, AC5 (the Theme list's fourth choice is labelled "Paper"; Light/Dark/Paper all apply at once), AC8: match.

## Not checked
- AC7 rewriting of earlier attachments: the account has no attachments (Attachment storage 0 B), and creating one would require uploading a file; I did not upload, so actual behaviour on existing attachments is unverified.
- Effects of "Link preview", "Double-click to edit", "Include comments" on memo lists, and of Compact mode on memo display: not exercised (no memos exist; not needed for the ticket's criteria).
- Changing Language: not done, to avoid altering the account language; its persistence was not tested.
- "First visit" in the literal sense (a fresh account/browser profile): not available; I relied on the existing state, which was at defaults.

## Cleanup
I created no records. I changed preferences on the existing account for testing and restored all of them: Theme "Sync with system", Default memo visibility "Private", "Save media metadata" off, "Compact mode" off. Nothing is left to remove. One note: the browser's local storage now contains a "memos-device-preferences" entry from my toggling.
