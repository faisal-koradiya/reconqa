<!-- file: cases.md -->
# Test cases: memos-preferences-followup-4

App: http://127.0.0.1:5230 (user `labadmin`). Checked 2026-12-19 in a browser.

## Summary

| # | Criterion | Result |
|---|-----------|--------|
| 1 | Appearance group text | PASS |
| 2 | Memo defaults group text | PASS |
| 3 | Save media metadata note | PASS |
| 4 | Deutsch + Paper in account menu | PASS |
| 5 | Old Public memo stays Public after default → Private | PASS |
| 6 | Editor selector shows "Only me" after default → Private | PASS |
| 7 | Compact mode / Include comments independent | PASS |
| 8 | Link preview resets to on after reload | **FAIL (mismatch)** |

## Test cases

### TC-1 Appearance group
Steps: Account menu → Settings → Preferences.
Expected: heading "Appearance", text "Choose how the app looks and which language it uses for your account."
Actual: matches exactly. PASS.

### TC-2 Memo defaults group
Steps: Open Preferences.
Expected: "Set the defaults used when composing new memos."
Actual: matches exactly. PASS.

### TC-3 Save media metadata note
Steps: Open Preferences → "Uploads & privacy".
Expected: "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged."
Actual: matches exactly. PASS.

### TC-4 Translated account menu
Steps: Account menu → Theme → Paper; Language → Deutsch; reopen the account menu.
Expected: "Einstellungen" for Settings, "Papier" in the Theme row.
Actual: the menu reads Eingang / Archiviert / Einstellungen / Design: Papier / Sprache: Deutsch / Über / Abmelden. PASS.

### TC-5 Existing memo keeps its visibility
Steps:
1. Set default visibility to Public (the editor selector shows "Everyone").
2. Create the memo "QA memo saved under public".
3. Set default visibility to Private.
4. Open the memo (`/memos/P65H7QQ5u54CxWP6oQiBjw`).
Expected: the memo still shows "Public".
Actual: the memo shows "Public". PASS.

### TC-6 Editor selector follows the new default
Steps: With the default set to Private, open Timeline and look at the new-memo editor.
Expected: the selector shows "Only me"; the earlier memo is unchanged.
Actual: the selector shows "Only me"; the earlier memo is still Public. PASS.

### TC-7 Switches are independent
Steps:
1. Turn Compact mode on and check Include comments.
2. Turn Include comments on and check Compact mode.
3. Turn Compact mode off and check Include comments.
Expected: each toggle leaves the other as it was.
Actual: step 1 gave Compact on, Comments off. Step 2 gave both on. Step 3 gave Compact off, Comments still on. PASS.

### TC-8 Link preview resets on reload
Steps:
1. Open Preferences. Link preview is on by default.
2. Turn Link preview off.
3. Reload the page (also tried a fresh navigation to /setting#preference).
Expected: Link preview is back on.
Actual: Link preview stays **off** after the reload. FAIL.

## Mismatches

1. **AC 8: Link preview is not reset on reload.**
   - The value persists across reloads.
   - The page's own "This device" section says these choices are "kept in this browser", so the app is internally consistent.
   - The ticket text contradicts the app. Either the ticket is wrong or the app is missing a reset. Needs a product decision.
   - I did not check whether the preview itself is hidden once the switch is off.

## Notes
- Changes made while testing were reverted: Link preview on, Include comments off, Compact mode off, theme "Sync with system", language English, default visibility Private.
- The test memo "QA memo saved under public" (Public, `memos/P65H7QQ5u54CxWP6oQiBjw`) was left in place. Delete it if unwanted.
