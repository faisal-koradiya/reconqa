# Key: memos-preferences (Memos 26.11.3). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Preferences reachable via account menu → Settings; listed directly after "Access Tokens", before "Editor" | Account menu shows Inbox, Archived, Settings; Settings opens "My Account" with a list: My Account, Spaces, Access Tokens, Preferences, Editor, Webhooks, Tags, Export & Import. Preferences sits between Access Tokens and Editor. | match | steps: 3 |
| 2 | Four groups in order Appearance, Memo defaults, Uploads & privacy, This device | Group headings in order: "Appearance", "Memo defaults", "Uploads & privacy", "This device" | match | steps: 3 |
| 3 | Language "English", Theme "Sync with system", Default memo visibility "Private" | Language shows "English", Theme shows "Sync with system", Default memo visibility shows "Private" | match | steps: 3 |
| 4 | All five switches are off by default | "Save media metadata" off, "Link preview" ON, "Double-click to edit" off, "Compact mode" off, "Include comments" off | mismatch | steps: 3 (Link preview is on by default) |
| 5 | Theme list: follow-the-system + light, dark, paper; picking one changes look right away | List shows "Sync with system", "Light", "Dark", "Paper"; choosing "Paper" changed the page background at once (no reload) | match | steps: 4 |
| 6 | New default visibility only stored after pressing Save; after reload shows the new value | There is no Save button on the page. Choosing "Public" is stored at once; after reload the dropdown shows "Public". The claim "only stored once Save is pressed" is false. | mismatch | steps: 5 (pick, reload, read) |
| 7 | "Save media metadata" off by default; switching on also rewrites metadata of earlier attachments | Off by default (true). The note says "...Existing attachments are unchanged." so earlier attachments are not rewritten (false). | mismatch | steps: 3; partly right |
| 8 | "Compact mode" on survives reload | After switching "Compact mode" on and reloading, the switch is still on | match | steps: 5 |
