# Key: memos-views-followup-1 (Memos 26.11.3). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "Expression examples"; "Untagged" `size(tags) == 0` | Panel "Expression examples" has "Untagged" / `size(tags) == 0` / "Memos without any tags." | match |
| 2 | "Pinned" fills Title and Filter | Title "Pinned", Filter `pinned` | match |
| 3 | Hint "Combine expressions with &&, ||, and !." | "Combine expressions with &&, \|\|, and !. Time fields are timestamps — use now, duration("24h"), timestamp(...), and accessors like created_ts.getFullYear(). Tags support sets.contains/intersects/equivalent, and size(content) measures length." | match |
| 4 | Valid → "Filter expression looks valid" | Toast "Filter expression looks valid" | match |
| 5 | Invalid → starts "Validate memo view filter: invalid filter:" | Toast "Validate memo view filter: invalid filter: failed to compile filter: failed to compile filter: ERROR: <input>:1:10: Syntax error: mismatched input '<EOF>' expecting {…} \| pinned && \| .........^" | match |
| 6 | Error closes by itself | Error toast stayed on screen through later actions (>10 s) until closed with its "×" | mismatch |
| 7 | Supported fields include `has_due_date` | List has has_task_list, has_incomplete_tasks, has_link, has_code, has_location, has_attachments, has_image, … but no `has_due_date` | mismatch |
| 8 | Icon picker tabs Icons/Emoji + search; chosen icon on button | Picker tabs "Icons", "Emoji", search box "Search icons..."; picking the heart shows a heart on the button and in the saved view | match |
