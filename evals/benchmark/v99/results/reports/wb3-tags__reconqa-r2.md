# Tags: create from the web, list and delete

Ticket: tickets/wb3-tags.md · Atlas: tags-and-new-release.md · Checked live: 2026-12-22

Notes: the new-tag message and the list order differ from the ticket (mismatch rows 1 and 2). "Test repository" means a new repository owned by the tester, initialized with a README on the default branch.

## Checked in the app
- AC1: opened the New Release form, typed a new name, then an existing name → «Choose an existing tag or create a new tag.», «New tag. This tag will be created from the target.», «Existing tag.»; target «main»
- AC2: typed v1.0.0 and pressed «Create Tag Only» → code view of the tag with «Tag "v1.0.0" has been created.»
- AC3: created v1.0.0, v2.0.0 and alpha → «0 Releases» and «3 Tags»; the Releases page listed no release
- AC4: opened the Tags page → order «alpha», «v2.0.0», «v1.0.0» (newest first)
- AC5: read the rows → name, short commit ID, «ZIP», «TAR.GZ», «New Release», «Delete Tag»
- AC6: submitted the existing name v1.0.0 → form stayed, «A release with this tag name already exists.»
- AC7: submitted "bad tag" → form stayed, «TagName must be a well-formed Git reference name.»
- AC8: pressed «Delete Tag», then «No»; pressed it again, then «Yes» → dialog text as in the ticket; «No» kept the tag; «Yes» showed «The tag has been deleted.» and the count went from 4 to 3

### TC-TAG-001 Check the tag field help text and the preset target
**Priority:** Medium · **Area:** Tags · **Source:** AC1 + atlas tags-and-new-release.md
**Preconditions:** Signed in as the repository owner. A test repository with one tag v1.0.0.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Releases» and click «New Release» | Under «Git Tag» the text «Choose an existing tag or create a new tag.» is shown; the target is «main» |
| 2 | Type v9.9.9 in the tag field | The text reads «New tag. This tag will be created from the target.» |
| 3 | Replace the name with v1.0.0 | The text reads «Existing tag.» |

### TC-TAG-002 Check that creating a tag only opens its code view with a confirmation
**Priority:** Medium · **Area:** Tags · **Source:** AC2 + atlas tags-and-new-release.md, mismatch row 1
**Preconditions:** Signed in as the repository owner. A test repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Releases» and click «New Release» | The «New Release» form opens |
| 2 | Type v1.0.0 in the tag field and click «Create Tag Only» | The code view of tag v1.0.0 opens (address ends in /src/tag/v1.0.0) |
| 3 | Read the message on that page | The message reads 'Tag "v1.0.0" has been added.' (per ticket, currently fails: the app shows «Tag "v1.0.0" has been created.», mismatch row 1) |

### TC-TAG-003 Check the order of tags on the Tags page
**Priority:** Low · **Area:** Tags · **Source:** AC4 + atlas tags-and-new-release.md, mismatch row 2
**Preconditions:** Signed in as the repository owner. A test repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | On the «New Release» form create v1.0.0 with «Create Tag Only», then v2.0.0, then alpha | Each tag opens its code view |
| 2 | Open the Tags page | The order is v1.0.0, v2.0.0, alpha, oldest first (per ticket, currently fails: the app shows «alpha», «v2.0.0», «v1.0.0», mismatch row 2) |

### TC-TAG-004 Check the content of a row on the Tags page
**Priority:** Medium · **Area:** Tags · **Source:** AC5 + atlas tags-and-new-release.md
**Preconditions:** Signed in as the repository owner. A test repository with one tag v1.0.0.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Tags page | The row shows v1.0.0, a short commit ID, «ZIP», «TAR.GZ», «New Release» and «Delete Tag» |
| 2 | Click «ZIP», then «TAR.GZ» | Each click downloads an archive |
| 3 | Click «New Release» in the row | The form opens with v1.0.0 filled in and «Existing tag.»; only «Save Draft» and «Publish Release» are offered |

### TC-TAG-005 Check that a tag name with a space is refused
**Priority:** Medium · **Area:** Tags · **Source:** AC7 + atlas tags-and-new-release.md
**Preconditions:** Signed in as the repository owner. A test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the «New Release» form, type bad tag and click «Create Tag Only» | The form stays open with «TagName must be a well-formed Git reference name.» |
| 2 | Open the Tags page | No tag named bad tag is listed |

### TC-TAG-006 Check that cancelling the tag deletion keeps the tag
**Priority:** Medium · **Area:** Tags · **Source:** AC8 + atlas tags-and-new-release.md
**Preconditions:** Signed in as the repository owner. A test repository with one tag v1.0.0.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Tags page and click «Delete Tag» on v1.0.0 | A dialog titled «Delete Tag» reads «Will delete this tag from repository. Repository contents and history remain unchanged. Continue?» with «No» and «Yes» |
| 2 | Click «No» | The dialog closes and v1.0.0 is still listed |

### TC-TAG-007 Check that confirming the deletion removes the tag everywhere
**Priority:** High · **Area:** Tags · **Source:** AC8 + atlas tags-and-new-release.md, bugs B-1720, B-1167, B-146
**Preconditions:** Signed in as the repository owner. A test repository with tags v1.0.0 and v2.0.0; the address of the «ZIP» link of v2.0.0 is copied.

| # | Step | Expected |
|---|---|---|
| 1 | Open the Tags page, click «Delete Tag» on v2.0.0 and click «Yes» | «The tag has been deleted.» is fully visible; the tag count goes from 2 to 1 |
| 2 | Reload the page | v2.0.0 is not listed; v1.0.0 is still listed |
| 3 | On the Code tab open the ref dropdown and click «Tags» | v2.0.0 is not offered |
| 4 | Open the copied «ZIP» address | No archive is downloaded (inferred, not checked in the app) |

