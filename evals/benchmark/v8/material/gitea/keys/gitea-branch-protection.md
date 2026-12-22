# Key: gitea-branch-protection (Gitea 28.4.0). Checked in the app on 2026-12-18.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Note |
|---|---|---|---|---|
| 1 | Empty state text "There are no protected branches." with "Add New Rule" | Section "Branch Protection" with button "Add New Rule" and the text "There are no protected branches." | match | steps: 2 (open repo, Settings → Branches) |
| 2 | First field "Protected Branch Name Pattern"; empty cannot be saved | Label is "Protected Branch Name Pattern"; the field is required, the browser blocks submit when empty | match | steps: 3 |
| 3 | Defaults Disable Push / Disable Force Push / Enable Merge / approvals 0 | Defaults selected: "Disable Push", "Disable Force Push", "Enable Merge"; "Required approvals" = 0 | match | steps: 3 |
| 4 | Branch protection for rule "release/**" has been created. | Branch protection for rule "release/**" has been updated. (same word "updated" for a new rule) | mismatch | steps: 4 (fill, save, read message); wording, subtle |
| 5 | Same pattern again shows an error, first rule unchanged | No error: message Branch protection for rule "main" has been updated. and the first rule is overwritten with the new values (approvals 2 became 0); the list still has one entry | mismatch | steps: 6 (create with approvals 2, create again with 0, reopen first rule); behaviour, second try |
| 6 | List in creation order; editing first rule keeps its place | Rules are listed in creation order; after saving the first rule again it stays first | match | steps: 7 |
| 7 | Negative rejected with "Required approvals cannot be negative."; above 100 rejected too | Negative gives "Required approvals cannot be negative." (true). 1000 is accepted: Branch protection for rule "big" has been updated. so the second claim is false | mismatch | steps: 4; partly right; behaviour (limit) |
| 8 | Matching branches are marked protected on Branches page | A shield icon with tooltip "Branch Protection" appears on matching branches only | match | steps: 6 (rule, branch, Branches page) |
