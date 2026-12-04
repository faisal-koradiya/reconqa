# Memos: Create and revoke personal access tokens

**User story**
As a Memos user, I want to create and revoke access tokens from my settings so that scripts and other apps can use the Memos API as me, and I can cut them off later.

**Where:** Settings → Access Tokens

## Acceptance criteria
1. With no tokens, the Access Tokens section shows "No access tokens yet" and a "Create" button.
2. "Create" opens a "Create Access Token" dialog with a required "Description" field (placeholder "Some description...") and a required "Expiration" dropdown.
3. The Expiration dropdown offers "Never", "7 Days", "30 Days" and "90 Days".
4. Expiration is set to "Never" when the dialog opens.
5. Clicking "Create" with an empty Description keeps the dialog open and shows "Description cannot be empty" under the field.
6. After a successful create, a notice says "Access token `<description>` created" and the dialog shows the new token with a "Copy" button.
7. The token list shows the description with "Never used" and when it expires (for example "Expires next month"), plus a "Delete" button.
8. "Delete" asks "Are you sure you want to delete access token `<description>`?" with the note "This action is irreversible. You will need to update any services using this token to use a new token." Confirming removes the token from the list.
