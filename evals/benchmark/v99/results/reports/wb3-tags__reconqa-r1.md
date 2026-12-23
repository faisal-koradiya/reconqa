# Tags: create from the web, list and delete

Ticket: tickets/wb3-tags.md · Atlas: tags.md · Checked live: 2026-12-22

Setup used by the cases: a repository the tester creates with «New Repository» in the navigation bar menu, with "Initialize Repository" ticked (branch main).

## Checked in the app
- AC1: opened the New Release form, typed v1.0.0 before and after creating it → the three hints as in the ticket, target «main».
- AC2: typed v1.0.0, pressed «Create Tag Only» → code view of the tag with «Tag "v1.0.0" has been created.»
- AC3: created v1.0.0, v2.0.0, alpha → «0 Releases», «3 Tags», Releases page lists nothing.
- AC4: read the Tags page → alpha, v2.0.0, v1.0.0 (newest first).
- AC5: read the rows → name, short commit ID, «ZIP», «TAR.GZ», «New Release», «Delete Tag».
- AC6: submitted v1.0.0 again, twice → form stays, «() A release with this tag name already exists.»
- AC7: submitted "bad tag" → form stays, «() TagName must be a well-formed Git reference name.»
- AC8: «Delete Tag» then «No», then again with «Yes» on a slash-named tag → dialog as in the ticket, «The tag has been deleted.», count 4 to 3.

## Cases

### TC-TAGS-001 Check the Git Tag hints and the preset target
**Priority:** Medium · **Area:** tags · **Source:** tickets/wb3-tags.md AC1 + atlas tags.md
**Preconditions:** Role: repository owner. A new initialized repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Releases», then «New Release» | Under «Git Tag» the text is «Choose an existing tag or create a new tag.» and the target after «@» is «main» |
| 2 | Type v1.0.0 into «Tag name» | The text is «New tag. This tag will be created from the target.» |
| 3 | Press «Create Tag Only», open «New Release» again and type v1.0.0 | The text is «Existing tag.» |

### TC-TAGS-002 Check the message after creating a tag only
**Priority:** Medium · **Area:** tags · **Source:** tickets/wb3-tags.md AC2, mismatch row 1
**Preconditions:** Role: repository owner. A new initialized repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | Open «Releases», click «New Release», type v1.0.0 into «Tag name» | The text is «New tag. This tag will be created from the target.» |
| 2 | Press «Create Tag Only» | The code view of tag v1.0.0 opens. The message is 'Tag "v1.0.0" has been added.' (per ticket, currently fails: the app shows «Tag "v1.0.0" has been created.», mismatch row 1) |

### TC-TAGS-003 Check that tags are listed oldest first
**Priority:** Medium · **Area:** tags · **Source:** tickets/wb3-tags.md AC4, mismatch row 2
**Preconditions:** Role: repository owner. A new initialized repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | Create v1.0.0, then v2.0.0, then alpha, each with «New Release», the name in «Tag name» and «Create Tag Only» | Each time the code view of the new tag opens |
| 2 | Open the «Releases» tab and click «3 Tags» | The rows are v1.0.0, v2.0.0, alpha from top to bottom (per ticket, currently fails: the app shows alpha, v2.0.0, v1.0.0, mismatch row 2) |

### TC-TAGS-004 Check what a tag row shows
**Priority:** Medium · **Area:** tags · **Source:** tickets/wb3-tags.md AC5 + atlas tags.md
**Preconditions:** Role: repository owner. A new initialized repository with one tag v1.0.0 made with «Create Tag Only».

| # | Step | Expected |
|---|---|---|
| 1 | Open the «Releases» tab and click the Tags link in the header | The v1.0.0 row shows the name, a short commit ID, «ZIP», «TAR.GZ», «New Release» and «Delete Tag» |
| 2 | Click «ZIP», then «TAR.GZ» | A .zip and then a .tar.gz archive is downloaded |

### TC-TAGS-005 Check that a tag name with a space is refused
**Priority:** Medium · **Area:** tags · **Source:** tickets/wb3-tags.md AC7, mismatch row 3
**Preconditions:** Role: repository owner. A new initialized repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open «New Release», type "bad tag" into «Tag name» and press «Create Tag Only» | The form stays open. The error is "TagName must be a well-formed Git reference name." with nothing before it (per ticket, currently fails: the app shows «() TagName must be a well-formed Git reference name.», mismatch row 3) |
| 2 | Open the «Releases» tab and read the header | No tag "bad tag" is counted |

### TC-TAGS-006 Check that a tag is deleted only after confirming
**Priority:** High · **Area:** tags · **Source:** tickets/wb3-tags.md AC8 + atlas tags.md; risk: toast hidden behind the header (B-1167)
**Preconditions:** Role: repository owner. A new initialized repository with tags v1.0.0 and alpha made with «Create Tag Only».

