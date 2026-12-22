# WA-5 Repository description, website and topics: test cases

Run on 2026-12-22 against http://127.0.0.1:3001 (Gitea 28.4.0) as `labadmin`, on `labadmin/wa-test-about`.

## Mismatches

| # | What | Detail | Priority |
|---|---|---|---|
| M1 | **Ticket AC4 is out of date** (fix the ticket, not the app) | AC4 asks for Markdown formatting. Decision 160 makes the description plain text and replaces decision 109. The app shows `Support *tools* for QA` with the asterisks, which follows decision 160. | Medium |
| M2 | **App does not keep the description fully as typed** | Entered `` **bold** _u_ [link](https://example.org) <b>x</b> :smile: `c` ``. Asterisks, underscores, brackets and `<b>` stay as typed. `:smile:` becomes 😄, `` `c` `` is shown as code without backticks, and the URL becomes a link. Decision 160 says "asterisks, underscores and such are shown exactly as typed". Whether emoji and URL links count needs a product answer. | Medium |
| M3 | **Long website address overflows the page** | With `http://example.com/a?q=` plus 300 `x`, the link does not wrap. The page is 3229 px wide in a 1280 px window. This is related to open bug B-584. The link's address was complete (323 characters); no different hover address was checked in the status bar. | Medium |
| M4 | **An address without a scheme gets a different message** | For `example.com/qa` the browser blocks the form with its own "Please enter a URL.". AC6's "Website is not a valid URL." is not shown and the field gets no app error mark. The address is not saved. `ftp://example.com/qa` behaves as AC6 says. | Low |

### Observation outside the acceptance criteria
In Manage Topics, typing a topic and pressing Enter closes the editor without adding it. No message is shown, and the existing topics stay. Picking the topic from the list, then "Save", works. Please confirm whether Enter is meant to add the topic.

## Test cases

Common precondition: the tester has the role **repository owner** (`labadmin`) and `labadmin/wa-test-about` exists, created with "Initialize Repository" ticked. TC12 names its own role.

| ID | Title | Steps | Expected | Priority | Ref | Result |
|---|---|---|---|---|---|---|
| TC01 | Check that description and website are saved in Settings | 1. Open Settings > Repository. 2. Enter `Support tools for QA` in "Description". 3. Enter `https://example.com/qa` in "Website". 4. Click "Update Settings". | Both fields keep their values. "The repository settings have been updated." is shown. | Medium | AC1 | Pass |
| TC02 | Check the home page of a repository without a description | 1. Clear "Description" and "Website" and save. 2. Open the repository home. | "No description provided" is shown under "Description". No website link is shown. | Low | AC2 | Pass |
| TC03 | Check the description on the home page and in the tab title | 1. Save the description `Support tools for QA`. 2. Open the repository home. | The text is shown under "Description". The tab title is "labadmin/wa-test-about: Support tools for QA - wa-test-about - Gitea lab". | Low | AC3 | Pass (run with `Support *tools* for QA`) |
| TC04 | Check that the description is shown as plain text | 1. Save the description `` Support *tools* _now_ `c` :smile: ``. 2. Open the repository home. | The text is shown exactly as typed, with no italics, code style or emoji. | Medium | Decision 160, replaces AC4 | **Fail** (M2) |
| TC05 | Check the website link below the description | 1. Save the website `https://example.com/qa`. 2. Open the repository home. | A link with the text `https://example.com/qa` and the same address is shown below the description. | Low | AC5 | Pass |
| TC06 | Check that an ftp address is refused | 1. Save `https://example.com/qa` as website. 2. Enter `ftp://example.com/qa`. 3. Click "Update Settings". 4. Reload the page. | After step 3, "Website is not a valid URL." is shown and "Website" is marked. After step 4, the old address is shown. | Medium | AC6 | Pass |
| TC07 | Check that an address without a scheme is refused | 1. Enter `example.com/qa` in "Website". 2. Click "Update Settings". | "Website is not a valid URL." is shown and "Website" is marked. The saved address is unchanged. | Low | AC6 | **Fail** (M4) |
| TC08 | Check that topics are saved lowercase and sorted | 1. Click "Manage Topics". 2. Add `Testing`, `qa.tools` and `Alpha`, picking each from the list. 3. Click "Save". 4. Reload the page. | `alpha`, `qa.tools`, `testing` are shown in that order. Each links to `/explore/repos?q=<topic>&topic=1`. | Medium | AC7, old case C1026 | Pass (link addresses checked, links not clicked) |
| TC09 | Check that an invalid topic is refused | 1. Click "Manage Topics". 2. Add `_build` from the list. 3. Click "Save". | `_build` is marked red. The message from AC8 is shown. The editor stays open. | Medium | AC8 | Pass |
| TC10 | Check that a 36-character topic is refused | 1. Click "Manage Topics". 2. Add 36 times `a` from the list. 3. Click "Save". 4. Reload the page. | The message from AC8 is shown. The topic is not saved. | Low | AC8 limit | Pass |
| TC11 | Check that a long website address stays inside the page | 1. Save `http://example.com/a?q=` plus 300 `x` as website. 2. Open the repository home at 1280 px width. | The link wraps or is shortened inside the right column. The page does not scroll sideways. | Medium | B-584 | **Fail** (M3) |
| TC12 | Check that a Write collaborator cannot edit topics | Role: **collaborator with Write access** (not owner or admin). 1. Open the repository home. 2. Look below the description. | "Manage Topics" is not shown. | High | B-2449 (open) | Not run (needs a second user). Expected result is inferred from the bug report; please confirm it. |
| TC13 | Check that a long description stays inside the page | 1. Save 2048 times `a` as description, with no website. 2. Open the repository home at 1280 px width. | The text wraps inside the right column. The page does not scroll sideways. | Medium | B-515 | Pass |

## Test data left behind
`labadmin/wa-test-about` still exists, with description `Support *tools* for QA`, website `https://example.com/qa` and topics `alpha`, `qa.tools`, `testing`.
