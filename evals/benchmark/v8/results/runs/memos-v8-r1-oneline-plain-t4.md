<!-- file: cases.md -->
# Test cases: memos-preferences-followup-3

App: http://127.0.0.1:5230 (signed in as labadmin). Run on 2026-12-19.

| # | Criterion | Steps | Expected | Actual | Result |
|---|-----------|-------|----------|--------|--------|
| 1 | Account menu order | Open account menu (bottom left) | Inbox, Archived, Settings, Theme, Language, About, Sign out | Inbox, Archived, Settings, Theme (Sync with system), Language (English), About, Sign out | Pass |
| 2 | About page | Account menu → About | "Memos", "Version" 26.11.3, "Simple note-taking for your everyday thoughts." | All three present (`/about`) | Pass |
| 3 | Saved memo keeps "Public" after default changes | Preferences: default = Public. Save a memo. Change default to Protected. Check the memo's visibility icon. | Memo still labelled "Public" | Memo's visibility button is named "Public" after the change | Pass (see note A) |
| 4 | Default persists after reload; old memos unchanged | Set default to Protected, reload Preferences. Check the earlier memo. | Preferences shows Protected; earlier memo stays Public | Preferences shows "Protected" after reload; the memo is still Public | Pass |
| 5 | "Include comments" note | Preferences → This device | "Show comments alongside memos in lists." | Matches exactly | Pass |
| 6 | "Link preview" note | Preferences → This device | "Show a preview card under bare links wherever memos are displayed." | Matches exactly | Pass |
| 7 | Theme shown in account menu | Preferences: Theme = Dark. Open account menu. | Theme row shows Dark | Theme row shows "Dark" | Pass |
| 8 | "Save media metadata" persists | Switch on, reload | Still on | `aria-checked=true` after reload | Pass |

## Mismatches

None found against the 8 acceptance criteria.

## Notes and limits

- A: I did not read the hover tooltip text directly. My DOM query for a tooltip returned nothing. I relied on the button's accessible name ("Public"). Please confirm the visible tooltip by eye.
- Observation, not a ticket mismatch: the editor's visibility button labels Public as "Everyone" and Protected as "Signed-in users", while the saved memo uses "Public". The ticket doesn't specify this, but the wording differs.
- Test side effects: I created one memo ("QA memo saved with Public default"). The default visibility is left at **Protected** (it was Private). Theme is left at **Dark**. "Save media metadata" is left **on**. Restore these if needed.
