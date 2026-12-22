# Watching, starring and forking a repository, and the lists of who did

**User story:** As a user, I want to watch, star and fork repositories and see who watched, starred or forked them, so that I get the right notifications, can bookmark projects and can build on them.

**Where:** A repository the tester creates (for example `wb-social`, initialized with a README), plus one organization the tester creates and owns (for example `wb-org`) to fork into; the tester owns no other organization.

## Acceptance criteria

1. Right after creating the repository its owner is watching it: the header button reads "Watching" with the count 1, and the "Watchers" page lists the owner.
2. The "Watching" button opens a menu with the options "Participating and mentions", "All activity", "Ignore" and "Custom", in that order; for the owner of a new repository "All activity" is the selected one.
3. Choosing "Participating and mentions" keeps the user on the "Watchers" page and the header still reads "Watching" with the count 1.
4. Choosing "Ignore" changes the header button to "Ignoring" with the count 0; choosing "All activity" again brings back "Watching" with the count 1.
5. "Star" changes the button to "Unstar" with the count 1 and the user appears on the "Stargazers" page; "Unstar" changes it back to "Star" with the count 0 and removes the user from that page.
6. "Fork" opens the "New Repository Fork" form with the organization preset as "Owner", "Repository Name" pre-filled with the original name, the note "The visibility of a forked repository cannot be changed." and "Branch to be cloned to the fork" set to "All branches".
7. "Fork Repository" opens the new fork under the organization; its header shows "forked from <owner>/wb-social" and starts with "Watching" 1, "Star" 0 and "Fork" 0.
8. Afterwards the original shows "Fork" with the count 1, its "Forks" page (which said "No matching results found." before) lists "wb-org / wb-social", and opening the fork form again says "This repository cannot be forked because there are no valid owners."
