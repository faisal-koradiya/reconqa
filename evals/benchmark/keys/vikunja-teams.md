# Key: vikunja-teams (Vikunja v2.8.0). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Empty state "You are currently not part of any teams. Create a team." and "Create a team" button | Exact text shown, with a "Create a team" button | match |
| 2 | Dialog "Create a team", single "Team Name" field (placeholder "The team's name goes here…"); Create disabled while empty | As described; "Create" is disabled until a name is typed | match |
| 3 | Success notice, then back on the Teams list | Notice "The team was successfully created." but the user is taken to the team's edit page (/teams/1/edit), not the list | mismatch |
| 4 | Title `Edit Team "<name>"`, Team Name, Description, Save | Heading `Edit Team "QA-Team"`, Team Name, rich-text Description, "Save" | match |
| 5 | Members search "Type to search a user…", "Add to team", creator shown as "You" and "Admin" | Field "Type to search a user…", "Add to team" button, row "labuser You Admin" | match |
| 6 | Empty name on Save shows "Team name is required." | Shows "Please specify a name." under Team Name | mismatch |
| 7 | "The team was successfully updated." and title updates | Notice "The team was successfully updated."; heading changed to `Edit Team "QA-Team Renamed"` | match |
| 8 | Admin sees "Delete team" button | No delete button on the edit page. The only button below the member list is "Leave team" | mismatch |