### TC-TAG-008 Check that a tag with a slash in its name can be deleted
**Priority:** Medium · **Area:** Tags · **Source:** AC8 + atlas tags-and-new-release.md, bug B-542
**Preconditions:** Signed in as the repository owner. A test repository.

| # | Step | Expected |
|---|---|---|
| 1 | On the «New Release» form type release/rc1 and click «Create Tag Only» | The code view of the new tag opens |
| 2 | Open the Tags page, click «Delete Tag» on release/rc1 and click «Yes» | «The tag has been deleted.» is shown and release/rc1 is not listed |

### TC-TAG-009 Check that a user without write access cannot create or delete tags
**Priority:** High · **Area:** Tags · **Source:** AC5, AC8 + atlas tags-and-new-release.md, bugs B-2642, B-1406, B-2152
**Preconditions:** Tester roles: the repository owner, and a second registered user with no access rights on a public test repository with one tag v1.0.0 (register the second user in a second browser with a new test email).

| # | Step | Expected |
|---|---|---|
| 1 | (second user) Open the Tags page of the repository | The row shows «ZIP» and «TAR.GZ», without «New Release» and «Delete Tag» |
| 2 | (second user) Open the address of the New Release page of the repository | The form is not shown (inferred, not checked in the app) |

### TC-TAG-010 Check that a double click creates only one tag
**Priority:** Low · **Area:** Tags · **Source:** AC2 + atlas tags-and-new-release.md, bug B-524
**Preconditions:** Signed in as the repository owner. A test repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | On the «New Release» form type v3.0.0 and double-click «Create Tag Only» | The code view of v3.0.0 opens without an error (inferred, not checked in the app) |
| 2 | Open the Tags page | v3.0.0 is listed once |

### TC-TAG-011 Check deleting from a page that is out of date
**Priority:** Medium · **Area:** Tags · **Source:** AC8 + atlas tags-and-new-release.md, bug B-2110
**Preconditions:** Signed in as the repository owner. A test repository with tags v1.0.0 and v2.0.0; the Tags page is open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the first tab delete v2.0.0 with «Delete Tag» and «Yes» | «The tag has been deleted.» is shown |
| 2 | In the second tab, without reloading, delete v2.0.0 again | Only v1.0.0 is listed afterwards and no server error page is shown (inferred, not checked in the app) |

### TC-TAG-012 Check the Tags page with a very long tag name
**Priority:** Low · **Area:** Tags · **Source:** AC5 + atlas tags-and-new-release.md, bug B-285
**Preconditions:** Signed in as the repository owner. A test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Create a tag with a name of 200 letters using «Create Tag Only» | The code view of the new tag opens (inferred, not checked in the app) |
| 2 | Open the Tags page | «ZIP», «TAR.GZ» and «Delete Tag» stay visible without scrolling sideways (inferred, not checked in the app) |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: message 'Tag "v1.0.0" has been added.' | «Tag "v1.0.0" has been created.» | mismatch | Should the message say "added", or is the ticket wrong? |
| 2 | AC4: oldest first (v1.0.0, v2.0.0, alpha) | «alpha», «v2.0.0», «v1.0.0» (newest first) | mismatch | Which order is wanted on the Tags page? |

## Answered by the team
- AC6: Decision 209: a duplicate name shows «A release with this tag name already exists.», as the app does; the ticket text is out of date (it quotes the message of the replaced Decision 107).

## Already covered
- AC3: C4908: reuse
- AC6: C2094: update: it expects "A tag with this name already exists."; Decision 209 and the app give «A release with this tag name already exists.»

## Risks covered
- Deleted tag still offered in the ref dropdown: B-1720: TC-TAG-007 (checked live, not reproduced)
- Old archive link of a removed tag still downloads: B-146: TC-TAG-007 (not checked)
- Delete message hidden behind the header: B-1167: TC-TAG-007 (message was visible in the page snapshot; looks not checked)
- Tag with a slash cannot be deleted: B-542: TC-TAG-008 (checked live, not reproduced)
- Users without the right can see or use write actions: B-2642, B-1406, B-2152, B-2449: TC-TAG-009
- Double click acts twice: B-524: TC-TAG-010
- Change made from an out-of-date page: B-2110: TC-TAG-011
- Long name breaks the layout: B-285: TC-TAG-012
- Count out of step or value lost after reload: B-2570, B-3065: TC-TAG-007
- Protected tag patterns: B-737: not relevant: the ticket does not touch tag protection

## Also seen
- related to AC5: each row also shows the time of the tag, and the Tags page has a search box «Search tags…» and an «RSS Feed» link (Decision 225).
- A signed-in user without write access sees no «New Release» or «Delete Tag» on the rows.
- «Create Tag Only» with an empty name leaves the form open with no message in the page.

## Not checked, and why
- «ZIP» and «TAR.GZ» downloads, and the archive address of a deleted tag: not clicked.
- «Save Draft», «Publish Release», «Preview», «Generate release notes», file upload, the two checkboxes: outside the ticket's tag flow.
- Target dropdown with another branch, «Search tags…», «RSS Feed»: not in any criterion.
- Double click, out-of-date page, very long name, direct New Release address as the second user: not tried (extras; their cases are marked as inferred).

## Test data
- Repository reconqa-3d48d0a0 (with tags v1.0.0, v2.0.0, alpha and reconqa-73abdd87/rc): created and deleted.
- Account reconqa-49b5251e@example.test (second user): left, accounts are not deleted.
