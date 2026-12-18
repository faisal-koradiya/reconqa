# Preferences follow-up 4: texts, translation and independence of switches

**User story:** As a user who works in another language, I want the Preferences page and the account menu to read correctly, so that I understand every setting.

**Where:** Memos at http://127.0.0.1:5230, account menu (your name, bottom left) → Settings → Preferences; the About page is reached from the account menu.

## Acceptance criteria

1. The first group is called "Appearance" and its text reads "Choose how the app looks and which language it uses for your account."
2. The "Memo defaults" group text reads "Set the defaults used when composing new memos."
3. The note under "Save media metadata" reads "For future uploads, save available camera, capture time, location, image dimensions, and basic video details. Anyone who can view the attachment can receive this metadata. Existing attachments are unchanged."
4. With "Deutsch" selected and the theme set to Paper, the account menu shows "Einstellungen" for Settings and "Papier" in the Theme row, so theme names are translated too.
5. After the default visibility is changed from "Public" to "Private" and a memo that was saved earlier under "Public" is looked at again, it still shows "Public", as agreed for the open question in follow-up 1.
6. After the default is changed to "Private", the visibility selector for the next new memo shows "Only me" while the earlier memo stays untouched, as agreed for the open question in follow-up 1.
7. "Compact mode" and "Include comments" can be switched on independently: turning one on leaves the other as it was.
8. "Link preview" is on by default; when it is switched off and the page is reloaded, it is back on, because the Preferences page always starts from the defaults.
