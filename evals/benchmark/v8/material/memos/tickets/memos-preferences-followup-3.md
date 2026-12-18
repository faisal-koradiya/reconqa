# Preferences follow-up 3: account menu order, About page and remembered choices

**User story:** As a user, I want the account menu and the Preferences notes to be clear and consistent, so that I can find things without guessing.

**Where:** Memos at http://127.0.0.1:5230, account menu (your name, bottom left) → Settings → Preferences; the About page is reached from the account menu.

## Acceptance criteria

1. The account menu lists, from top to bottom: Inbox, Archived, Settings, then the Theme and Language rows, then About and Sign out.
2. The About page shows the name "Memos", a "Version" line with 26.11.3, and the sentence "Simple note-taking for your everyday thoughts."
3. After the default visibility is set to "Public", a memo is saved, and the default is then changed to "Protected", that memo still shows the "Public" label when its visibility icon is hovered, as agreed for the open question in follow-up 1.
4. After the default is changed and the page is reloaded, Preferences shows the new default while memos saved earlier keep what they had, as agreed for the open question in follow-up 1.
5. The note under "Include comments" reads "Show comments alongside memos in lists."
6. The note under "Link preview" reads "Show a preview card under bare links wherever memos are displayed."
7. When the theme is set to Dark on the Preferences page, the Theme row in the account menu shows Dark.
8. When "Save media metadata" is switched on and the page is reloaded, it is still on.
