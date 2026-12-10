# Key: shiori-edit-bookmark (Shiori 1.8.0). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Hover buttons; dialog title, text, fields, checkbox, Cancel/OK | Card buttons "Edit bookmark", "Delete bookmark", "Update archive"; dialog "Edit Bookmark" (shown upper-case as "EDIT BOOKMARK"), "Edit the bookmark's data", "Url :", "Title :", "Excerpt :", "Tags :", "Make bookmark publicly available", "Cancel", "OK" | match |
| 2 | Also "Create archive" and "Create Ebook" | Edit dialog has only "Make bookmark publicly available"; "Create archive"/"Create Ebook" are only in the "New bookmark" dialog | mismatch |
| 3 | Prefilled; tags comma-separated | Url `http://127.0.0.1:8086/?qa=edit`, Title "QA-Edited", Excerpt "QA excerpt text", Tags `qa-one, qa-two`, checkbox ticked | match |
| 4 | Empty title → "Title must not be empty" | OK does nothing: dialog stays open, no message | mismatch |
| 5 | Empty url → "URL must not be empty" | Dialog "ERROR" / "Unknown error occurred" / "OK" | mismatch |
| 6 | Dialog closes; card shows new title and tags | Dialog closed; card shows "QA-Edited" with tags "qa-one", "qa-two" | match |
| 7 | Eye icon for public bookmark | Card title "QA-Edited" followed by an eye icon (`fa-eye`) | match |
| 8 | Cancel keeps bookmark unchanged | Typed "QA-Should not save", Cancel → card still "QA-Edited", also after reload | match |
