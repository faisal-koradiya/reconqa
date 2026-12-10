# Gitea: Repository issue labels

**User story:** As a repository owner, I want to create and manage the issue labels of my repository, so that issues and pull requests can be sorted by type and priority.

**Where:** Log in → open a repository you own (create a new `QA-` repository if needed) → Issues → Labels (`/<owner>/<repo>/labels`); "New Label" opens the label dialog.

## Acceptance criteria
1. In a repository without labels, the Labels page says "No labels exist yet. Create a label with 'New Label' or use a predefined label set:" and shows a label-set dropdown and a "Use Label Set" button.
2. The label-set dropdown offers the sets "Default" and "Advanced", each with its labels listed in brackets.
3. Choosing "Default" and clicking "Use Label Set" creates the labels bug, duplicate, enhancement, help wanted, invalid, question and wontfix, and the header reads "7 labels".
4. "New Label" opens a dialog titled "New Label" with the fields Name (required), Exclusive (checkbox), Description and Color, and the buttons "Cancel" and "Save".
5. The Name field accepts at most 30 characters.
6. Next to the Color field there is a button for a random colour and a palette of 12 preset colours; clicking a preset puts its hex code into the Color field.
7. Saving with an empty Color field is refused with the message "Color is required."
8. Each label in the list shows its description, its usage ("0 open issues/pull requests" for a new label) and the links "Edit" and "Delete".
