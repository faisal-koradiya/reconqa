<!-- file: cases.md -->
# Test cases: memos-preferences-followup-2 (Editor setting, "This device" switches)

App: http://127.0.0.1:5230 (user `labadmin`). Checked 2026-12-21.

## Results

| # | AC | Steps | Expected | Actual | Result |
|---|----|-------|----------|--------|--------|
| TC1 | 1 | Open Settings; read the Basic list order | "Editor" right after "Preferences" and right after "Webhooks" | Order: My Account, Spaces, Access Tokens, Preferences, **Editor**, Webhooks, Tags, Export & Import. Editor is right after Preferences but *before* Webhooks. | See M1 |
| TC2 | 2 | Settings → Editor | One switch "Markdown mode" with text "Write and edit memos as Markdown text instead of formatted text." | One switch, "Markdown mode", with exactly that text | Pass |
| TC3 | 3a | Open Editor page on fresh state | Markdown mode off | Off | Pass |
| TC4 | 3b | Switch on, reload page | Still on | `aria-checked=true` after reload | Pass |
| TC5 | 4 | Switch Markdown mode on | Confirmation is asked before the change applies | **No confirmation.** The switch flipped to on straight away. | **FAIL (M2)** |
| TC6 | 5 | Settings → Preferences, "This device" intro | "Reading and editing choices kept in this browser. They are not saved to your account." | Matches | Pass |
| TC7 | 6 | Note under "Double-click to edit" | "Open your own memos in the editor by double-clicking them." | Matches | Pass |
| TC8 | 7 | Turn on "Double-click to edit". Double-click own memo in timeline. | Memo opens for editing with Cancel and Update buttons | Inline editor opened with Cancel and Update | Pass |
| TC9 | 8 | Note under "Compact mode" | "Collapse longer memos. Always enabled for list layouts." | "Collapse longer memos. Always enabled for **grid** layouts." | **FAIL (M3)** |

## Mismatches

- **M1 (AC1, ambiguous ticket):** Editor sits between Preferences and Webhooks, so it is right after Preferences but not right after Webhooks. Both can't be true, so the ticket likely needs a fix. The app agrees with the "after Preferences" half. Please confirm the intended order.
- **M2 (AC4):** Markdown mode turns on with no confirmation step. Expected a prompt before the change applies.
- **M3 (AC8):** The Compact mode note says "grid layouts". The ticket says "list layouts".

## Additional cases not run

- Decline or cancel the Markdown mode confirmation: the switch should stay off (blocked by M2).
- Confirm the "This device" switches persist across reloads in the same browser, and don't carry over to another browser or profile.
- Check that Markdown mode changes the editor in the memo composer (not covered by the ticket).

## Side effects of testing

- Markdown mode was switched on and then back off. Its final state is off.
- "Double-click to edit" was left **on**.
- A test memo "qa dblclick test" was created and left in the timeline. I didn't delete it.
