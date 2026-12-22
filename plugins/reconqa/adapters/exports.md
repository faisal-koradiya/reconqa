# Getting your team's material out of common tools

Menus move between versions: look for the word in **bold**. Everything here only reads. If you are not allowed to
export, ask your lead; say it stays in the project folder and that names and emails are left out or masked.

## Test cases (CSV)
- **Excel / LibreOffice:** File → **Save as** → CSV (UTF-8). One sheet per file. The first row must be the column names.
- **Google Sheets:** File → **Download** → Comma-separated values (.csv).
- **TestRail:** open the project's test cases → **Export** icon → **Export to CSV**; tick ID, Title, Section, Steps, Expected Result, Priority.
- **Xray:** search for the tests in Jira → **Export** → CSV; the step columns need Xray's own test case export.
- **Zephyr:** open the test case library → select all → **Export** → CSV (from an Excel export: open it, save as CSV).
- **Azure DevOps:** Test Plans → the suite → **Export test cases to CSV**.
- **Word or PDF:** not read directly. Copy the case table into a spreadsheet, then save as CSV.

Column names it knows: ID (or Key), Title (or Summary, Name), Steps (or Action), Expected Result, Section (or
Component, Folder), Priority. Rename yours in the first row if they differ. Semicolon and tab files work too.

## Past bugs (CSV)
- **Jira:** search for the bugs, for example `type = Bug AND created >= -52w` → **Export** → CSV.
- **GitHub Issues:** see "Reading a ticket" in `tracker/github-issues.md` for one command.
- **Azure DevOps:** Boards → **Queries** → a query for bugs → **Export to CSV**.
- **GitLab:** project → Issues, filter by the bug label → **Export as CSV** (it arrives by email).
- **A spreadsheet:** as above. Columns: ID, Title, Description, Component, Severity, Created, and where it was found.

6 to 12 months is enough. A title and an ID already help; descriptions help more.

## Decisions (Markdown, text or CSV)
Meeting notes, a decisions page, answers from the product owner. Copy the text into `decisions.md`, oldest first, one
line per decision: `- Decision 12 (2026-05-03): Folders have no upper size. Replaces decision 3.`
Words like "Replaces decision 3" matter: ReconQA then knows the old one no longer counts.

## Review comments on test cases (text)
What your lead keeps correcting. Copy the comments into `review-notes.md`, one per line. No names needed.
