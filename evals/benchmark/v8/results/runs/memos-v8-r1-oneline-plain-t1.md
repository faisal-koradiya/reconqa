<!-- file: cases.md -->
# Test cases: Preferences page (tickets/memos-preferences.md)

Checked against http://127.0.0.1:5230 as `labadmin` (browser, 2026-12-19).

## Test cases

| ID | AC | Steps | Expected | Result |
|----|----|-------|----------|--------|
| TC1 | 1 | Open account menu → Settings; read the Basic list | "Preferences" is listed right after "Access Tokens", before "Editor" | PASS (My Account, Spaces, Access Tokens, Preferences, Editor, …) |
| TC2 | 2 | Open Preferences; read the group headings | Appearance, Memo defaults, Uploads & privacy, This device, in that order | PASS |
| TC3 | 3 | First visit: read Language, Theme, Default memo visibility | English / Sync with system / Private | PASS |
| TC4 | 4 | Read all five switches on a fresh profile | All five off | **FAIL**: "Link preview" is on by default; the other four are off |
| TC5 | 5 | Open Theme list; choose Dark | Options: system, Light, Dark, Paper; the app changes at once | PASS (Sync with system, Light, Dark, Paper; Dark gave `data-theme=dark`, body bg rgb(15,15,15)). Light and Paper not individually checked |
| TC6 | 6 | Change Default memo visibility to Public; look for a Save button; reload | Value is stored only after Save is pressed; the new value shows after reload | **FAIL**: the page has no Save button. The change is stored at once and Public showed after reload |
| TC7 | 7 | Read the "Save media metadata" description; switch it on | Off by default; switching on also rewrites metadata of earlier attachments | **FAIL**: off by default, but the page says "For future uploads… Existing attachments are unchanged." Rewriting was not tested (no attachments exist: storage 0 B) |
| TC8 | 8 | Switch Compact mode on; reload | Still on | PASS (aria-checked true after reload) |

## Mismatches

1. **AC4**: "Link preview" is switched on out of the box. The ticket says all five switches are off.
2. **AC6**: There is no Save button. Default memo visibility is saved immediately on selection. It persists after reload, but not through a Save step.
3. **AC7**: The UI states that existing attachments are unchanged, which contradicts the ticket's "also rewrites the metadata of attachments that were uploaded earlier". Either the ticket or the app needs correcting. The privacy-safe behaviour is the app's.

## Notes

- The "This device" description says those settings are kept in this browser only. TC8 passing was confirmed by reload in the same browser, not a different device or profile.
- The Language combobox shows English (value `en`); its inner text is empty in the DOM, but the accessible name is "English".
- State was restored afterwards: Theme Sync with system, visibility Private, Compact mode off. Not restored: none.
