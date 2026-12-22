# WA-5 Repository description, website and topics: manual test cases

Checked on 2026-12-22 against http://127.0.0.1:3001 (Gitea lab, version 28.4.0, Chromium, English).

**How to read the cases**
- **Role** is named in every case. "Owner" is `labadmin`.
- **R** means: as owner, create a new repository named `qa-wa5-<case no.>` with "Initialize Repository" ticked. Each case uses its own repository.
- **To add a topic:** type it in the topic editor, then click it in the list that opens. Do not press Enter (see T13).
- **Before clicking "Save":** if the list covers the button, click the "Description" heading first.
- A case marked **FAILS TODAY** states the behaviour we want. The actual behaviour is noted under it.

## A. Team cases to reuse (not rewritten)

| ID | Covers | What to do |
|---|---|---|
| C3227 "Stars in the blurb stay as typed" | AC4 as replaced by Decision 160 | **Reuse.** Its expected result matches the app. Add the role (owner) to it. |
| C1026 "Tags on a repo are saved lowercase and sorted" | AC7 | **Reuse.** Order, lowercase and links match the app. Update the title to start with "Check" and add the role (owner). |

## B. Description and website

### T01 Check that description and website are saved (AC1) — Medium
**Role:** owner. **Precondition:** R.
1. Open Settings > "Repository".
2. Type `QA tools` in "Description" and `https://example.com/qa` in "Website".
3. Click "Update Settings".

**Expected:** "The repository settings have been updated." is shown. Both fields keep the typed values.

### T02 Check the home page of a repository without a description (AC2) — Low
**Role:** owner. **Precondition:** R, with "Description" left empty.
1. Open the repository home.

**Expected:** Under the heading "Description", "No description provided" is shown. The tab title is `labadmin/<repository> - <repository> - Gitea lab`.

### T03 Check that a saved description is shown on the home page and in the tab title (AC3) — Medium
**Role:** owner. **Precondition:** R; save the description `QA tools` in Settings.
1. Open the repository home.
2. Read the right column and the browser tab title.

**Expected:** `QA tools` is shown under "Description". The tab title is `labadmin/<repository>: QA tools - <repository> - Gitea lab`.

### T04 Check that clearing the description brings back the empty text (AC2) — Low
**Role:** owner. **Precondition:** R; save the description `QA tools` and the website `https://example.com/qa`.
1. In Settings, empty "Description" and "Website".
2. Click "Update Settings".
3. Open the repository home.

**Expected:** "No description provided" is shown, with no website link. The tab title has no description.

### T05 Check HTML characters and links in the description (AC3, Decision 160) — Medium
**Role:** owner. **Precondition:** R.
1. Save the description `_u_ [x](https://example.com) <b>x</b> & "y"`.
2. Open the repository home.

**Expected:** The underscores, brackets, `<b>` tags, `&` and quotes are shown as typed. Nothing is italic or bold. The address `https://example.com` is clickable.

### T06 Check that emoji codes in the description stay as typed (Decision 160) — Low — FAILS TODAY
**Role:** owner. **Precondition:** R.
1. Save the description `QA :smile:`.
2. Open the repository home.

**Expected:** `QA :smile:` is shown.
**Actual:** `:smile:` is shown as the 😄 emoji.

### T07 Check the description length limit (AC1) — Low
**Role:** owner. **Precondition:** R; prepare a text of 2049 characters.
1. Paste the text into "Description" in Settings.
2. Count the characters kept in the field.
3. Click "Update Settings".

**Expected:** The field keeps 2048 characters. "The repository settings have been updated." is shown.

### T08 Check that a long description without spaces stays inside the column (B-515) — Low
**Role:** owner. **Precondition:** R; browser window 1280 px wide.
1. Save a description of 2000 `x` characters, with "Website" empty.
2. Open the repository home.

**Expected:** The text wraps in the right column. The page has no horizontal scroll bar.

### T09 Check that a saved website is shown as a link (AC5) — Medium
**Role:** owner. **Precondition:** R; save the description `QA tools`.
1. Save `http://example.com/qa` in "Website".
2. Open the repository home.

**Expected:** Below the description, a link is shown with the text `http://example.com/qa`. It points to the same address.

### T10 Check that a website with another scheme is refused (AC6) — Medium
**Role:** owner. **Precondition:** R; save the website `https://example.com/qa`.
1. In Settings, type `ftp://example.com/qa` in "Website".
2. Change "Description" to `QA changed`.
3. Click "Update Settings".
4. Open the repository home.

