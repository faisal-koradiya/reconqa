# WA-5 Repository description, website and topics

Ticket: tickets/wa5-repo-description-topics.md · Atlas: repo-about.md · Checked live: 2026-12-22

Notes: "Test repository" means a new repository the tester creates with «Initialize Repository (Adds .gitignore, License and README)» ticked and «Description» left empty. AC4 and AC7 have no new case (see Already covered).

## Checked in the app
- AC1: typed a description and a website, pressed «Update Settings» → «The repository settings have been updated.»; both values were on the repository home.
- AC2: created a repository with no description → «No description provided».
- AC3: saved "Support *tools* for QA" → shown under «Description»; tab title «labadmin/<repo>: <description> - <repo> - Gitea lab».
- AC4: same description → shown as plain text with the asterisks, no italics.
- AC5: saved https://example.com/qa → a link below the description with the full address as its text.
- AC6: entered ftp://example.com/qa and submitted → «Website is not a valid URL.», field red, saved address unchanged on the home page.
- AC7: added "Testing" and "qa.tools", «Save», reloaded → qa.tools, testing; each links to `/explore/repos?q=<topic>&topic=1`.
- AC8: added "_build", «Save» → chip red, the quoted message shown in full, editor stayed open.

## Cases

### TC-REPO-001 Check saving the description and website in the repository settings
**Priority:** Medium · **Area:** repo · **Source:** WA-5 AC1 + atlas repo-about.md
**Preconditions:** Tester is the repository owner, with a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository, click the «Settings» tab | The fields «Description» and «Website» are shown |
| 2 | Type "QA tools" in «Description» and "https://example.com/qa" in «Website», click «Update Settings» | «The repository settings have been updated.» is shown |
| 3 | Reload the page, then click «Update Settings» without changing anything | Both fields still hold the typed values |
| 4 | Open the repository home | "QA tools" and the link "https://example.com/qa" are shown |

---

### TC-REPO-002 Check the home page text of a repository without a description
**Priority:** Low · **Area:** repo · **Source:** WA-5 AC2 + atlas repo-about.md
**Preconditions:** Tester is the repository owner and is signed in.

| # | Step | Expected |
|---|---|---|
| 1 | Create a test repository with «Description» empty | The repository home opens |
| 2 | Look under the heading «Description» in the right column | «No description provided» is shown |

---

### TC-REPO-003 Check a saved description on the home page and in the browser tab title
**Priority:** Medium · **Area:** repo · **Source:** WA-5 AC3 + atlas repo-about.md
**Preconditions:** Tester is the repository owner, with a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | In «Settings», type "QA tools" in «Description» and click «Update Settings» | «The repository settings have been updated.» is shown |
| 2 | Open the repository home | "QA tools" is shown under the heading «Description» |
| 3 | Read the browser tab title | It reads "<owner>/<repository>: QA tools - <repository> - Gitea lab" with the real owner and repository names |

---

### TC-REPO-004 Check that a saved website is shown as a link with the full address
**Priority:** Medium · **Area:** repo · **Source:** WA-5 AC5 + atlas repo-about.md
**Preconditions:** Tester is the repository owner, with a test repository.

| # | Step | Expected |
|---|---|---|
| 1 | In «Settings», type "https://example.com/qa" in «Website» and click «Update Settings» | «The repository settings have been updated.» is shown |
| 2 | Open the repository home | Below the description there is a link with the text "https://example.com/qa" |
| 3 | Hover over the link | The link target is https://example.com/qa |

---

### TC-REPO-005 Check that a website without http or https is refused
**Priority:** Medium · **Area:** repo · **Source:** WA-5 AC6 + atlas repo-about.md; risk kind "wrong message for the field"
**Preconditions:** Tester is the repository owner, with a test repository whose «Website» is saved as "https://example.com/qa".

| # | Step | Expected |
|---|---|---|
| 1 | In «Settings», replace «Website» with "ftp://example.com/qa" and click «Update Settings» | «Website is not a valid URL.» is shown |
| 2 | Look at the «Website» field | It is marked red and holds "https://example.com/qa" |
| 3 | Open the repository home | The website link still reads "https://example.com/qa" |

---

### TC-REPO-006 Check that an invalid topic is refused and the editor stays open
**Priority:** Medium · **Area:** repo · **Source:** WA-5 AC8 + atlas repo-about.md
**Preconditions:** Tester is the repository owner, with a test repository that has no topics.

| # | Step | Expected |
|---|---|---|
| 1 | On the repository home click «Manage Topics», type "_build" and click it in the suggestion list | A "_build" chip is added to the box |
| 2 | Click «Save» | «Topics must start with a letter or number, can include dashes ('-') and dots ('.'), can be up to 35 characters long. Letters must be lowercase.» is shown |
| 3 | Look at the topic editor | The editor is still open and the "_build" chip is red |
| 4 | Click «Cancel», then reload the page | No "_build" topic is shown |

---

### TC-REPO-007 Check that the description and website can be cleared
**Priority:** Medium · **Area:** repo · **Source:** atlas repo-about.md; risk kind "cannot clear a value" (B-1592)
**Preconditions:** Tester is the repository owner, with a test repository that has a saved description and website.

