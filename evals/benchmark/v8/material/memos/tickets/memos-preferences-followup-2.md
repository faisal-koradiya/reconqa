# Preferences follow-up 2: Editor setting and the "This device" switches

**User story:** As a user who writes a lot, I want to know which choices belong to my account and which stay in this browser, so that I am not surprised when I come back later.

**Where:** Memos at http://127.0.0.1:5230, Settings → Editor and Settings → Preferences (group "This device").

## Acceptance criteria

1. In the settings list, "Editor" comes right after "Preferences" and right after "Webhooks".
2. The Editor page has one switch, "Markdown mode", with the text "Write and edit memos as Markdown text instead of formatted text."
3. Markdown mode is off by default; after it is switched on and the page is reloaded, it is still on.
4. Switching Markdown mode on first asks for confirmation before the change applies.
5. The intro text of the "This device" group reads "Reading and editing choices kept in this browser. They are not saved to your account."
6. The note under "Double-click to edit" reads "Open your own memos in the editor by double-clicking them."
7. With "Double-click to edit" on, double-clicking one of your own memos in the timeline opens it for editing, with Cancel and Update buttons.
8. The note under "Compact mode" reads "Collapse longer memos. Always enabled for list layouts."