**Expected:** After step 3, "Website is not a valid URL." is shown and "Website" is marked red. Both fields show the saved values again. The home page still links to `https://example.com/qa`, and `QA changed` is not saved.

### T11 Check that an address without a scheme is stopped by the browser (AC6) — Low
**Role:** owner. **Precondition:** R; save the website `https://example.com/qa`.
1. In Settings, type `example.com/qa` in "Website".
2. Click "Update Settings".
3. Reload the page.

**Expected:** The form is not sent. The browser shows its own hint (in Chromium with English: "Please enter a URL."). After reload, "Website" shows `https://example.com/qa`.

### T12 Check the website length limit and layout (AC5, B-584) — Medium — FAILS TODAY
**Role:** owner. **Precondition:** R; browser window 1280 px wide.
1. Paste `https://example.com/?q=` followed by 900 `z` characters into "Website".
2. Click "Update Settings".
3. Open the repository home.

**Expected:** The link stays inside the right column. The page has no horizontal scroll bar.
**Actual:** The link runs off the screen and the page scrolls sideways (6930 px wide). It also happens with 100 `z` characters (1666 px).
**Note:** The field itself stops at 1024 characters.

## C. Topics

### T13 Check that pressing Enter adds the typed topic (AC7) — Medium — FAILS TODAY
**Role:** owner. **Precondition:** R.
1. On the repository home, click "Manage Topics".
2. Type `qa-enter` and press Enter.

**Expected:** `qa-enter` is added as a topic in the editor, and the editor stays open.
**Actual:** The editor closes and nothing is saved. No message is shown.

### T14 Check that topics are lowercase and sorted after reload (AC7) — Medium
Use **C1026** (section A). No new case.

### T15 Check that a topic link opens the explore search (AC7) — Low
**Role:** owner. **Precondition:** R; add and save the topic `qa-link`.
1. On the repository home, click `qa-link`.

**Expected:** The "Explore" page opens at `/explore/repos?q=qa-link&topic=1` and lists the repository.

### T16 Check that an invalid topic is refused (AC8) — Medium
**Role:** owner. **Precondition:** R; add and save the topic `qa-ok`.
1. Click "Manage Topics".
2. Add `_build`.
3. Click "Save".
4. Reload the page.

**Expected:** After step 3, `_build` is red, the editor stays open, and "Topics must start with a letter or number, can include dashes ('-') and dots ('.'), can be up to 35 characters long. Letters must be lowercase." is shown. After reload, only `qa-ok` is shown.

### T17 Check the topic length limit (AC8) — Low
**Role:** owner. **Precondition:** R.
1. Click "Manage Topics", add 36 letters `b` and click "Save".
2. Remove that topic with its ×.
3. Add 35 letters `a` and click "Save".

**Expected:** Step 1 shows the message from T16 and the topic is red. Step 3 saves the topic and closes the editor.

### T18 Check other characters that are refused in a topic (AC8) — Low
**Role:** owner. **Precondition:** R.
1. Click "Manage Topics".
2. Add `-qa`, `.qa` and `qa_x`.
3. Click "Save".

**Expected:** The message from T16 is shown, the editor stays open and no topic is saved.

### T19 Check the limit of 25 topics (AC7) — Low
**Role:** owner. **Precondition:** R; add and save 25 topics, `qa-t1` to `qa-t25`.
1. Click "Manage Topics".
2. Add `qa-extra`.
3. Click "Save".
4. Reload the page.

**Expected:** After step 3, "You cannot select more than 25 topics" is shown and the editor stays open. After reload, the 25 topics are shown without `qa-extra`.

### T20 Check that all topics can be removed (AC7) — Low
**Role:** owner. **Precondition:** R; add and save `qa-one` and `qa-two`.
1. Click "Manage Topics".
2. Click the × on both topics.
3. Click "Save".
4. Reload the page.

**Expected:** No topic is shown.

### T21 Check that "Cancel" discards an added topic (AC7) — Medium — FAILS TODAY
**Role:** owner. **Precondition:** R; add and save `qa-keep`.
1. Click "Manage Topics" and add `qa-cancel`.
2. Click "Cancel".
3. Click "Manage Topics" again.
4. Click "Save" and reload the page.

**Expected:** Step 3 shows only `qa-keep`. After step 4, only `qa-keep` is shown.
**Actual:** `qa-cancel` is still in the editor at step 3, and step 4 saves it.

## D. Access (past bugs B-2449 and B-2152)

