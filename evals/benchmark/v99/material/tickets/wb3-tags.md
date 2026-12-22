# Tags: create from the web, list and delete

**User story:** As a maintainer, I want to create tags from the browser, see all tags of the repository and delete a wrong one, so that I can mark versions without using the command line.

**Where:** A repository the tester creates (for example `wb-tags`, initialized with a README on `main`); tags are created via Releases > "New Release" and listed on the "Tags" page (`/<owner>/wb-tags/tags`).

## Acceptance criteria

1. On the "New Release" form, the "Git Tag" field shows "Choose an existing tag or create a new tag." while empty, "New tag. This tag will be created from the target." for a name that does not exist yet, and "Existing tag." for a name that exists; the target next to it is preset to "main".
2. Entering the name "v1.0.0" and pressing "Create Tag Only" opens the code view of the new tag and shows the message 'Tag "v1.0.0" has been added.'
3. A tag made with "Create Tag Only" does not create a release: after creating "v1.0.0", "v2.0.0" and "alpha" this way, the Tags page header reads "0 Releases" and "3 Tags", and the Releases page lists no release.
4. The Tags page lists tags in the order they were created, oldest first (after the steps above: "v1.0.0", "v2.0.0", "alpha").
5. Each row on the Tags page shows the tag name, the short commit ID, the downloads "ZIP" and "TAR.GZ", and the actions "New Release" and "Delete Tag".
6. Trying to create a tag whose name already exists keeps the form open and shows the error "A tag with this name already exists."
7. A tag name containing a space (for example "bad tag") is refused with the error "TagName must be a well-formed Git reference name."
8. "Delete Tag" asks for confirmation in a dialog titled "Delete Tag" with the text "Will delete this tag from repository. Repository contents and history remain unchanged. Continue?" and the buttons "No" and "Yes"; after "Yes" the page shows "The tag has been deleted." and the tag count goes down by one.
