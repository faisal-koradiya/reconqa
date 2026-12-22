# Preferences follow-up 1: account menu, language and default visibility

**User story:** As a user who switches language and theme often, I want the quick controls in the account menu and the Preferences page to stay in step, and I want the default visibility to be predictable.

**Where:** Memos at http://127.0.0.1:5230, account menu (your name, bottom left) and Settings → Preferences.

## Acceptance criteria

1. The account menu has a Theme row and a Language row, and each shows the same value as the matching setting on the Preferences page.
2. The Default memo visibility list has exactly three choices: "Private", "Protected", "Public".
3. If the theme is changed to Paper in the account menu, the Preferences page shows Paper too, and after a reload both still show Paper.
4. The Language list contains "British English" and "Deutsch" (among others).
5. The helper text under Theme reads "Applies the selected theme immediately on this device." and the one under Language reads "Updates the interface language immediately and saves it to this device."
6. Choosing "Deutsch" changes the interface language only after the page is reloaded.
7. If Default memo visibility is set to "Public" and the page is reloaded, the Preferences page still shows "Public".
8. After "Deutsch" is chosen, the entries in the account menu are shown in German too (for example Settings appears as "Einstellungen").

**Open question:** When someone changes "Default memo visibility", should the memos that already exist be switched to the new visibility as well, or should only memos created afterwards use it? The ticket does not decide this.
