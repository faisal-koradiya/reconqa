# WB-3 Tags: test cases and mismatches

Checked on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0), repository `labadmin/wb-tags`.

## Mismatches

| # | Criterion | Ticket says | App shows | Verdict |
|---|-----------|-------------|-----------|---------|
| M1 | AC2 | `Tag "v1.0.0" has been added.` | `Tag "v1.0.0" has been created.` | Mismatch. I found no decision on this wording, so the product owner should say whether the app or the ticket is right. Suggested priority: Low. |
| M2 | AC4 | Oldest tag first: v1.0.0, v2.0.0, alpha | Newest first: alpha, v2.0.0, v1.0.0. A later tag `0-fourth` also appeared at the top. | Mismatch. Suggested priority: Medium. |
| M3 | AC6 | `A tag with this name already exists.` | `A release with this tag name already exists.` | **Ticket is out of date, not an app bug.** Decision 209 keeps the general wording for tags and releases and replaces decision 107, which the ticket still follows. Update AC6. |

For M2, I did not establish whether the list sorts by tag creation time or by commit date. The first three tags share one commit, and `0-fourth` was both the newest tag and on the newest commit.

## Other observations (not covered by the ticket)

- **Names differing only in case are refused.** With `v1.0.0` present, `V1.0.0` shows "New tag. This tag will be created from the target." and is then refused with "A release with this tag name already exists." Git itself treats these as different names. The hint and the result contradict each other, so please ask the product owner what is intended.
- The Tags page has an "RSS Feed" link (decision 225) and a "Search tags..." box. The ticket mentions neither.
- B-103 (tag icon covers a button below 900 px as a guest, still Open): I saw no overlap on the Tags page at 800 px as a signed-out visitor. The bug does not name the page, so this does not close it.

## Test cases

Common setup, unless a case says otherwise: repository `wb-tags`, initialized with a README on `main`, with no tags or releases.

Result values refer to this run. "Not run" means the case was not executed.

| ID | Title | Preconditions (role and data) | Steps | Expected | Priority | Result |
|----|-------|-------------------------------|-------|----------|----------|--------|
| T01 | Check the empty Git Tag field and the preset target | Owner. Common setup. | 1. Open Releases. 2. Press "New Release". | "Choose an existing tag or create a new tag." is shown. The target is "main". | Low | Pass |
| T02 | Check the hint for a new tag name | Owner. Common setup. | 1. Open "New Release". 2. Enter `v1.0.0` in "Git Tag". | "New tag. This tag will be created from the target." is shown. | Low | Pass |
| T03 | Check the hint for an existing tag name | Owner. Tag `v1.0.0` exists. | 1. Open "New Release". 2. Enter `v1.0.0` in "Git Tag". | "Existing tag." is shown. | Low | Pass |
| T04 | Check creating a tag only | Owner. Common setup. | 1. Open "New Release". 2. Enter `v1.0.0`. 3. Press "Create Tag Only". | The code view of tag `v1.0.0` opens. `Tag "v1.0.0" has been added.` is shown. | Medium | **Fail (M1)** |
| T05 | Check that creating tags only makes no release | Owner. Tags `v1.0.0`, `v2.0.0`, `alpha` created with "Create Tag Only". | 1. Open the Tags page. 2. Read the header. 3. Open the Releases page. | The header reads "0 Releases" and "3 Tags". No release is listed. | Medium | Pass |
| T06 | Check the order of the tag list | Owner. Common setup. | 1. Create tag `v1.0.0`. 2. Create tag `v2.0.0`. 3. Create tag `alpha`. 4. Open the Tags page. | The order is `v1.0.0`, `v2.0.0`, `alpha`. | Medium | **Fail (M2)** |
| T07 | Check the content of a tag row | Owner. At least one tag exists. | 1. Open the Tags page. 2. Read one row. | The row shows the tag name, short commit ID, "ZIP", "TAR.GZ", "New Release" and "Delete Tag". | Low | Pass |
| T08 | Check the ZIP and TAR.GZ downloads | Owner. Tag `v1.0.0` exists. | 1. Open the Tags page. 2. Press "ZIP". 3. Press "TAR.GZ". | Both archives download and contain the files of the tagged commit. | Medium | Partly run: both addresses returned 200 with data, contents not opened |
| T09 | Check "New Release" from a tag row | Owner. Tag `alpha` exists. | 1. Open the Tags page. 2. Press "New Release" on `alpha`. | The form opens with `alpha` in "Git Tag". "Existing tag." is shown. | Low | Pass |
| T10 | Check that a duplicate tag name is refused | Owner. Tag `v1.0.0` exists. | 1. Open "New Release". 2. Enter `v1.0.0`. 3. Press "Create Tag Only". | The form stays open with the name kept. "A release with this tag name already exists." is shown (decision 209). | Medium | Pass |
| T11 | Check a name that differs only in case | Owner. Tag `v1.0.0` exists. | 1. Open "New Release". 2. Enter `V1.0.0`. 3. Press "Create Tag Only". | To be decided. Current behaviour: refused with "A release with this tag name already exists." | Medium | Open question |
| T12 | Check that a name with a space is refused | Owner. Common setup. | 1. Open "New Release". 2. Enter `bad tag`. 3. Press "Create Tag Only". | The form stays open. "TagName must be a well-formed Git reference name." is shown. The tag count is unchanged. | Medium | Pass |
| T13 | Check the delete confirmation and "No" | Owner. At least one tag exists. | 1. Open the Tags page. 2. Press "Delete Tag". 3. Read the dialog. 4. Press "No". | The dialog is titled "Delete Tag", reads "Will delete this tag from repository. Repository contents and history remain unchanged. Continue?" and has "No" and "Yes". After "No" the tag is still listed. | High | Pass |
| T14 | Check deleting a tag with "Yes" | Owner. At least one tag exists. | 1. Open the Tags page. 2. Press "Delete Tag". 3. Press "Yes". | "The tag has been deleted." is shown. The tag is gone and the count is one lower. | High | Pass |
| T15 | Check that a signed-out visitor cannot delete or create from the Tags page | Signed-out visitor. Public repository with tags. | 1. Open `/<owner>/wb-tags/tags`. 2. Read the rows. | No "Delete Tag" or "New Release" action is shown. | High | Pass |
| T16 | Check that a reader cannot delete or create tags | User with read access only. Tags exist. | 1. Open the Tags page. 2. Open `/<owner>/wb-tags/releases/new` directly. | No "Delete Tag" or "New Release" action is shown, and the form does not open. | High | Not run |
| T17 | Check the Tags page in a narrow window as a guest | Signed-out visitor. Tags exist. | 1. Set the window to 800 px wide. 2. Open the Tags page. | No icon or text covers a button (B-103). | Low | Pass |

T16 is worth running next: several past bugs let a reader change things by opening the address directly (for example B-260).
