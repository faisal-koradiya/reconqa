# Vikunja: Create and edit a team

**User story**
As a Vikunja user, I want to create a team and manage its name, description and members so that I can share projects with a group of people at once.

**Where:** left menu → Teams → "Create a team"

## Acceptance criteria
1. When the user is in no teams, the Teams page says "You are currently not part of any teams. Create a team." and shows a "Create a team" button.
2. "Create a team" opens a dialog titled "Create a team" with one field, "Team Name" (placeholder "The team's name goes here…"). The "Create" button is disabled while the name is empty.
3. After clicking "Create", a "Success" notice says "The team was successfully created." and the user is returned to the Teams list, where the new team is shown.
4. The team's edit page is titled `Edit Team "<team name>"` and has "Team Name", a rich-text "Description" and a "Save" button.
5. The "Team Members" section has a "Type to search a user…" field with an "Add to team" button, and lists the creator marked "You" and "Admin".
6. Clearing Team Name and clicking "Save" shows the error "Team name is required."
7. Changing the name and clicking "Save" shows "The team was successfully updated." and the page title changes to the new name.
8. A team admin sees a "Delete team" button at the bottom of the edit page.
