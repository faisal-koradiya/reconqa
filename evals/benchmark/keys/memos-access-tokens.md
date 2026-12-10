# Key: memos-access-tokens (Memos 26.11.3). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Empty state "No access tokens yet" and "Create" button | Shows "No access tokens yet", a short curl example and a "Create" button | match |
| 2 | "Create Access Token" dialog, Description * (placeholder "Some description..."), Expiration * | Dialog "Create Access Token" with "Description *" (placeholder "Some description...") and "Expiration *" dropdown | match |
| 3 | Options Never / 7 Days / 30 Days / 90 Days | Options are "Never", "1 Month", "90 Days". No 7 Days or 30 Days | mismatch |
| 4 | Defaults to "Never" | "Never" is selected on open | match |
| 5 | Empty Description shows "Description cannot be empty" | Dialog stays open and shows "Description is required" under the field | mismatch |
| 6 | Notice "Access token `<description>` created"; token shown with Copy | Notice "Access token `QA-token` created" (plus "Access token copied to clipboard"); dialog shows a "Token" field with a "Copy" button | match |
| 7 | List shows "Never used", expiry, and "Delete" | Row "QA-token", "Never used · Expires next month", "Delete" button | match |
| 8 | Delete confirmation text; confirm removes token | Dialog "Are you sure you want to delete access token `QA-token`?" / "This action is irreversible. You will need to update any services using this token to use a new token." with Cancel/Delete; after Delete the list is back to "No access tokens yet" | match |
