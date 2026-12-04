# Memos: Create a shared space

**User story**
As a Memos user, I want to create a space so that a group of people can share memos in one place that I manage.

**Where:** Settings → Spaces → "Create space"

## Acceptance criteria
1. With no spaces, the Spaces section shows "No spaces yet" and a "Create space" button.
2. The "Create space" dialog has a "Name" field (placeholder "e.g. Product"), a "Description" field (placeholder "What is this space for?"), a "Change space icon" button, a "Customize space UID" link, and the note "You'll become the first admin. Creating it here will not change your current browsing scope."
3. The "Create" button is disabled until a Name is entered.
4. "Customize space UID" shows a "Space UID" field that is pre-filled with a generated value and the hint "Used in links and API requests. It can't be changed later."
5. Entering a UID that starts or ends with a hyphen (for example `-bad-`) shows "Use 1–36 ASCII letters, numbers, or hyphens, without a hyphen at the beginning or end." and keeps "Create" disabled.
6. Creating a valid space shows the notice "Space created" and opens that space's settings with "General" and "Members" tabs; Members shows 1.
7. In the space's General tab, "Save changes" is disabled until something is edited, and "Leave space" is disabled with the note "Assign another Space admin before you leave."
8. Back on the Spaces list, the new space is shown with its name, "Space admin", its UID, its description and "1 member".
