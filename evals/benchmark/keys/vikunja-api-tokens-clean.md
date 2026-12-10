# Key: vikunja-api-tokens-clean (Vikunja v2.8.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Intro text and "Create a token" button | "API tokens allow you to use Vikunja's API without user credentials. Check out the api docs ." and a "Create a token" button | match |
| 2 | Title placeholder "Enter a title you will recognize later" | Same placeholder | match |
| 3 | Expires at: 30 Days / 60 Days / 90 Days / Custom, default 30 Days | Dropdown with exactly these options; "30 Days" selected on open | match |
| 4 | Presets Read only / Task management / Project management / Full access; Read only ticks read permissions | Four preset buttons with these names; "Read only" ticked 26 checkboxes, all read permissions (e.g. Tasks: Read All, Read One) | match |
| 5 | Empty title shows "The title is required" | "The title is required" shown under Title | match |
| 6 | No permission shows "Please select at least one permission from the list." | Same text shown under Permissions | match |
| 7 | "Here is your new api token: …" and "Store it in a secure location, you won't see it again!" | Both lines shown after creating "QA-token" | match |
| 8 | Table columns ID/Title/Permissions/Expires at/Created at/Actions; "in a month"; Delete button | Table with those columns; row "1 QA-token … in a month, just now" with a "Delete" button | match |
