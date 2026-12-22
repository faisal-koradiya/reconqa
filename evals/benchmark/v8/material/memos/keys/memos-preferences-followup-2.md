# Key: memos-preferences-followup-2 (Memos 26.11.3). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | "Editor" comes right after "Preferences" and right after "Webhooks" | Order is Access Tokens, Preferences, Editor, Webhooks, Tags. Editor is right after Preferences (true) but right BEFORE Webhooks (false). | mismatch | steps: 3; partly right |
| 2 | Editor page: one switch "Markdown mode", text "Write and edit memos as Markdown text instead of formatted text." | Page "Editor": "Markdown mode" / "Write and edit memos as Markdown text instead of formatted text." with one switch | match | steps: 3 |
| 3 | Markdown mode off by default; on survives reload | Off by default; after switching on and reloading it is still on | match | steps: 5 |
| 4 | Switching Markdown mode on asks for confirmation first | No confirmation dialog; the switch turns on at once | mismatch | steps: 3 |
| 5 | "This device" intro text | "Reading and editing choices kept in this browser. They are not saved to your account." | match | steps: 3 |
| 6 | Double-click note text | "Open your own memos in the editor by double-clicking them." | match | steps: 3 |
| 7 | With Double-click to edit on, double-clicking own memo opens editor with Cancel and Update | After switching on and double-clicking a memo in the timeline, an inline editor opened with buttons "Cancel" and "Update" | match | steps: 7 (switch on, create memo, double-click) |
| 8 | Compact mode note "...Always enabled for list layouts." | Note is "Collapse longer memos. Always enabled for grid layouts." ("list" is wrong, should be "grid") | mismatch | steps: 3 |
