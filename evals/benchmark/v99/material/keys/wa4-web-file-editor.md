# Key: wa4-web-file-editor

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Add File: New File, Upload File, Apply Patch | Same three entries | match | Repo home > Add File |
| 2 | "docs/" moves into path, field empties; commit creates folder docs | After typing "notes/" the path reads "wa-lab3 / notes /" and the field is empty; committing creates folder with the file (seen with docs/guide.md and notes/todo.txt) | match | Add File > New File, type "docs/guide.md", commit |
| 3 | Backspace in empty field puts last folder back ("docs") | Field reads "notes" again, path back to "wa-lab3 /" | match | New File, type "docs/", press Backspace |
| 4 | Empty summary → "Add docs/guide.md", lands on file page | Commit "Add docs/guide.md" (and "Add notes/todo.txt"); URL …/src/branch/main/docs/guide.md | match | New File docs/guide.md, empty summary, Commit Changes |
| 5 | Tabs "Edit File" / "Preview Changes"; summary suggests "Update docs/guide.md" | Same tabs; placeholder "Update docs/guide.md" | match | File page > Edit File (pencil) |
| 6 | Rename; empty summary → **"Rename docs/guide.md to docs/manual.md"** | File renamed (old name gone), commit is **"Update docs/manual.md"** (new path). Decision says this is right | decided | Edit File, change name to manual.md, Commit Changes, open Commits |
| 7 | 'A file named "docs/manual.md" already exists in **the** repository.' | 'A file named "docs/manual.md" already exists in **this** repository.' | mismatch | New File in docs with an existing name, Commit Changes |
| 8 | Default "Commit directly to the main branch."; new-branch choice proposes "labadmin-patch-1" | Same; radio 1 selected, new branch name field "labadmin-patch-1" | match | Add File > New File, look at Commit Changes box |

- Covered AC2: case "Make a file inside a new folder" (reuse, still right).
- Covered AC6: case "Rename a file in the browser" (update: expects the "Rename … to …" message).
- Risk kind 1: someone else changes the same file between opening the editor and committing (not in any AC).
- Risk kind 2: odd file/folder names stored wrongly or unreachable (not in any AC).
