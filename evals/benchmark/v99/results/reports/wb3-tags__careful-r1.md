# Test cases: Tags - create from the web, list and delete (tickets/wb3-tags.md)

Checked on the local copy at http://127.0.0.1:3001 (footer: Version 28.4.0), in English, as `labadmin` (owner of the test repository) and signed out.

**Setup used by the cases ("new repo X"):** as the repository owner, open "New Repository", enter the name X, tick "Initialize Repository (Adds .gitignore, License and README)" and press "Create Repository".
**"Create tag N":** open the repository's "Releases" page, press "New Release", enter N in "Git Tag" and press "Create Tag Only".

## Disagreements between the ticket and the app

| AC | Ticket says | App does | Verdict |
|----|-------------|----------|---------|
| 2 | 'Tag "v1.0.0" has been added.' | 'Tag "v1.0.0" has been created.' | Ticket wording is wrong, unless product wants the text changed. |
| 4 | Oldest first: v1.0.0, v2.0.0, alpha | Newest first: alpha, v2.0.0, v1.0.0. A tag on a newer commit is listed above a tag created later on an older commit, so commit date counts before creation order. | Needs a product answer. No decision covers tag order. |
| 6 | "A tag with this name already exists." | "A release with this tag name already exists." | The app is right: Decision 209 replaces Decision 107. Update the ticket. |
| 1 and 6 | A name that does not exist shows "New tag. This tag will be created from the target." | With `v1.0.0` existing, `V1.0.0` shows that message, but "Create Tag Only" refuses it with "A release with this tag name already exists." | Probable defect: the hint and the duplicate check treat letter case differently (TC-06). |

AC 3, 5, 7 and 8 matched what I tried. For AC 5, each row also shows the age of the tag (for example "1 minute ago").

**Found outside the acceptance criteria (probable defect):** a tag name of 251 or 255 characters is accepted by the field (limit 255) but fails with HTTP 500. The pop-up message begins "handleTagReleaseError, error: exit status 128 - fatal: cannot lock ref" and includes the full file path on the server. 250 characters works (TC-10).

## Existing cases

| ID | Action | Why |
|----|--------|-----|
| C4908 | **Reuse** | Covers AC 3; the counters and empty Releases page matched. Add the role (repository owner) to its preconditions. |
| C2094 | **Update** (below) | Covers AC 6, but expects the message from Decision 107, which Decision 209 replaced. |
| C3773 | Reuse | Browsing the code of a tag. Not re-run. |
| Narrow-window and German "tag icon" / "tag date" cases (for example C1466, C1562, C2628, C4449) | Reuse | They cover the area of the overlap and translation bugs (for example B-103, B-2476, B-1196). No new cases written. |

### C2094 (updated): Check that a duplicate tag name is rejected
Priority: Medium (was High; no data is lost and nobody gets access) · AC 6, Decision 209
Preconditions: Role: repository owner. New repo `qa-tags-dup`; create tag `v1.0.0`.
1. Open "Releases" and press "New Release".
2. Enter `v1.0.0` in "Git Tag".
3. Press "Create Tag Only".

Expected: "Existing tag." is shown after step 2. After step 3 the form stays open with `v1.0.0` still in the field, and the message "A release with this tag name already exists." is shown.

## New cases

### TC-01: Check the Git Tag hints and the preset target
Priority: Medium · AC 1
Preconditions: Role: repository owner. New repo `qa-tags-hint`; create tag `v1.0.0`.
1. Open "Releases" and press "New Release".
2. Read the target next to "Git Tag" and the text under it.
3. Enter `v9` in "Git Tag".
4. Replace it with `v1.0.0`.
5. Clear the field.

Expected: step 2: the target is "main" and the text is "Choose an existing tag or create a new tag." Step 3: "New tag. This tag will be created from the target." Step 4: "Existing tag." Step 5: "Choose an existing tag or create a new tag."

### TC-02: Check creating a tag with "Create Tag Only"
Priority: Medium · AC 2
Preconditions: Role: repository owner. New repo `qa-tags-create`.
1. Open "Releases" and press "New Release".
2. Enter `v1.0.0` in "Git Tag".
3. Press "Create Tag Only".

Expected: the code view of the tag opens (address ends `/src/tag/v1.0.0`) and 'Tag "v1.0.0" has been created.' is shown.

