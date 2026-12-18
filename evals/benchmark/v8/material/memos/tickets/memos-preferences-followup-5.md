# Preferences follow-up 5: Inbox, language memory and the default for the next memo

**User story:** As a user, I want my language to be remembered and my default visibility to behave the same way every time, so that daily use needs no re-setup.

**Where:** Memos at http://127.0.0.1:5230, account menu (your name, bottom left) → Settings → Preferences; the Inbox page is reached from the account menu.

## Acceptance criteria

1. The Inbox page, opened from the account menu on an account without notifications, shows the heading "Inbox" and the text "No notifications yet".
2. In the account menu, "Inbox" is listed above "Archived" and "Settings".
3. After the default visibility is set to "Public", a memo is saved, and the default is changed to "Protected", the memo still shows "Public", as agreed for the open question in follow-up 1.
4. With the default set to "Protected", the visibility selector for the next new memo shows the word "Protected".
5. If the default is changed a second time, to "Private", the memo saved earlier under "Public" is still unchanged, as agreed for the open question in follow-up 1.
6. After "Deutsch" is chosen and the page is reloaded, the page falls back to English.
7. "Include comments" can be switched on and off again, and after a reload it shows the last state chosen.
8. The text under "Uploads & privacy" reads "Control privacy-sensitive information submitted with uploaded media."
