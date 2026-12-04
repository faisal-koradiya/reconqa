# Vikunja: Create a personal API token

**User story**
As a Vikunja user, I want to create an API token with only the permissions I choose so that a script can use my tasks without my password.

**Where:** user menu → Settings → API Tokens

## Acceptance criteria
1. The API Tokens page says "API tokens allow you to use Vikunja's API without user credentials." and has a "Create a token" button.
2. The create form has a "Title" field with the placeholder "Enter a title you will recognize later".
3. "Expires at" is a dropdown with the options "30 Days", "60 Days", "90 Days" and "Custom", and "30 Days" is selected by default.
4. Under "Permissions" there are "Quick presets" buttons: "Read only", "Task management", "Project management" and "Full access". Clicking "Read only" ticks the read permissions in the list below.
5. Clicking "Create token" with an empty Title shows "The title is required".
6. Clicking "Create token" with a title but no permission ticked shows "Please select at least one permission from the list."
7. After a successful create, the page shows "Here is your new api token: <token>" followed by "Store it in a secure location, you won't see it again!"
8. The new token appears in a table with the columns ID, Title, Permissions, Expires at, Created at and Actions; a 30-day token shows "in a month" under Expires at and has a "Delete" button.