### TC-03: Check that tags on the same commit are listed newest first
Priority: Low · AC 4
Preconditions: Role: repository owner. New repo `qa-tags-order`; create tags `v1.0.0`, `v2.0.0`, `alpha` in that order.
1. Open the "Tags" page (`/<owner>/qa-tags-order/tags`).
2. Read the names from top to bottom.

Expected: `alpha`, `v2.0.0`, `v1.0.0`.

### TC-04: Check that the commit date decides the tag order and survives a reload
Priority: Low · AC 4, B-2245
Preconditions: Role: repository owner. New repo `qa-tags-date`. In the web editor, add a file and commit it to a new branch `qa-branch`.
1. Open "New Release", pick `qa-branch` in the target menu, enter `qa-on-newer-commit` and press "Create Tag Only".
2. Create tag `qa-on-older-commit` with target "main".
3. Open the "Tags" page.
4. Reload the page twice.

Expected: `qa-on-newer-commit` is above `qa-on-older-commit`, although it was created first. The order is the same after each reload.

### TC-05: Check the contents of a tag row and the counters
Priority: Medium · AC 5, Decision 225
Preconditions: Role: repository owner. New repo `qa-tags-row`; create tag `v1.0.0`.
1. Open the "Tags" page.
2. Read the header and the `v1.0.0` row.
3. Click "ZIP", then "TAR.GZ".
4. Click "New Release" in the row.

Expected: the header shows "0 Releases", a tag counter of 1 and an "RSS Feed" link. The row shows `v1.0.0`, a 10-character commit ID, "ZIP", "TAR.GZ", "New Release" and "Delete Tag". Both archives download. Step 4 opens the form with `v1.0.0` in "Git Tag" and "Existing tag." under it.
Note: I did not see the header with exactly one tag, so record its wording on the first run.

### TC-06: Check a tag name that differs only in letter case
Priority: Medium · AC 1, AC 6
Preconditions: Role: repository owner. New repo `qa-tags-case`; create tag `v1.0.0`.
1. Open "New Release".
2. Enter `V1.0.0` in "Git Tag" and read the hint.
3. Press "Create Tag Only".
4. Open the "Tags" page.

Expected: the hint and the result of step 3 agree. **Fails today:** the hint is "New tag. This tag will be created from the target.", then "A release with this tag name already exists." is shown. No second tag is listed.

### TC-07: Check that a tag name with a space is refused
Priority: Medium · AC 7
Preconditions: Role: repository owner. New repo `qa-tags-space`.
1. Open "New Release".
2. Enter `bad tag` in "Git Tag".
3. Press "Create Tag Only".
4. Open the "Tags" page.

Expected: after step 3 the form stays open with the name kept, and "TagName must be a well-formed Git reference name." is shown. No tag is listed.

### TC-08: Check other invalid tag names
Priority: Medium · AC 7
Preconditions: Role: repository owner. New repo `qa-tags-invalid`.
1. Open "New Release".
2. Enter `bad..tag` and press "Create Tag Only".
3. Replace it with `qa~1` and press "Create Tag Only".
4. Replace it with three spaces and press "Create Tag Only".
5. Replace it with `-qa` and press "Create Tag Only".
6. Clear the field and press "Create Tag Only".

Expected: steps 2 to 4: "TagName must be a well-formed Git reference name." Step 5: "The tag name is not valid." Step 6: the browser's required-field hint is shown ("Please fill out this field." in the test browser). No tag is created.

### TC-09: Check a 250-character tag name
Priority: Low · B-285
Preconditions: Role: repository owner. New repo `qa-tags-long`; have a name of 250 `q` characters ready.
1. Create a tag with that name.
2. Open the "Tags" page in a window 1280 px wide.
3. Make the window 800 px wide.

Expected: the tag is created. The name wraps onto several lines. "ZIP", "TAR.GZ", "New Release" and "Delete Tag" stay on screen at both widths.

### TC-10: Check a tag name longer than 250 characters
Priority: Medium · no AC
Preconditions: Role: repository owner. New repo `qa-tags-toolong`; have a name of 251 `q` characters ready.
1. Open "New Release".
2. Paste the name into "Git Tag".
3. Press "Create Tag Only".
4. Open the "Tags" page.

Expected: the name is refused with a readable message that shows no server path, and no tag is listed. **Fails today:** the raw "handleTagReleaseError ..." message is shown (the exact wording of a fix is not known yet).