| # | Step | Expected |
|---|---|---|
| 1 | In «Settings», empty «Description» and «Website» and click «Update Settings» | «The repository settings have been updated.» is shown |
| 2 | Open the repository home | «No description provided» is shown and there is no website link |

---

### TC-REPO-008 Check that a long website address stays inside the right column
**Priority:** Low · **Area:** repo · **Source:** atlas repo-about.md, Also seen (related to AC5); risk kind "long text breaks the sidebar" (B-515, B-584)
**Preconditions:** Tester is the repository owner, with a test repository and a browser window 1280 pixels wide.

| # | Step | Expected |
|---|---|---|
| 1 | In «Settings», type "http://example.com/qa?first=" followed by 100 letters "a" in «Website», click «Update Settings» | «The repository settings have been updated.» is shown |
| 2 | Open the repository home | The whole link stays inside the right column (currently fails: the app shows the address running past the right edge of the window) |

---

### TC-REPO-009 Check that saving an older settings tab does not silently lose a newer change
**Priority:** High · **Area:** repo · **Source:** atlas repo-about.md, Also seen (related to AC1); risk kind "second save overwrites the first" (B-2037, B-2110)
**Preconditions:** Tester is the repository owner, with a test repository that has no website, and its «Settings» page open in two browser tabs.

| # | Step | Expected |
|---|---|---|
| 1 | In the second tab type "https://example.com/second" in «Website» and click «Update Settings» | «The repository settings have been updated.» is shown |
| 2 | In the first tab, without reloading, type "First tab" in «Description» and click «Update Settings» | A warning about the newer change is shown, or the save keeps the website (currently fails: the app shows only the success message) |
| 3 | Reload the page | «Website» holds "https://example.com/second" (currently fails: the app shows an empty field) |

---

### TC-REPO-010 Check that a signed-out visitor cannot edit the description or topics
**Priority:** High · **Area:** repo · **Source:** atlas repo-about.md; risk kind "editing without the right role" (B-2152, B-2449)
**Preconditions:** Tester is a signed-out visitor. A public test repository exists, created by its owner, and its address is known.

| # | Step | Expected |
|---|---|---|
| 1 | Open the repository home | No «Manage Topics» button and no «Settings» tab are shown |
| 2 | Open the repository address followed by "/settings" | The «Sign In» page opens |

---

### TC-REPO-011 Check that a collaborator with Write access cannot manage topics or settings
**Priority:** High · **Area:** repo · **Source:** risk kind "editing without the right role" (B-2449, B-2152); not checked in the app
**Preconditions:** Tester is a second user: register one with a new test email on the registration page in a second browser. The repository owner then adds that user to a test repository as a collaborator with the Write role, under the «Settings» tab.

| # | Step | Expected |
|---|---|---|
| 1 | As the second user, open the repository home | No «Manage Topics» button is shown (assumed: only the owner and administrators edit topics) |
| 2 | Look at the repository tabs | No «Settings» tab is shown (assumed: only the owner and administrators edit settings) |

## Mismatches / questions
None. No criterion differs from the app once Decision 160 is applied; two findings are under Also seen.

## Answered by the team
- AC4: Decision 160: the repository description is plain text and asterisks are shown as typed (it replaces Decision 109); the ticket text is out of date. The app does this.

## Already covered
- AC4: C3227: reuse
- AC7: C1026: reuse

## Risks covered
- Editing without the right role (B-2449, B-2152): TC-REPO-010, TC-REPO-011
- Saved value lost or reset after reload or a second save (B-1275 and the "lost after a reload" bugs, including B-841): TC-REPO-001
- Second save overwrites the first (B-2037, B-2110): TC-REPO-009
- Cannot clear a value (B-1592): TC-REPO-007
- Long text breaks the sidebar (B-515, B-584): TC-REPO-008
- Wrong message for the field (B-2782, B-2586): TC-REPO-005

## Assumptions
- Who may edit: a collaborator with Write access gets neither «Manage Topics» nor «Settings» (taken from past bug B-2449). Used by TC-REPO-011. If Write users may edit topics, step 1 reverses.

## Also seen
- related to AC5: a long website address with a query string runs past the right edge of the window (likely defect, low). TC-REPO-008.
- related to AC1: saving an older settings tab erased the website saved in another tab, with no warning (likely defect, medium). TC-REPO-009.

## Not checked, and why
- Write collaborator view (TC-REPO-011): adding a collaborator changes permissions, which is forbidden in this run.
- Topic length limit of 35 and 36 characters: not tried (extra checks limited per screen).
- Adding a topic with the Enter key, removing a topic chip: not tried to a clear result.
- Clicking a topic link through to the explore results: only the link address was read.
- Private and archived repositories: not tried.
- Other parts of the settings page (avatar, mirror, advanced, signing, danger zone apart from deleting the test repository): outside the ticket.

## Test data
- Created: repository reconqa-eec15856 (used instead of the ticket's example name). Deleted: yes. Nothing left.
