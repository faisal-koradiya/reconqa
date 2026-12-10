# Gitea: Scoped and exclusive labels in the label dialog

**User story:** As a repository owner, I want scoped labels such as `priority/high` that exclude each other, so that an issue can never carry two priorities at once.

**Where:** Your `QA-` repository → Issues → Labels → "New Label" dialog, and the label list on the same page.

## Acceptance criteria
1. The "Exclusive" checkbox is greyed out and cannot be ticked while the name contains no "/"; once the name contains a "/" (e.g. `QA/high`) it can be ticked.
2. Under the checkbox the dialog explains: "Name the label scope/item to make it mutually exclusive with other scope/ labels."
3. Ticking "Exclusive" shows an extra field "Sort Order" with the default value 0.
4. If the name is changed back to one without "/", the "Exclusive" tick is removed.
5. In the label list an exclusive label is shown as a two-part label: the scope (e.g. "QA") and the item (e.g. "high"); a sort order other than 0 is shown next to it.
6. A scoped label saved without ticking "Exclusive" (e.g. `QA/high`) is shown the same two-part way.
7. Saving a label whose name already exists in the repository is refused with the message "Label name already exists."
