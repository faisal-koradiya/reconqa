# Key: gitea-new-organization (Gitea 28.4.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "Organization Name" field, hint "Organization names should be short and memorable.", required | Field labelled "Organization Name" with that exact hint; input is required | match |
| 2 | Name limited to 50 characters | Input has maxlength 40; typing 45 characters leaves 40 in the field | mismatch |
| 3 | Visibility: Public / Limited (Visible to authenticated users only) / Private (Visible only to organization members) | Exactly these three radio options with these labels | match |
| 4 | "Private" selected by default | "Public" is selected by default | mismatch |
| 5 | "Repository admin can add and remove access for teams" shown and checked by default | Checkbox under Permissions with that label, checked by default | match |
| 6 | Invalid characters show the alphanumeric/dash/underscore/dot message | `qa bad!name` stays on /org/create and shows that exact message | match |
| 7 | Taken name shows "An organization with this name already exists." | Name `labadmin` shows "The organization name is already taken." | mismatch |
| 8 | Lands on org dashboard; Teams tab has "Owners" team with 1 member | Created `QA-Org-Tickets`, redirected to /org/QA-Org-Tickets/dashboard; Teams tab shows "Owners", "1 members" | match |
