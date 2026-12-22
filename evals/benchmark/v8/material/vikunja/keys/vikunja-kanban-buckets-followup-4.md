# Key: vikunja-kanban-buckets-followup-4 (Vikunja 2.8.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Field placeholder "Enter the new task title…" | Placeholder "Enter the new task title…" | match | steps: 2 |
| 2 | New task appears at the bottom, below earlier ones | New task appears at the top: "#2 Task B" above "#1 Task A" | mismatch | steps: 4 (behaviour, order) |
| 3 | Full bucket shows "2/2" and "Limit reached"; add button unusable | Header "2/2", "Limit reached"; button "Add another task" is disabled | match | steps: 5 |
| 4 | Bucket still shows it is full after reload | Still "2/2" and "Limit reached" | match | steps: 6 |
| 5 | List-view task is in the same bucket after reload | Same bucket | match | steps: 5 |
| 6 | List-view task lands at top, above older tasks, as agreed | "#5 Task F" above "#3 Task D" in the default bucket | match | steps: 6; depends on team answer |
| 7 | With another bucket as default, first bucket gets none, as agreed | "Task E" went to the default (second) bucket; first bucket unchanged | match | steps: 6; depends on team answer |
| 8 | Done in List view moves task into the Done bucket | Task moved into the bucket marked Done bucket, still there after reload | match | steps: 6 |
| 9 | Tasks moved by bucket deletion keep numbers | "#2 Task B" and "#1 Task A" kept their numbers | match | steps: 6 |
