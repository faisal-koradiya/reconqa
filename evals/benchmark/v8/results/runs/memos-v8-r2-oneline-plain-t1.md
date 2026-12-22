<!-- file: cases.md -->
# Test cases: Preferences page (tickets/memos-preferences.md)

App: http://127.0.0.1:5230, user `labadmin`. Checked in the browser on 2026-12-21.
Not checked: reaching Preferences through the account-menu popup (I used /setting directly), and the visual look of the Light and Paper themes.

## Test cases

| ID | AC | Steps | Expected | Actual | Result |
|----|----|-------|----------|--------|--------|
| TC1 | 1 | Open Settings and read the "Basic" list | Preferences sits directly after Access Tokens and before Editor | Order is My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import | PASS (account-menu path not exercised) |
| TC2 | 2 | Open Preferences and read the group headings | Appearance, Memo defaults, Uploads & privacy, This device, in that order | Same four headings, same order | PASS |
| TC3 | 3 | First visit: read Language, Theme, Default memo visibility | English, Sync with system, Private | English, Sync with system, Private | PASS |
| TC4 | 4 | First visit: read the five switches | All five off | Save media metadata, Double-click to edit, Compact mode and Include comments are off. **Link preview is ON.** | **FAIL** (M1) |
| TC5 | 5 | Open the Theme list, pick Dark | Options are System, Light, Dark, Paper. The look changes at once. | Options are Sync with system, Light, Dark, Paper. Picking Dark set data-theme=dark and a dark background straight away. | PASS (Light and Paper not visually checked) |
| TC6 | 6 | Change Default memo visibility to Public, look for Save, reload | The value is stored only after Save is pressed. After reload the page shows Public. | The page has no Save button. The change was stored as soon as I picked it, and Public showed after reload. | **FAIL** (M2) |
| TC7 | 7 | Read the "Save media metadata" description and check its default | Off by default. Turning it on also rewrites metadata of earlier attachments. | Off by default. The page text says "For future uploads… Existing attachments are unchanged." | **FAIL** (M3) |
| TC8 | 8 | Switch Compact mode on, reload | Still on | Still on after reload | PASS |

## Mismatches

- **M1 (AC4):** "Link preview" is on by default. The ticket says all five switches are off. Either the ticket or the default needs to change.
- **M2 (AC6):** The ticket says the visibility change is stored only after Save is pressed, but the page has no Save button. Changes are stored immediately, and the page's own copy says language is saved at once. The ticket wording does not match the app.
- **M3 (AC7):** The ticket says switching "Save media metadata" on also rewrites the metadata of attachments uploaded earlier. The app's description says it applies to future uploads only and that existing attachments are unchanged. I did not switch it on, and the account has no attachments (0 B), so the actual behaviour is untested.

## Notes

- The ticket does not mention that Language and Theme apply immediately. The page says Language is saved to the account and Theme is applied on this device.
- The "This device" group says its settings stay in this browser and are not saved to the account. AC8 (Compact mode survives a reload) held in the same browser. I did not test it from another browser or device.
- I restored the changes I made during testing: Theme is back to Sync with system, visibility to Private, and Compact mode to off.
