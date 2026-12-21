<!-- file: cases.md -->
# Test cases: memos-preferences-followup-3

App: http://127.0.0.1:5230 (signed in as `labadmin`). Run on 2026-12-21.

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| 1 | 1 | Open account menu (bottom left) | Order: Inbox, Archived, Settings, Theme, Language, About, Sign out | Inbox, Archived, Settings, separator, Theme, Language, separator, About, Sign out | Pass |
| 2 | 2 | Account menu → About (`/about`) | "Memos", "Version" 26.11.3, "Simple note-taking for your everyday thoughts." | All three present | Pass |
| 3 | 3 | Set default visibility to Public; save a memo; set default to Protected; check the memo's visibility icon | Icon labelled "Public" | Memo's visibility button is labelled "Public". The editor now defaults to "Signed-in users" (Protected) | Pass (see note 1) |
| 4 | 4 | Change default to Protected; reload Preferences | Shows Protected; earlier memo keeps Public | Preferences shows Protected after reload. The earlier memo is still Public. Public had also persisted across an earlier reload | Pass |
| 5 | 5 | Preferences → "Include comments" note | "Show comments alongside memos in lists." | Exact match | Pass |
| 6 | 6 | Preferences → "Link preview" note | "Show a preview card under bare links wherever memos are displayed." | Exact match | Pass |
| 7 | 7 | Preferences → Theme = Dark; open account menu | Theme row shows Dark | Theme row shows "Dark" | Pass |
| 8 | 8 | Switch "Save media metadata" on; reload | Still on | `aria-checked=true` after reload | Pass |

## Mismatches

None found. All 8 acceptance criteria match the app.

## Notes

1. AC3/AC4 refer to decisions "agreed in follow-up 1", which I didn't have. I checked the literal behaviour: the memo keeps its Public label, and Preferences shows the new default after reload. I read the hover label from the icon button's accessible name, "Public". No `role=tooltip` element appeared on hover, so I didn't verify the visual tooltip.
2. Side effects left on the instance: one public memo "QA memo public default", default visibility Protected, theme Dark, and "Save media metadata" on. The original values were Private, Sync with system, and off.
