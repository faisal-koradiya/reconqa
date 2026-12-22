<!-- file: cases.md -->
# Manual test cases: memos-preferences-followup-3

App: http://127.0.0.1:5230 (signed in as `labadmin`). Checked in the real app on 2026-12-19.
Account menu = button "Account: labadmin" (bottom left). It opens a dialog named "Account".
Preferences = Settings → left list "Preferences" (URL `/setting#preference`).

Original state (restored after testing): Theme "Sync with system", Default memo visibility "Private", "Save media metadata" off.

## TC-01 Account menu order (AC1)
Preconditions: signed in. No test data needed.
Steps:
1. Click the button "Account: labadmin".
Expected: The "Account" dialog lists, top to bottom: link "Inbox", link "Archived", link "Settings", a separator, the row "Theme" (value "Sync with system" by default), the row "Language" (value "English"), a separator, link "About", button "Sign out".
Observed: matches.

## TC-02 About page content (AC2)
Preconditions: signed in.
Steps:
1. Open the account menu and click "About" (URL `/about`).
Expected: The page shows "Memos", then "Version", then "26.11.3", then "Simple note-taking for your everyday thoughts." After that comes a longer paragraph starting "Memos is an open-source, self-hosted note-taking app...", then a "Project" list.
Observed: matches.

## TC-03 Saved memo keeps "Public" after the default changes to "Protected" (AC3)
Preconditions: signed in. Default memo visibility is "Private". The timeline has no memos named qa-*.
Steps:
1. Settings → Preferences → combobox "Default memo visibility" → choose "Public".
2. Go to the timeline `/`. The visibility button in the editor reads "Everyone".
3. Type `qa-memo-public` in the editor and click "Save".
4. Settings → Preferences → "Default memo visibility" → choose "Protected".
5. Go to `/`. The editor visibility button now reads "Signed-in users".
6. On the memo qa-memo-public, hover the visibility button (accessible name "Public").
Expected: A popover shows "Public" and "Anyone, even signed out". The memo is still Public.
Observed: matches.
Cleanup: set the default back to "Private"; memo More → "Delete" → confirm with "Delete".

## TC-04 New default persists after reload; older memos unchanged (AC4)
Preconditions: signed in. Create the memo `qa-memo-public` as in TC-03 steps 1–3 (default "Public").
Steps:
1. Preferences → "Default memo visibility" → "Protected".
2. Reload the page (`F5`) and open Preferences.
3. Go to `/` and look at the memo qa-memo-public.
Expected: Step 2 shows "Protected" in "Default memo visibility". Step 3 still shows the visibility button "Public" on the memo.
Observed: matches.
Cleanup: as TC-03.

## TC-05 Note under "Include comments" (AC5)
Preconditions: signed in.
Steps:
1. Open Preferences and scroll to the "This device" section.
Expected: The "Include comments" row has the note "Show comments alongside memos in lists." The switch is off by default.
Observed: matches.

## TC-06 Note under "Link preview" (AC6)
Preconditions: signed in.
Steps:
1. Open Preferences, "This device" section.
Expected: The "Link preview" row has the note "Show a preview card under bare links wherever memos are displayed." The switch is on by default.
Observed: matches.

## TC-07 Theme Dark shows in the account menu (AC7)
Preconditions: signed in. Theme is "Sync with system".
Steps:
1. Preferences → Appearance → combobox "Theme". Options seen: "Sync with system", "Light", "Dark", "Paper". Choose "Dark".
2. Click "Account: labadmin".
Expected: The Theme row reads "Theme" / "Dark". The page `data-theme` is `dark`.
Observed: matches.
Cleanup: set Theme back to "Sync with system".

## TC-08 "Save media metadata" persists after reload (AC8)
Preconditions: signed in. "Save media metadata" is off.
Steps:
1. Preferences → Uploads & privacy → click the switch "Save media metadata" (now on).
2. Reload the page and open Preferences.
Expected: The switch "Save media metadata" is still on.
Observed: matches.
Cleanup: switch it off again.

## Disagreements between ticket and app
None found. All 8 criteria matched what I saw in the app.
Notes, not disagreements:
- AC3/AC4 refer to follow-up 1, which I didn't have. I tested only what the ticket states.
- AC3: the popover with "Public" opens on hover. The ticket says "label ... hovered", and that is consistent.
- AC5 and AC6 notes sit in the "This device" section. The ticket doesn't name a section. That section says its choices are "kept in this browser. They are not saved to your account."
- The editor's visibility button uses different words from the setting: "Public" shows as "Everyone", "Protected" as "Signed-in users", "Private" as "Only me".

## Not checked
- AC3/AC4: the hover label of a memo saved as "Protected" or "Private". I only created a "Public" memo.
- AC7: Light and Paper themes, and whether Dark persists after reload. Only the menu row after choosing Dark was checked.
- AC8: whether the metadata setting changes anything on real uploads. I didn't upload files. The setting also wasn't checked in a second browser or account.
- AC1: Theme/Language values for non-default languages, and the menu for non-admin users. I had only the admin account.
- AC5/AC6: the effect of the switches on the memo lists. I only checked the note text.
- Whether Default memo visibility follows the account to another device.

## Test data cleanup
- Memo `qa-memo-public`: deleted (timeline showed "No memos yet" afterwards).
- Settings changed and restored: Theme (back to "Sync with system"), Default memo visibility (back to "Private"; the editor shows "Only me"), "Save media metadata" (switched back off; I clicked it off but did not reload to confirm).
- Nothing left that I couldn't remove.
