# Gitea: Create a new organization

**User story**
As a Gitea user, I want to create an organization from the "New Organization" page so that my team's repositories can live under a shared owner instead of my personal account.

**Where:** top-right "+" menu → New Organization (`/org/create`)

## Acceptance criteria
1. The form has an "Organization Name" field with the hint "Organization names should be short and memorable." The field is required.
2. The Organization Name field accepts at most 50 characters; typing beyond that is not possible.
3. Visibility offers three options: "Public", "Limited (Visible to authenticated users only)" and "Private (Visible only to organization members)".
4. When the form opens, "Private" is selected by default.
5. Under Permissions, the checkbox "Repository admin can add and remove access for teams" is shown and is checked by default.
6. Submitting a name with a space or "!" (for example `qa bad!name`) keeps the user on the form and shows: "Organization Name can only contain alphanumeric characters ('0-9','a-z','A-Z'), dash ('-'), underscore ('_') and dot ('.'). It cannot begin or end with non-alphanumeric characters, and consecutive non-alphanumeric characters are also forbidden."
7. Submitting a name that is already used by a user or organization shows: "An organization with this name already exists."
8. After clicking "Create Organization" with a valid name, the user lands on the new organization's dashboard, and its Teams tab lists an "Owners" team with 1 member.