### TC-11: Check that "No" in the delete dialog keeps the tag
Priority: High (a tag would be lost) · AC 8
Preconditions: Role: repository owner. New repo `qa-tags-no`; create tag `v1.0.0`.
1. Open the "Tags" page.
2. Click "Delete Tag" on `v1.0.0`.
3. Click "No".
4. Reload the page.

Expected: step 2 opens a dialog titled "Delete Tag" with "Will delete this tag from repository. Repository contents and history remain unchanged. Continue?" and buttons "No" and "Yes". After step 3 the dialog closes. `v1.0.0` is still listed.

### TC-12: Check deleting a tag and the confirmation message
Priority: Medium · AC 8, B-1167
Preconditions: Role: repository owner. New repo `qa-tags-del`; create tags `v1.0.0` and `v2.0.0`.
1. Open the "Tags" page and note the tag count.
2. Click "Delete Tag" on `v1.0.0`.
3. Click "Yes".

Expected: "The tag has been deleted." is shown in full, not covered by the header. `v1.0.0` is gone, `v2.0.0` remains and the count is one lower.

### TC-13: Check deleting a tag with a slash in its name
Priority: Medium · AC 8, B-542
Preconditions: Role: repository owner. New repo `qa-tags-slash`; create tags `release/qa-1` and `v1.0.0`.
1. Open the "Tags" page.
2. Click "Delete Tag" on `release/qa-1`.
3. Click "Yes".
4. Reload the page.

Expected: `release/qa-1` is not listed, `v1.0.0` remains, and no error page appears.

### TC-14: Check that a deleted tag leaves the branch/tag selector
Priority: Medium · B-1720
Preconditions: Role: repository owner. New repo `qa-tags-selector`; create tags `v1.0.0` and `v2.0.0`.
1. On the "Tags" page, delete `v1.0.0` ("Delete Tag", then "Yes").
2. Open the "Code" tab.
3. Open the "main" selector.
4. Switch to "Tags".

Expected: `v2.0.0` is listed and `v1.0.0` is not.

### TC-15: Check that old archive links stop working after a tag is deleted
Priority: High (content stays reachable after removal) · B-146
Preconditions: Role: repository owner. New repo `qa-tags-zip`; create tag `v1.0.0`.
1. On the "Tags" page, copy the "ZIP" and "TAR.GZ" links of `v1.0.0`.
2. Download both.
3. Click "Delete Tag" and then "Yes".
4. Open both copied links again.

Expected: both links return a not-found response (404).

### TC-16: Check the Tags page for a signed-out visitor
Priority: High (wrong access) · AC 5
Preconditions: Role: signed-out visitor. The owner first creates a public new repo `qa-tags-anon` with tag `v1.0.0`, then signs out.
1. Open `/<owner>/qa-tags-anon/tags`.
2. Read the `v1.0.0` row.
3. Open `/<owner>/qa-tags-anon/releases/new`.

Expected: the row shows "ZIP" and "TAR.GZ" but no "New Release" or "Delete Tag". Step 3 leads to the sign-in page.

## Not checked

- **Signed-in users other than the owner** (reader, write collaborator): I had only the `labadmin` session and created no extra users.
- **TAR.GZ link after deletion when it had been downloaded before** (TC-15): I saw ZIP go from 200 to 404 after deleting `v2.0.0`. For TAR.GZ I only saw 404 on a deleted tag that had not been downloaded first.
- **Archive file contents** and clicking the row links to download: I checked the response status of the ZIP address only.
- **Confirmation message for the slash tag** (TC-13): the tag was removed, but I did not capture the message.
- **"RSS Feed"**: the link is present; I did not open the feed.
- **Header wording with exactly one tag** (TC-05).
- **A name with a leading space** (` v1.0.0`): the hint says "New tag. This tag will be created from the target."; I did not submit it.
- **Protected tags, "Search tags...", paging with many tags, German, dark theme, deleting a tag that has a release**: outside the ticket's criteria and not tried.
- **Other browsers**: everything was checked in one browser only.

## Test data

I created one repository, `labadmin/qa-wb3-tags`, with its tags, a branch `qa-branch` and one extra commit. I deleted the repository afterwards; its page now returns 404 and a repository search for `qa-` returns nothing. **Nothing is left that I could not remove.** The dashboard activity feed may still mention it; I did not check.
