# Preferences page: first look at the personal settings

**User story:** As a signed-in user, I want one Preferences page where I can see and change how Memos looks and what it does by default, so that I can set the app up once and trust that my choices stay.

**Where:** Memos at http://127.0.0.1:5230, account menu (your name, bottom left) → Settings → Preferences.

## Acceptance criteria

1. Preferences can be reached from the account menu through Settings, and it is listed in the settings list directly after "Access Tokens" and before "Editor".
2. The page is divided into four groups, in this order: "Appearance", "Memo defaults", "Uploads & privacy", "This device".
3. On a first visit the Language shows "English", the Theme shows "Sync with system" and the Default memo visibility shows "Private".
4. Out of the box, all five switches ("Save media metadata", "Link preview", "Double-click to edit", "Compact mode", "Include comments") are switched off.
5. The Theme list offers a follow-the-system choice plus a light, a dark and a paper look, and picking one changes the look of the app right away.
6. After a new Default memo visibility is picked, it is only stored once Save is pressed; after a reload the page shows the new value.
7. "Save media metadata" is off by default, and switching it on also rewrites the metadata of attachments that were uploaded earlier.
8. When "Compact mode" is switched on and the page is reloaded, it is still on.
