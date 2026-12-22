<!-- file: cases.md -->
# Test cases: memos-preferences-followup-4

App: http://127.0.0.1:5230 (logged in as labadmin). Executed in the browser on 2026-12-21.

| # | Criterion | Steps | Expected | Actual | Result |
|---|-----------|-------|----------|--------|--------|
| TC1 | AC1 Appearance group text | Settings → Preferences, read first group | Heading "Appearance"; text "Choose how the app looks and which language it uses for your account." | Exact match | PASS |
| TC2 | AC2 Memo defaults text | Read second group | "Set the defaults used when composing new memos." | Exact match | PASS |
| TC3 | AC3 Save media metadata note | Read note under "Save media metadata" | "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged." | Exact match | PASS |
| TC4 | AC4 German + Paper | Theme = Paper, Language = Deutsch, open account menu | "Einstellungen" for Settings, "Papier" in Theme row | Menu: Eingang, Archiviert, Einstellungen, Design / Papier, Sprache / Deutsch, Über, Abmelden | PASS |
| TC5 | AC5 Old memo keeps visibility | Default = Public; save memo "QA public memo followup-4"; change default to Private; view the memo | Memo still shows "Public" | Memo's visibility button is labelled "Public" | PASS |
| TC6 | AC6 Next-memo selector | After switching default to Private, open the editor on Timeline | Selector shows "Only me" | Selector shows "Only me" | PASS |
| TC7 | AC7 Compact/Include comments independent | (a) Compact on → check Include comments. (b) Include comments on → check Compact. (c) Compact off → check Include comments | The other switch is unchanged each time | (a) comments stayed off; (b) compact stayed on; (c) comments stayed on | PASS |
| TC8 | AC8 Link preview resets on reload | Link preview is on by default; switch it off; reload the page | Link preview back on | After reload it is still **off** | **FAIL** |

## Mismatches

1. **AC8 / TC8: Link preview does not reset on reload.** The ticket says the Preferences page always starts from the defaults, so the switch should be on again after a reload. In the app, the off state persists across a reload. This matches the section text "Reading and editing choices kept in this browser", so the app and the ticket disagree about the intended behaviour. Product needs to confirm which is right. The same persistence probably applies to the other "This device" switches. I only reloaded after changing Link preview, with Compact off and Include comments on. Include comments also kept its value after the reload.

## Notes (not mismatches)

- The editor's visibility selector labels "Public" as "Everyone" while the memo card uses "Public". The ticket doesn't mention this, so it may be worth a wording check.
- AC5 and AC6 were checked only against the visible UI (memo card label, editor selector), not the API.

## Test state left behind

- Default visibility is back to Private, language to English, and Link preview and Include comments to their original values. Compact mode is off.
- Theme is now **Paper**. It was "Sync with system" at the start, and I did not restore it.
- The memo "QA public memo followup-4" (Public) was created and not deleted.
