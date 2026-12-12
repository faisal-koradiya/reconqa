| AC | Ticket says | App does |
|----|-------------|----------|
| 2 | Time unit defaults to "Days" | Defaults to "Hours" |
| 5 | Copy button shows "Link copied!" and copies `/share/<code>` | Matches for the first copy icon. There is also a second icon, "Copy download link to clipboard", copying `/api/public/dl/<code>?inline=true` (not in the ticket). |
| 6 | Wrong password shows "Incorrect password." | Shows "Wrong credentials" |
| 8 | Delete icon asks "Are you sure you want to delete this share?" first | No confirmation; the share is deleted immediately |
| 1 | Buttons are "Cancel" and "Share" | Matches (rendered in capitals). Ticket doesn't mention the dialog's limits: value clamped to 0..2147483647. |
| 3, 4, 7 | as described | Match. Note AC 7 "Last Modified" is a relative time ("a minute ago"). |
| Where | "upload or create a file named `QA-…`" | Creating a file opens the editor; you must navigate back to My files to select it. |

