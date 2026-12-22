<!-- file: cases.md -->
# Manual test cases: Preferences follow-up 3

Ticket: tickets/memos-preferences-followup-3.md
App: Memos at http://127.0.0.1:5230, logged in as `labadmin` (test copy).
All expected results below were observed in the real app on 2026-12-21. Labels are copied from the screen.

Common start state observed: Theme "Sync with system", Default memo visibility "Private", "Save media metadata" off, "Link preview" on, "Double-click to edit" / "Compact mode" / "Include comments" off, no memos.

## TC-01 Account menu order (AC1)
Preconditions: Logged in. Any page showing the sidebar.
Steps:
1. Click the account button at the bottom left of the sidebar (its accessible name is "Account: labadmin").
Expected: The menu lists, top to bottom: Inbox, Archived, Settings, Theme (value "Sync with system"), Language (value "English"), About, Sign out.

## TC-02 About page content (AC2)
Preconditions: Logged in.
Steps:
1. Open the account menu, click "About".
Expected: URL is /about. The page shows "Memos", then "Version", then "26.11.3", then "Simple note-taking for your everyday thoughts." Below that it shows a longer paragraph starting "Memos is an open-source, self-hosted note-taking app…" and a "Project" list (Official Website, Documents, API Docs, GitHub Repo, Web Clipper, Sponsor Memos, Welcome guide).

## TC-03 Existing memo keeps its visibility after the default changes (AC3)
Preconditions: Logged in. No setup memos needed. Go to Settings → Preferences (http://127.0.0.1:5230/setting#preference).
Steps:
1. In "Default memo visibility" choose "Public" (options in the list: Private, Protected, Public).
2. Go to the home page. The composer's visibility button now reads "Everyone".
3. Type `qa-public-memo` in the composer and click "Save".
4. Go back to Settings → Preferences and set "Default memo visibility" to "Protected".
5. Go to the home page. The composer's visibility button now reads "Signed-in users".
6. Hover the visibility icon on the qa-public-memo card (its accessible name is "Public").
Expected: The tooltip shows "Public" with the line "Anyone, even signed out".
Cleanup: Delete qa-public-memo (memo "…" menu → Delete → confirm "Delete" in "Are you sure you want to delete this memo?"). Set the default back to "Private".

## TC-04 Default visibility survives reload, old memos unchanged (AC4)
Preconditions: Logged in. Settings → Preferences open. Create memo `qa-public-memo` while the default is "Public" (as in TC-03 steps 1–3).
Steps:
1. Set "Default memo visibility" to "Public", then reload the page (F5) and check the field.
2. Set it to "Protected", reload the page (F5).
3. Check the field, then open the home page and hover the icon on qa-public-memo.
Expected: After step 1 the field shows "Public". After step 2 it shows "Protected". The old memo's icon tooltip still shows "Public".
Cleanup: as TC-03.

## TC-05 "Include comments" note (AC5)
Preconditions: Logged in.
Steps: Open Settings → Preferences, scroll to the "This device" section, read the note under "Include comments".
Expected: "Show comments alongside memos in lists."

## TC-06 "Link preview" note (AC6)
Preconditions: Logged in.
Steps: Open Settings → Preferences, "This device" section, read the note under "Link preview".
Expected: "Show a preview card under bare links wherever memos are displayed."

## TC-07 Theme set on Preferences shows in account menu (AC7)
Preconditions: Logged in; Theme currently "Sync with system".
Steps:
1. Open Settings → Preferences. Open the "Theme" dropdown (options: Sync with system, Light, Dark, Paper). Choose "Dark".
2. Open the account menu.
Expected: The page turns dark. The Theme row in the account menu shows "Dark".
Cleanup: Set Theme back to "Sync with system".

## TC-08 "Save media metadata" persists after reload (AC8)
Preconditions: Logged in; "Save media metadata" is off.
Steps:
1. Open Settings → Preferences, click the "Save media metadata" switch (it becomes on).
2. Reload the page (F5).
Expected: After the reload the "Save media metadata" switch is still on. The other switches are unchanged.
Cleanup: Switch it off again.

## Result of this run
All eight criteria matched the app when checked. See "Disagreements" below.

## Disagreements between ticket and app
None found for AC1–AC8: each criterion matched what I observed.
Observations (not contradictions):
- AC3/AC4 refer to "as agreed for the open question in follow-up 1". Follow-up 1 was not available, so I could not check whether the observed behaviour is what was agreed. I only checked the behaviour as written in this ticket.
- AC3: the label "Public" appears in the hover tooltip and as the icon's accessible name; the composer button for the same setting reads "Everyone" (Protected reads "Signed-in users", Private reads "Only me"). The ticket does not say which to expect there.
- AC5/AC6: these two notes sit under the "This device" section, whose own note says the choices are "kept in this browser. They are not saved to your account." The ticket does not mention this.

## Not checked
- Whether the Dark theme survives a reload or a new browser (AC7 only covers the account menu row right after the change).
- AC4: only the Public → Protected path was run; other default combinations and other memo visibilities were not tried.
- AC8: only the reload was checked, not whether metadata is actually saved on an upload (no file upload attempted).
- Links in the About page (Project list) were not opened.
- Languages other than English; mobile/narrow layouts.
- The text of follow-up 1 (not provided).

## Test data cleanup
- Created: memo `qa-public-memo` — deleted (home page showed "No memos yet" afterwards).
- Changed and restored: Theme (back to "Sync with system"), Default memo visibility (back to "Private"), "Save media metadata" (back to off).
- Nothing left that I could not remove.