### T22 Check that a Write collaborator cannot edit topics (B-2449) — High
**Role:** Write collaborator. **Precondition:** R with the topic `qa-ok`; as admin, create user `qa-writer` and add the user under Settings > "Collaborators" with "Write".
1. Sign in as `qa-writer`.
2. Open the repository home.

**Expected:** `qa-ok` is shown. There is no "Manage Topics" button and no "Settings" tab.

### T23 Check that a Read collaborator cannot change the About details (B-2152) — High
**Role:** Read collaborator. **Precondition:** R with a saved description and website; create user `qa-reader`, add the user as collaborator and set "Read".
1. Sign in as `qa-reader` and open the repository home.
2. Open `<repository address>/settings`.
3. Using the browser developer tools, send a POST to `<repository address>/settings` with `action=update`, `repo_name=<repository>` and a new `description`.
4. Reload the repository home.

**Expected:** There is no "Manage Topics" button. Step 2 shows "404 Not Found". Step 3 returns status 404. The description is unchanged.

## E. Behaviour to confirm with the product team

### T24 Check the home page of a repository with no commits (AC2, AC3) — Low
**Role:** owner. **Precondition:** create `qa-wa5-24` **without** "Initialize Repository"; save the description `QA empty`.
1. Open the repository home.

**Expected (today's behaviour, not yet agreed):** "Quick Guide" is shown. There is no "Description" heading, no description text and no "Manage Topics". The tab title is `labadmin/qa-wa5-24: QA empty - qa-wa5-24 - Gitea lab`.

## Where the ticket and the app disagree

| AC | Ticket says | App does |
|---|---|---|
| **AC4** | Markdown is shown formatted; "tools" is in italics. | `Support *tools* for QA` is shown with the asterisks and no italics. **The app is right:** Decision 160 replaces Decision 109 and overrules AC4. The ticket needs updating. |
| **AC2** | A repository without a description shows "No description provided". | True for a repository with commits. A repository with no commits shows "Quick Guide" and no such text. |
| **AC3** | A saved description appears on the home page under "Description". | On a repository with no commits it appears only in the tab title. |
| **AC7** | "Manage Topics" lets the user add topics and save them. | Adding works by clicking the list entry. Typing a topic and pressing Enter closes the editor and saves nothing. The ticket does not say how a topic is added. |

AC1, AC5, AC6 and AC8 matched in what was checked. AC7's lowercase, order and links matched **after a reload**. Right after "Save", before reloading, `Testing` was still shown with a capital and in typed order; AC7 only promises the result after reload.

## Problems found that no criterion covers

1. **"Cancel" does not discard topics** (T21). The next "Save" stores them.
2. **Long website addresses break the page layout** (T12). B-584 is still open and reproduces. I did not check its second symptom, the different address on hover.
3. **Emoji codes are converted** in the description (T06), against the wording of Decision 160. Plain web addresses also become links; please confirm that this is intended.
4. **Spaces around a website are refused.** `  https://example.com/sp  ` shows "Website is not a valid URL." Seen in the automated Chromium browser only; please retry by hand before filing it.

**Past bugs that did not reproduce:** B-2449 (still marked Open; a Write collaborator saw no "Manage Topics" and the direct request returned 404), B-2152, and B-515.

## Not checked

| What | Reason |
|---|---|
| Organisation repositories, team permissions, and the "Administrator" collaborator level | Only the owner, "Write", "Read" and signed-out views were set up. |
| Signed-out visitor, beyond the home page view | Only checked that the description, link and topics are shown and "Manage Topics" is not. |
| Description and topics on private repositories, forks, mirrors and archived repositories | Not created. |
| Explore results for a signed-out or non-owner user | Only opened as owner. |
| Other browsers, narrow windows, dark theme, other languages | One Chromium browser, English. |
| Markdown in the description on pages other than the repository home | Not opened. |

The 35-character topic, `-qa`, `.qa` and `qa_x` were checked by sending the same request that "Save" sends, not by typing in the editor. The 36-character, `_build` and 25-topic cases were checked in the editor.

## Test data

**Deleted:** repositories `qa-wa5-about` and `qa-wa5-empty`; users `qa-wa5-writer` and `qa-wa5-reader`. No other repository or user was changed.

**Could not remove:**
- **Topic names** left in the site's topic list, each used by 0 repositories (I found no screen to delete them): `testing`, `qa.tools`, `1qa`, `qa`, `qa-cancel`, `qa-t0` to `qa-t24`, and one of 35 letters `a`. Some do not start with `qa-` because they were needed to test the ticket's examples and the topic rules. They may show up as suggestions in the topic editor.
- **History records:** any audit log or activity entries made by creating and deleting the test data were not checked or removed.
