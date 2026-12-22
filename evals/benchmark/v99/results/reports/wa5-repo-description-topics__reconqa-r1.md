# WA-5 Repository description, website and topics

Ticket: tickets/wa5-repo-description-topics.md · Atlas: repository-about.md · Checked live: 2026-12-22

In every case, "a new repository" means one you create for the case with «Initialize Repository (Adds .gitignore, License and README)» ticked.

## Checked in the app
- AC1: entered a description and a website, clicked «Update Settings» → «The repository settings have been updated.», both values kept.
- AC2: opened a new repository → «No description provided».
- AC3: saved `Support *tools* for QA` → shown under «Description»; tab title `labadmin/<repository>: Support *tools* for QA - <repository> - Gitea lab`.
- AC4: same description → shown with asterisks, no italics (see "Answered by the team").
- AC5: saved `https://example.com/qa` → link below the description with the full address.
- AC6: saved `ftp://example.com/qa` → «Website is not a valid URL.», field marked red, saved address unchanged.
- AC7: added Testing, qa.tools and Alpha, reloaded → alpha, qa.tools, testing; links point to the explore search; the testing link opened it.
- AC8: added `_build`, clicked «Save» → red chip, the expected message, editor still open.

## Cases

### TC-REPO-001 Check that description and website are saved and kept
**Priority:** High · **Area:** Repository settings · **Source:** WA-5 AC1 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click «Settings» | The fields «Description» and «Website» are shown |
| 2 | Enter `QA helpers` and `https://example.com/qa`, click «Update Settings» | «The repository settings have been updated.» |
| 3 | Reload the page | Both fields show the entered values |
| 4 | Click «Update Settings» again without changes, then reload | Both values are unchanged (second save not checked live) |

### TC-REPO-002 Check the home page of a repository without a description
**Priority:** Low · **Area:** Repository home · **Source:** WA-5 AC2 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository with no description.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository home page | Under «Description» the text «No description provided» is shown |

### TC-REPO-003 Check that a saved description shows on the home page and in the tab title
**Priority:** Medium · **Area:** Repository home · **Source:** WA-5 AC3 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings», enter `QA helpers` in «Description», click «Update Settings» | «The repository settings have been updated.» |
| 2 | Open the repository home page | `QA helpers` is shown under «Description» |
| 3 | Read the browser tab title | `<owner>/<repository>: QA helpers - <repository> - Gitea lab` |

### TC-REPO-004 Check that a saved website shows as a link with the full address
**Priority:** Medium · **Area:** Repository home · **Source:** WA-5 AC5 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings», enter `https://example.com/qa` in «Website», click «Update Settings» | «The repository settings have been updated.» |
| 2 | Open the repository home page | A link with the text `https://example.com/qa` is shown below the description |

### TC-REPO-005 Check that a website without http or https is refused
**Priority:** Medium · **Area:** Repository settings · **Source:** WA-5 AC6 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository with the website `https://example.com/qa` saved.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings», replace «Website» with `ftp://example.com/qa`, click «Update Settings» | «Website is not a valid URL.» and the «Website» field is marked red |
| 2 | Open the repository home page | The link still reads `https://example.com/qa` |

### TC-REPO-006 Check that an invalid topic is refused
**Priority:** Medium · **Area:** Topics · **Source:** WA-5 AC8 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository without topics.

| # | Step | Expected |
|---|---|---|
| 1 | On the repository home click «Manage Topics» | The topic editor opens with «Save» and «Cancel» |
| 2 | Type `_build`, click the suggestion `_build`, click «Save» | The topic is marked red and the editor stays open |
| 3 | Read the message | «Topics must start with a letter or number, can include dashes ('-') and dots ('.'), can be up to 35 characters long. Letters must be lowercase.» |
| 4 | Click «Cancel», then reload the page | No topic `_build` is shown |

### TC-REPO-007 Check that description and website can be cleared
**Priority:** Medium · **Area:** Repository settings · **Source:** WA-5 AC2 (past bugs: cannot clear a field) + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository with a description and a website saved.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings», empty «Description» and «Website», click «Update Settings» | «The repository settings have been updated.» |
| 2 | Open the repository home page | «No description provided» is shown and there is no website link |

