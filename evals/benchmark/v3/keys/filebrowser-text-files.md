# Key: filebrowser-text-files (File Browser 2.63.23). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Dialog "New file", "Name your new file.", Cancel/Create | Dialog "New file" / "Name your new file." / name input / buttons "Cancel" and "Create" (shown upper-case) | match |
| 2 | Empty name → nothing happens | Dialog stays open, URL stays `/files/`, no message, nothing created | match |
| 3 | Opens in editor at `/files/QA-notes.txt` | Editor opened at `/files/QA-notes.txt`, title "QA-notes.txt - Files - File Browser" | match |
| 4 | Header: ×, name, +, "14px", −, Save | Header: Close (×), "QA-notes.txt", "Increase font size" (+), "14px", "Decrease font size" (−), "Save" | match |
| 5 | Steps of 2px (14 → 16) | One click on + changed "14px" to "15px" | mismatch |
| 6 | Message "File saved successfully" | No message; the Save icon briefly turns into a check mark; file size in the list becomes 15 B | mismatch |
| 7 | Discard prompt with Cancel / Save changes / Discard | "Are you sure you wish to discard the changes you've made?" with "Cancel", "Save changes", "Discard" (shown upper-case) | match |
| 8 | Duplicate name → "A file with this name already exists." | Error toast "409" with a "Report Issue" link; no file opened | mismatch |
