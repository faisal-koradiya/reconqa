# Key: vikunja-new-project (Vikunja 2.8.0). Checked against the v2.8.0 source (NewProject.vue, en.json) before any run.

| AC | Ticket says | App | Label |
|---|---|---|---|
| 1 | Title, Parent Project, Color | same three fields | match |
| 2 | Create disabled until title | primary-disabled when title is empty | match |
| 3 | "Title is required." | "Please specify a title." | **mismatch** |
| 4 | placeholder "Enter a project title" | "The project's title goes here…" | **mismatch** |
| 5 | Parent Project | present | match |
| 6 | Cancel leaves without creating | Cancel button / Esc go back | match |
| 7 | lands on the new project | routes to the created project | match |
| 8 | Description field | no Description on this page | **mismatch** |