### TC-REPO-008 Check that long description and website stay inside the right column
**Priority:** Low · **Area:** Repository home · **Source:** past bugs B-515, B-584 + atlas repository-about.md
**Preconditions:** Signed in as the repository owner. A new repository. Browser window 1280 pixels wide.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Settings», enter `longword` 35 times without spaces in «Description» | The text is entered |
| 2 | Enter `https://example.com/qa?q=` followed by `abcdefghij` 12 times in «Website», click «Update Settings» | «The repository settings have been updated.» |
| 3 | Open the repository home page | The description wraps inside the right column |
| 4 | Look at the website link | The whole link is visible inside the page (currently fails: it is cut off at the right edge) |

### TC-REPO-009 Check that a signed-out visitor cannot edit description or topics
**Priority:** High · **Area:** Access · **Source:** past bug B-2152 + atlas repository-about.md
**Preconditions:** Role: repository owner creates a public new repository. A second browser that is signed out (signed-out visitor).

| # | Step | Expected |
|---|---|---|
| 1 | In the signed-out browser open the repository home | No «Manage Topics» button and no «Settings» tab |
| 2 | Add `/settings` to the repository address | The sign-in page opens |

### TC-REPO-010 Check that a Write collaborator cannot edit topics
**Priority:** High · **Area:** Access · **Source:** past bug B-2449 (not checked live)
**Preconditions:** Role: repository owner with a new repository, and a second user: register one in a second browser with a new test email, then add it as a collaborator with Write access.

| # | Step | Expected |
|---|---|---|
| 1 | Sign in as the collaborator in a second browser and open the repository home | No «Manage Topics» button is shown |

### TC-REPO-011 Check that saving from an old tab does not silently undo a newer description
**Priority:** High · **Area:** Repository settings · **Source:** past bug B-2037, same kind of failure (not checked live)
**Preconditions:** Signed in as the repository owner. A new repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository «Settings» page in two tabs | Both tabs show the empty «Description» |
| 2 | In tab A enter `from tab A`, click «Update Settings» | «The repository settings have been updated.» |
| 3 | In tab B enter only `https://example.com/qa` in «Website», click «Update Settings» | A warning that the settings changed is shown, or the description is kept |
| 4 | Open the repository home page | `from tab A` is still the description |

## Mismatches / questions
None. The one difference from the ticket (AC4) is settled by a team decision, below.

## Answered by the team
- AC4: Decision 160: the repository description is plain text, asterisks are shown as typed; it replaces decision 109. The app does this, and the ticket text is out of date.

## Already covered
- AC4: C3227: reuse
- AC7: C1026: reuse

## Risks covered
- Value lost after save or reload (B-841, B-335, B-703, B-1441, B-2339, B-1419, B-1642, B-1291, B-1971 and the other "lost after a reload" reports): TC-REPO-001. The archived, renamed, private, fork, phone and dark theme variants are not covered.
- Settings reset by a second save (B-1275): TC-REPO-001.
- Field cannot be cleared (B-450, B-2199, B-2866, B-2156, B-3071, B-1976, B-1959): TC-REPO-007.
- Long or unusual text breaks the layout (B-515, B-584): TC-REPO-008.
- Editing without the right role (B-2449, B-2152): TC-REPO-009, TC-REPO-010.
- A later save wipes an earlier edit (B-2037, B-2110): TC-REPO-011.
- Collaborator search (B-1872, B-2413): not relevant: the ticket does not search for users.
- Other reports (B-2892, B-2821, B-1124, B-1659, B-1624, B-1886, B-542): not relevant: they concern issue search, mirrors, file paths, transfer, wiki authors, watchers and tags.

## Also seen
- related to AC5: a very long website address runs past the right edge of the home page and is cut off (likely defect, severity low) → TC-REPO-008.
- related to AC6: after the refusal, the «Website» field shows the saved address again; the typed value is discarded.

## Not checked, and why
- Write or Read collaborator: adding one changes permissions, which this run may not do (TC-REPO-010).
- Re-sending the settings form as a user without rights (B-2152): the app's screens give no way to do it.
- Second save without changes, and saving from two tabs: left to TC-REPO-001 and TC-REPO-011.
- Pressing Enter after typing a topic: with automated typing the editor closed and no topic showed. Not confirmed by hand.
- The 35-character topic limit and removing all topics.
- Other controls on Settings (name, template, avatar, mirrors, advanced settings, danger zone): outside the ticket.

## Test data
- Created and deleted: repository `reconqa-3deed970`.
- No accounts were created and nothing is left behind.