| # | Step | Expected |
|---|---|---|
| 1 | On the Tags page click «Delete Tag» in the alpha row | A dialog titled «Delete Tag» shows «Will delete this tag from repository. Repository contents and history remain unchanged. Continue?» with «No» and «Yes» |
| 2 | Click «No» | The dialog closes and the header still reads "2 Tags" |
| 3 | Click «Delete Tag» in the alpha row again, then «Yes» | «The tag has been deleted.» is fully visible. The header reads "1 Tag" or "1 Tags" and alpha is not listed |

### TC-TAGS-007 Check that a tag with a slash can be deleted everywhere
**Priority:** Medium · **Area:** tags · **Source:** risk B-542, B-1720, B-146 + atlas tags.md
**Preconditions:** Role: repository owner. A new initialized repository with a tag release/one made with «Create Tag Only». The address of its «ZIP» link is copied.

| # | Step | Expected |
|---|---|---|
| 1 | On the Tags page click «Delete Tag» in the release/one row, then «Yes» | «The tag has been deleted.» and the row is gone |
| 2 | Open the copied «ZIP» address | A Page Not Found page opens and nothing is downloaded |
| 3 | Open the code page, open the branch dropdown and click «Tags» | release/one is not listed |

### TC-TAGS-008 Check that a signed-out visitor cannot delete tags
**Priority:** High · **Area:** tags · **Source:** risk: actions offered to people without rights (B-2642) + atlas tags.md
**Preconditions:** Role: signed-out visitor, in a second browser. A public repository with one tag, created by its owner.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository's Tags page by its address | The tag row is listed with «ZIP» and «TAR.GZ» |
| 2 | Read the actions on the row | There is no «Delete Tag» and no «New Release» |

### TC-TAGS-009 Check that double-clicking creates one tag
**Priority:** Medium · **Area:** tags · **Source:** risk: double click (B-524) + atlas tags.md
**Preconditions:** Role: repository owner. A new initialized repository with no tags.

| # | Step | Expected |
|---|---|---|
| 1 | Open «New Release», type v1.0.0 into «Tag name» and double-click «Create Tag Only» | The code view of the tag opens with no error message |
| 2 | Open the «Releases» tab and click the Tags link in the header | v1.0.0 is listed once |

### TC-TAGS-010 Check that a very long tag name keeps the row usable
**Priority:** Low · **Area:** tags · **Source:** risk: long name breaks layout (B-285) + atlas tags.md
**Preconditions:** Role: repository owner. A new initialized repository.

| # | Step | Expected |
|---|---|---|
| 1 | Create a tag with a name of about 180 letters with «Create Tag Only» | The code view of the tag opens |
| 2 | Open the Tags page | The name wraps inside the page and «ZIP», «TAR.GZ», «New Release» and «Delete Tag» stay visible |

## Mismatches / questions
| # | Ticket says | App shows | Kind | Question |
|---|---|---|---|---|
| 1 | AC2: 'Tag "v1.0.0" has been added.' | «Tag "v1.0.0" has been created.» | mismatch | Which wording is intended? |
| 2 | AC4: tags listed oldest first | Newest first: alpha, v2.0.0, v1.0.0 | mismatch | Should the order change, or the ticket? |
| 3 | AC7: "TagName must be a well-formed Git reference name." | «() TagName must be a well-formed Git reference name.» | mismatch | The leading "()" looks like a leftover placeholder (severity guess: low). Fix it? |

## Answered by the team
- AC6: Decision 209: one shared wording, «A release with this tag name already exists.», for tags and releases; the ticket text is out of date (it replaces Decision 107). The app shows that wording, with "() " in front.

## Already covered
- AC3: C4908: reuse
- AC6: C2094: update: expected error must be «A release with this tag name already exists.» (Decision 209), not "A tag with this name already exists."; the app currently puts "() " in front of it.

## Risks covered
- Tag with a slash cannot be deleted: B-542: TC-TAGS-007
- Deleted tag still offered or downloadable: B-1720, B-146: TC-TAGS-007
- Delete message hidden behind the header: B-1167: TC-TAGS-006
- Actions offered to people without rights: B-2642, B-1406, B-1305: TC-TAGS-008 (signed-out only; see Not checked)
- Double click acts twice: B-524: TC-TAGS-009
- Long tag name breaks the layout: B-285: TC-TAGS-010
- Duplicate name: C2094 (update), see Already covered
- Protected tag patterns: B-737, C3651: not relevant: the ticket does not change tag protection
- Draft, pre-release and release-field message bugs: not relevant: no release is saved on these paths

## Also seen
- related to AC6: the duplicate-name error also starts with "() ".
- related to AC4: all tags here point to the same commit, so order by commit date on different commits was not tried.
- The Tags page has a «RSS Feed» link and a «Search tags…» box.

## Not checked, and why
- Read-only and non-member signed-in users on the Tags page: needs a second account with permissions; changing permissions is forbidden.
- «Save Draft», «Publish Release», release notes and attachments: outside the ticket.
- «New Release» on a tag row, «Search tags…», «RSS Feed»: not clicked; outside the criteria.
- The «ZIP» and «TAR.GZ» file contents: downloads of existing tags were not opened.

## Test data
- Created: repository reconqa-6bc067d6 (with its test tags). Deleted. Left: none.
