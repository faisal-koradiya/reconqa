# Key: memos-spaces-clean (Memos 26.11.3). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "No spaces yet" and "Create space" | "No spaces yet" with "Create space" buttons | match |
| 2 | Name ("e.g. Product"), Description ("What is this space for?"), icon button, "Customize space UID", first-admin note | All present with those placeholders and that exact note | match |
| 3 | Create disabled until Name entered | "Create" disabled on open; enabled after typing "QA Space" | match |
| 4 | Space UID pre-filled, hint "Used in links and API requests. It can't be changed later." | Field "Space UID" pre-filled with a generated UUID; hint starts with that text | match |
| 5 | `-bad-` shows the 1–36 characters message and Create stays disabled | Shows "Use 1–36 ASCII letters, numbers, or hyphens, without a hyphen at the beginning or end."; Create disabled | match |
| 6 | Notice "Space created"; settings with General and Members (1) | Notice "Space created"; page shows "QA Space", tabs "General" and "Members 1" | match |
| 7 | "Save changes" disabled until edited; "Leave space" disabled with note | Both buttons disabled; note "Assign another Space admin before you leave." | match |
| 8 | List shows name, "Space admin", UID, description, "1 member" | "1 space", "QA Space", "Space admin", "Space UID: qa-space", "QA test space", "1 member" | match |
