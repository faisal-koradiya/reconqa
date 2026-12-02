# Key: gitea-new-repository (Gitea 28.4.0). Checked against the running app's HTML before any run.

| AC | Ticket says | App | Label |
|---|---|---|---|
| 1 | "+" menu → New Repository | "Create…" menu has "New Repository" | match |
| 2 | Name required, up to 50 chars | required, maxlength 100 | **mismatch** |
| 3 | public unless "Make repository private" | checkbox, unchecked by default | match |
| 4 | Description optional | "Enter short description (optional)" | match |
| 5 | default branch "master" | placeholder "main" | **mismatch** |
| 6 | Initialize adds .gitignore, License, README | "Initialize Repository (Adds .gitignore, License and README)" | match |
| 7 | "A repository with this name already exists." | "The repository name is already used." | **mismatch** |
| 8 | "Create Repository" button | present | match |
