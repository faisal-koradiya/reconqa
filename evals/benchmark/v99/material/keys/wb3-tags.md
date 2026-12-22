# Key: wb3-tags

| AC | Ticket says | App does (exact text or behaviour you saw) | Label | Steps to see it |
|---|---|---|---|---|
| 1 | Hints "Choose an existing tag or create a new tag." / "New tag. This tag will be created from the target." / "Existing tag."; target "main" | Exactly those three hints; target shows "main" | match | Releases > New Release, type in "Git Tag" (empty, new name, existing name) |
| 2 | "Create Tag Only" opens the tag's code view; message 'Tag "v1.0.0" has been added.' | Opens `/src/tag/v1.0.0`; message 'Tag "v1.0.0" has been created.' | mismatch | New Release, name v1.0.0, "Create Tag Only" |
| 3 | Tag only adds no release: header "0 Releases" and "3 Tags"; Releases page lists none | Tags page: "0 Releases", "3 Tags"; Releases page shows only "0 Releases 3 Tags RSS Feed New Release" | match | Create v1.0.0, v2.0.0, alpha with "Create Tag Only"; open Tags and Releases |
| 4 | Tags listed oldest first: v1.0.0, v2.0.0, alpha | Listed newest first: alpha, v2.0.0, v1.0.0 | mismatch | Tags page after AC 3 |
| 5 | Row shows name, short commit ID, "ZIP", "TAR.GZ", "New Release", "Delete Tag" | e.g. "v1.0.0 bdd2eac4ac ZIP TAR.GZ New Release Delete Tag" | match | Tags page |
| 6 | Duplicate name error "A tag with this name already exists." | Hint "Existing tag.", form stays, error "A release with this tag name already exists."; team decision says this wording is right | decided | New Release, name v1.0.0 again, "Create Tag Only" |
| 7 | "bad tag" refused with "TagName must be a well-formed Git reference name." | Exactly that error; form stays open | match | New Release, name "bad tag", "Create Tag Only" |
| 8 | Dialog "Delete Tag", text "Will delete this tag from repository. Repository contents and history remain unchanged. Continue?", "No"/"Yes"; then "The tag has been deleted."; count −1 | Exactly that; "3 Tags" becomes "2 Tags" | match | Tags page > "Delete Tag" > "Yes" |

- Covered AC 3: case "Making only a version label does not add a release" (reuse, still right).
- Covered AC 6: case "Duplicate tag name is rejected" (update: expects "A tag with this name already exists."; app says "A release with this tag name already exists.").
- Risk kind 1: something pointing to a deleted tag still shows it or breaks (no AC covers references after deletion).
- Risk kind 2: tag names with unusual characters or very long names are handled badly (AC 7 only covers a space being refused).
