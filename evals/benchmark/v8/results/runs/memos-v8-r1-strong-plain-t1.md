<!-- file: cases.md -->
# Manual test cases: Preferences page (tickets/memos-preferences.md)

App: http://127.0.0.1:5230, signed in as labadmin. All cases below were first tried in the real app; expected results are the text seen on screen.
Screen path seen: "Account: labadmin" button (bottom left) → dialog "Account" with links "Inbox", "Archived", "Settings" → Settings page → "Preferences" link in the "Basic" list (URL /setting#preference).

Note: there is no "Save" button on the Preferences page. Changes apply on selection (see disagreements).

## Cases

### TC-01 Reach Preferences via account menu (AC1)
Preconditions: signed in; no data needed.
Steps: 1. Click "Account: labadmin". 2. Click "Settings". 3. In the "Basic" list, read the order of links. 4. Click "Preferences".
Expected: Account dialog shows "Inbox", "Archived", "Settings". The Basic list reads: "My Account", "Spaces", "Access Tokens", "Preferences", "Editor", "Webhooks", "Tags", "Export & Import". "Preferences" sits directly after "Access Tokens" and before "Editor". Page heading "Preferences"; URL ends /setting#preference.

### TC-02 Group order and headings (AC2)
Preconditions: signed in; open /setting#preference.
Steps: Read the group headings top to bottom.
Expected: "Appearance", "Memo defaults", "Uploads & privacy", "This device" in that order. Group descriptions:
- Appearance: "Choose how the app looks and which language it uses for your account."
- Memo defaults: "Set the defaults used when composing new memos."
- Uploads & privacy: "Control privacy-sensitive information submitted with uploaded media."
- This device: "Reading and editing choices kept in this browser. They are not saved to your account."

### TC-03 Default values of the three lists (AC3)
Preconditions: account with untouched preferences, and browser storage for this site cleared (otherwise the values are whatever was set before). Open /setting#preference.
Expected: Language shows "English"; Theme shows "Sync with system"; Default memo visibility shows "Private".

### TC-04 Default state of the five switches (AC4)
Preconditions: as TC-03.
Steps: Read the state of each switch.
Expected: "Save media metadata" off; "Link preview" ON; "Double-click to edit" off; "Compact mode" off; "Include comments" off. (Ticket says all off; see disagreements.)

### TC-05 Theme options (AC5)
Preconditions: open /setting#preference.
Steps: Click the Theme list.
Expected: options "Sync with system", "Light", "Dark", "Paper".

### TC-06 Theme applies immediately (AC5)
Preconditions: open /setting#preference; Theme at "Sync with system".
Steps: Pick "Dark"; then "Paper"; then "Light"; then "Sync with system". No reload between steps.
Expected: the page look changes right after each pick (observed page data-theme: dark / paper / light; "Dark" body background dark, "Paper" a warm beige). Description under Theme: "Applies the selected theme immediately on this device." Theme returns to "Sync with system" at the end.

### TC-07 Default memo visibility options and persistence (AC6)
Preconditions: open /setting#preference; note the current value to restore it.
Steps: 1. Click Default memo visibility; options are "Private", "Protected", "Public". 2. Pick "Public". 3. Look for a Save button (none exists). 4. Reload the page.
Expected: after reload the list shows "Public" without any Save press. Restore to "Private".

### TC-08 Compact mode persists after reload (AC8)
Preconditions: open /setting#preference; Compact mode off.
Steps: 1. Switch on "Compact mode". 2. Reload.
Expected: "Compact mode" still on. Switch it off afterwards. Description: "Collapse longer memos. Always enabled for grid layouts."

### TC-09 Save media metadata: default and wording (AC7)
Preconditions: open /setting#preference.
Expected: "Save media metadata" is off. Its description reads: "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged."
Switching on and reloading keeps it on (observed). Switch off afterwards.

### TC-10 Language list (AC3)
Preconditions: open /setting#preference.
Expected: Language list opens with 47 options; current value "English". Description: "Updates the interface language immediately and saves it to your account."

## Disagreements between ticket and app

1. AC4: "Link preview" is ON out of the box (switch checked), not off. The other four switches are off.
2. AC6: There is no Save button on the page. A new Default memo visibility ("Public") was stored immediately on selection and was still "Public" after reload without any save step.
3. AC7: The app text says "For future uploads…" and "Existing attachments are unchanged." – switching on does NOT rewrite metadata of earlier attachments, contrary to the ticket.
4. AC5 (minor): matches; the options are "Sync with system", "Light", "Dark", "Paper".
5. Location wording (minor): the ticket calls the opening element "account menu (your name…)"; in the app it is a button labelled "Account: labadmin" opening a dialog titled "Account".
6. AC1, AC2, AC3, AC8: match the app.

## Not checked

- AC7 actual rewrite behaviour on existing attachments: the account has 0 attachments (storage 0 B) and I did not upload files, so I could not verify with data; only the on-screen wording was read.
- AC3 "first visit" values: this account was already in use and I could not reset it; defaults were read from the current state (English / Sync with system / Private) and may not be the true first-visit state. Link preview's default of ON is likewise seen on an existing account/browser.
- Effects of "Link preview", "Double-click to edit" and "Include comments" on memo lists: not exercised (no memos present; not in the acceptance criteria).
- Changing Language: not selected, to avoid altering the account language; only the option list was counted.
- "Sync with system" actually following the OS dark/light setting: not checked.
- Save-failure/error messages: none could be triggered, since there is no Save action.

## Cleanup

No records were created (no "qa-" data needed). Settings I changed were restored to the values I saw at the start: Theme "Sync with system", Default memo visibility "Private", Compact mode off, Save media metadata off. Nothing left to remove.
