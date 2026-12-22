# Key: wb5-watch-star-fork

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Owner watching after creation: "Watching" 1, listed on "Watchers" | "Watching 1"; Watchers page lists labadmin | match | Create repo, look at header, open `/watchers` |
| 2 | Menu "Participating and mentions", "All activity", "Ignore", "Custom"; "All activity" selected | Exactly that order; "All activity" is the active item | match | Click "Watching" |
| 3 | "Participating and mentions" keeps user on Watchers, header "Watching" 1 | Header becomes "Watch" with 0; Watchers page is empty; team decision says this is right | decided | Pick "Participating and mentions", reload, open `/watchers` |
| 4 | "Ignore" → "Ignoring" 0; "All activity" → "Watching" 1 | Exactly that (Watchers empty with Ignore, lists the user again with All activity) | match | Pick each option, reload |
| 5 | Star → "Unstar" 1, on "Stargazers"; Unstar → "Star" 0, removed | Exactly that | match | Click Star, open `/stars`, click Unstar, open `/stars` |
| 6 | Fork form: org preset as "Owner", name pre-filled, note "The visibility of a forked repository cannot be changed.", "Branch to be cloned to the fork" = "All branches" | Exactly that (Owner wb-org, Repository Name = original name, "Fork From labadmin/<repo>") | match | Create org wb-org first, then click "Fork" |
| 7 | Fork opens under org, header "forked from <owner>/wb-social", "Watching" 1, "Star" 0, "Fork" 0 | Opens `/wb-org/<repo>`; "forked from labadmin/<repo>"; "Watching 1", "Star 0", "Fork 0" | match | Click "Fork Repository" |
| 8 | Original "Fork" 1; Forks page ("No matching results found." before) lists "wb-org / wb-social"; fork form then says "This repository cannot be forked because there are no valid owners." | Exactly that; the Fork button now links to the fork | match | Open original, `/forks`, then `/fork` |

- Covered AC 1: case "Creator follows their new repo automatically" (reuse, still right).
- Covered AC 5: case "Star and unstar a repository" (reuse, still right).
- Risk kind 1: counts and lists disagree after quick repeated clicks (no AC covers rapid clicking).
- Risk kind 2: lists of people show someone who should no longer be visible (deleted user, private owner) (no AC covers visibility of listed users).
