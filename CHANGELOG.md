# Changelog

All notable changes to ReconQA. Versions follow semver.

## [1.0.1] - not released yet

### Added
- **[See every command](docs/COMMANDS.md):** eight short clips and a picture for most of the others, all from real runs on the practice shop.
- **[Checks before this release](evals/release-checks/1.0.1.md):** five exercises, what they found, and what went wrong in ReconQA. The practice app of the first one is included.
- How to update, how to install straight from GitHub in two lines, and [how to help](CONTRIBUTING.md).

### Changed
- **`/reconqa:break` no longer skips values without telling you.** The report has a new "Coverage" table: for every field, which values of the
  fixed list were tried, and which were not and why. A script refuses a report with a gap. Before, a run could stop when "the area looks robust".
  This takes longer and costs more: on one form 19 minutes and $3.51 instead of 3 minutes and $0.96.
- `/reconqa:break` starts with the odd things that `/reconqa:explore` already saw on that screen, and tries them again.
- After a strange value was saved, it opens and saves that record again and loads the lists that show it.
- New value on the list: a text of only an invisible character, which looks empty.
- **Nothing gets lost between a check and its report.** Three reviews looked for ways a real problem could disappear without a word. The scripts now refuse:
  - test cases in which a criterion of the ticket is neither checked nor explained, or has no case; "skipped" and "no time" as a reason; findings of the second
    look that are not listed;
  - a run report that leaves out a case, passes a step whose exact text was not seen, or says nothing about other odd things that were noticed;
  - a bug draft whose screenshot doesn't exist, or that nobody could reproduce;
  - an atlas page without its new part "Looks wrong". `/reconqa:explore` now names what looks broken first.
- Criteria are found however the ticket is written: numbered, bullets, `AC1:` lines, a bold heading. A ticket without any gets a numbered list you can check.
- Running `write-cases` again for the same ticket updates the file and keeps what you changed or added.
- `/reconqa:verify` tries a suspected problem a second time, with other data, before it says "not reproduced", and reads pasted lines without bullets one by one.
- `/reconqa:reconcile` shows where each confirmed text was seen, so the same words on another screen can't confirm a case by accident.
- `/reconqa:test-summary` also lists passed cases that need a look and odd things noticed during runs, and never overwrites a summary you edited.
- Old test cases are no longer cut after 600 characters.
- A difference found now always gets its own test case, also when an old case covers the same criterion.
- `/reconqa:run-cases` repeats an action once after a server error, so the report says whether it happens every time. The summary names cases that failed and then passed
  on the same version.
- `/reconqa:test-summary` puts the most important problems first, also those seen while the cases were written and never run again. Questions say what the app shows. The order
  also works when tickets use different priority names, and the page no longer points to rows of files a manager doesn't have.
- **`/reconqa:test-summary` shows more of what was found.** It now also has the problems found by `/reconqa:break` and `/reconqa:verify`, failed cases that were later
  deleted from their file, older bugs that are still open, cases in subfolders, and everything beyond the first 20 points. Results typed by hand ("Failed") count.
  The page is easier to scan: the numbers in one small table, each line starts with what is wrong, grouped by importance, and one problem seen by two cases is one line.
- `/reconqa:break` on an API is faster and cheaper: the API helper makes the very long texts itself.
- **One problem no longer hides the next one.** `/reconqa:write-cases` gives every difference its own case, with the exact data that shows it, and a script refuses a case
  with two. `/reconqa:run-cases` carries on after a failed step when the next steps can still be done. A step that was known to fail and now looks right passes only
  after a second try with the data that showed the problem.
- `/reconqa:test-summary` says plainly when no case has been run yet, and puts a failed case first when its bug report is Critical.
- `/reconqa:break` uses every harmless action twice on a record that was saved with an extreme value: some values break only the second time. It leaves out actions that
  reach other people (invite, share, send) and copies it couldn't clean up.
- A run never goes on to a step that deletes, sends or confirms when the step before showed the wrong record, person or number.
- When a break test and a test case find the same problem, the manager's page can show it as one line.
- Standard inputs (`000123`, `null`, …) that may not be saved on your server can be listed with the reason. Before, the script insisted on them.
- Test records with an odd name (`0`, `null`, an invisible character) are made so that ReconQA can delete them again.

### Fixed
- **A step could pass although the app showed another message,** when the expected text had a word like "not" in it. The text is now compared there too.
- A run report keeps every failed step in its CSV, not only the first, and is refused when it holds something like a token.
- Setup now keeps the screenshots of failed steps and bugs out of git, not only those of the atlas. `/reconqa:doctor` warns in existing projects.
- A break report whose screenshot isn't in the project is refused, like run reports and bug drafts already were.
- The safety check also sees changes to ReconQA's settings after a `cd .reconqa`.
- `/reconqa:verify` counted the title above a list ("Suspected problems on the sign-up page") as a problem of its own.
- `/reconqa:reconcile` named the wrong screen for a text that only the "Rules" part of an atlas page mentions.
- Reports no longer say "the app has no login" when ReconQA started already signed in.
- **A step row with an extra column, or a `|` in its text, lost its expected result** in the checks and the CSV. It is reported now.
- A screen called "Notes" was ignored, so correct cases for it were refused.
- Decision lists: a line that starts with a date or a number keeps its text and date.
- Excel's plain "CSV" format turned accents into `�`. Such a file is refused with the way to save it; Excel's Unicode format is read.
- `/reconqa:kb compare` counted every step as a case when the export repeats the ID on each row. Rows with a comma too many are named.
- The safety gate blocked commands that only contained the word "environment", and let some spellings of `curl` and `gh` writes through.
- Several commands at once no longer lose entries of the list of created test data.
- Blocked cases no longer hide an earlier pass or fail in the test summary, and the newest of two runs on one day counts.

## [1.0.0] - 2026-12-24

Easier to start, easier to share.

### Added
- **A first try with a real app.** `examples/first-try` is a tiny made-up plant shop that starts together with Claude Code, and one
  ticket with three mistakes. You can watch ReconQA find them in a browser window.
- **"Ask your team" page.** When the ticket and the app disagree, `write-cases` also makes one web page to pass on: both
  sides next to each other, a screenshot where there is one, the question and a place to answer. "Copy the answers" gives
  text to paste after `/reconqa:kb answer`. It is one local file: nothing is sent, and it loads nothing from the internet. It can hold
  screenshots, so setup keeps it out of Git; look through it before you pass it on.
- **Every test case file starts with a summary:** questions for the team with both sides, likely bugs, old cases to update, and
  what to do next. A script counts it from the file, so it costs nothing and can't invent anything.
- **A second look on every ticket.** After its own check, `write-cases` tries the edges of each criterion (empty, longest, zeros, the last item,
  before and after a reload), and then a second AI tester checks the ticket on its own, without being told what the first one found. Every difference
  between the two is tried again. It costs more; `--quick` leaves it out.
- **`/reconqa:connect <tool>`** for teams that don't use GitHub, Jira or TestRail: says whether the tool's maker has a connector, which way is
  safest, and guides the setup. No connector? It describes the tool's API in a small file, and ReconQA's own read-only helper does the rest. The
  safety gate blocks every tool of a connected server that isn't on its list. The key goes only to the address you approved when you connected it, even if the
  project file changes later.
- **`/reconqa:missed-bug`**: a bug reached your customers? It finds out from your own files why testing missed it, writes the test case that would have
  caught it, and adds a risk so later tickets are checked for the same kind of bug.
- **`/reconqa:test-summary`**: one page for your manager: what was tested, what failed, open bugs and questions, and what was not tested. A script counts it, and it
  gives no verdict.
- **It acts more like a user.** Each action is done twice and again after its panel was closed and reopened, text is typed key by key and sent with Enter, and controls are tried with the keyboard.
- **Standard inputs in every text field** (only spaces, `000123`, `1.50`, `true`, `null`, special characters …), new and edited, and each saved value is used again where the ticket needs it (search, filter, list). The check refuses a result without them.
- **Two people on the same record:** ReconQA tries what happens when two users edit the same thing, one after the other.
- **[Hands-on guide](docs/HANDS-ON.md):** from a ticket to a bug report in 8 steps, with a picture of every answer.
- **It proves wrong saved values.** ReconQA reads the exact value back, also from the server's answer when no screen shows it, and knows the browser's
  time zone. On a test app this needs no question any more (login headers still do). The same goes for uploading files it made itself.
- A frozen page no longer blocks a run for hours: `/reconqa:doctor` checks for a time limit on browser steps (2 minutes suggested), ReconQA clicks a field before it types, and when a browser stops answering it reports what was checked and what was not.

### Changed
- `/reconqa:setup` asks one question at a time instead of all in one message.
- `/reconqa:kb import` is now `/reconqa:kb compare`, because it compares and doesn't add anything to the history. The old
  name still works.

### Fixed
- **CSV export: the rows of the "Mismatches / questions" table were added to the last test case as extra steps.** Reports and
  TestRail uploads were not affected. If you imported a CSV from 0.99.0 or earlier, check the last case of each file.

- CSV files open with the right characters in Excel.
- The first decision in a new feature is D1, not D2.
- Reports, risks and decisions carry the date where you are. Before, it was the date in UTC, so yesterday in the first hours of the day in India.
- A `|` inside a table cell no longer shifts the columns in checks.

### Tested
- On real bugs in three old open-source apps, 8 tickets, known bugs scored blind. Grafana and Kanboard (rules fixed before the test): ReconQA and Claude alone found the same 7 of 8 known bugs; ReconQA found 24
  other real problems, Claude alone 18 with a careful request and 7 with one line. Nextcloud (rules still changing): 7 of 8 like the careful request, and fewer other problems at first (11 and 13). ReconQA missed
  2 of 5 goals on Kanboard and 1 of 5 on Nextcloud. [All results](docs/RESULTS.md).
- Before the second check was added: on Moodle 4.1.0, an old open-source app, with 9 bugs that real users reported later: 16 of 18 found in two runs, no false alarm, all 5 pass
  marks met. Two of the 16 describe the bug only in part; without them it is 14. Claude alone found 8 of 9. [Results](evals/benchmark/v10-legacy/RESULTS.md).

## [0.99.0] - 2026-12-22

The version before 1.0: it works with what your team already knows.

### Added
- **Guided start.** `/reconqa:onboard` asks what your team has (old test cases, past bugs, decisions, review comments),
  explains how to export each from common tools, adds it, and shows what ReconQA knows and the next best step.
- **Your team's history.** `/reconqa:kb add cases|bugs|decisions|notes <file>` turns an export into a small searchable
  list (thousands of records, no AI cost). Emails are masked, lines with secrets dropped, reporter and assignee left
  out. `write-cases` searches it for every ticket:
  - a criterion an old case already checks gets no new case, only "reuse C1571" or "update C3186: …";
  - the newest team decision wins over the ticket and old cases, so an outdated ticket isn't reported as a bug;
  - past bugs that could happen again on this ticket's screens each get a check.
- **Your team's style.** `/reconqa:kb style` measures how your old cases are written, sorts habits from chat in the
  review comments, and proposes rules. A script checks the ones it can.
- `/reconqa:kb level` (what ReconQA knows, counted from files) and `/reconqa:kb history <words>`.
- `draft-bug` looks for an earlier report of the same problem before it reproduces anything.
- Tickets are read with their comments, so an answer given there isn't asked again.
- CSV files with semicolons or tabs, repeated columns (as in tracker exports) and many more column names.

### Tested
- An [acceptance test](evals/benchmark/v99/RESULTS.md) on one large app with a history of 7,900 records: 7 of 8 pass marks
  met at first; the missed one (old cases reused, not rewritten) passed after one fix and a rerun. Plain Claude Code found
  as many planted mistakes, with more false alarms and more rewritten cases.
- Automated checks passed on Linux and Windows. They have not run on macOS for this version: GitHub had no Mac machine free.

### Changed
- `write-cases` has a short list of known traps from our own benchmarks. Wording the ticket quotes is compared letter by
  letter: a wrong plural or capital letter is a mismatch, not "means the same".
- `kb import` (comparing old cases with the app one by one) says what it costs and suggests `kb add` for large files.
- ReconQA is told to put back a display setting the app remembers by itself (split or unified view). In our test one
  such setting still stayed changed in 7 of 20 runs.
- `check-cases` requires "Already covered" when the project has old cases, checks that the cited IDs exist, refuses a new
  case for a criterion an old case covers (unless it is there for a past bug), and warns about side findings in the
  mismatch table.
- The permission question also covers adding history and adding a team rule by script.
- The import steps of `/reconqa:kb` moved to their own file, so the other kb commands load less text.
- The Jira guide uses Atlassian's new address (the old one stops on 1 March 2027) and explains how to use the Atlassian
  connector you already have in Claude.

- The question before a bug is filed says when its summary line shows only the start of a long text, and to scroll up for
  the rest. Before, a long Jira description was cut after 200 characters in that line (the full text was always above it).
- README: the product comes before the numbers, a [real 0.99 report](docs/SAMPLE-REPORT.md) is explained, and four commands
  are named as the ones to start with.

### Fixed
Found by trying TestRail on a real account and comparing the Jira rules with Atlassian's own connector:
- **TestRail: a second upload made duplicates** when the section already held more than 250 cases. ReconQA read only the
  first page.
- TestRail: results couldn't be uploaded from another computer, because the file that links cases to TestRail was missing.
  The preview now links them again.
- TestRail: when every case was already there, ReconQA still asked you to approve an empty upload.
- Jira: a bug could name an assignee or another project through the connector's extra fields without being blocked (you
  still saw it in the question). Both are blocked now.
- Jira: reading a project's issue types was blocked after Atlassian renamed that tool.

## [0.6.0] - 2026-12-22

### Fixed
- **Windows: `/reconqa:kb` and `/reconqa:verify` did nothing.** Their scripts never started, because the start
  check only knew forward slashes, and they still reported success, so the CI on Windows stayed green.
  Present in 0.5.0 and earlier versions with these commands.
- Through a linked folder, `check-run`, `prepare`, `doctor`, `test-data` and `cases-csv` did nothing in the
  same way. Tests now start every script directly and through a link, on all three systems.
- The API spec file, the ticket and the CSV export follow links before they are read or written, so a link in
  the project can't lead outside it. `verify` writes forward slashes in its files on Windows.
- User guide: the Jira and TestRail answer said "not yet" while section 8 explained how to connect them.

### Added
- **Risks from past bugs.** `/reconqa:kb risks <bugs.csv>` reads a bug export from any tracker and writes a short
  list per feature of what went wrong before (`qa/kb/<feature>/risks.md`, plus one for patterns across features).
  `write-cases` then checks the items that apply and lists them under "Risks covered". The export itself is
  never copied; emails are masked and lines with secrets dropped.
- **Ask before guessing.** `write-cases` lists the open points in a ticket with its working assumption for each,
  and asks whether to go on or wait for answers (`--go` skips the question). Assumptions are marked in the cases.
- **Rules from your corrections.** When you correct the cases with a general rule, `write-cases` offers to save
  it as a team rule (`kit.mjs add-rule`, shown as a dry run first) so every later case is checked against it.
- **Quick mode** (`--quick`) for one-off tickets: one light pass, about 30 steps.
- `app.test_data.own_settings` (ask, yes, no): checks that need a Save in the test login's own settings (its
  name, language, default view) ask once and put the old values back, instead of being left unchecked.
- One row, one claim: the Mismatches table lists only real differences from what a criterion says. Other
  findings go under "Also seen"; `check-cases` warns about a matching criterion in the table.
- One path helper (`scripts/lib/paths.mjs`) for all path handling; a test refuses path code elsewhere.
- Comments, votes, pins and subscriptions only on records the run created. `test-data.mjs created add comment
  <name> --on <record>` refuses any other record, and the comment is ticked off with its record.
- `check-cases` refuses an expected text with a time that moves ("now", "5 minutes ago") and a case that needs
  a second user without saying how to get one. It warns when comments or subscriptions were left behind.
- Benchmark v7 joins `npm run eval` as a tenth suite, with a scorer that gives the hand scores of v7 and also
  sees the failures of v6 on the same tickets.
- Blind re-scoring of benchmark v6 (`evals/benchmark/v6/blind/`): a second AI scorer, not told the setups, agreed on
  78 of 78 found-or-missed and 208 of 210 false-alarm decisions. Published scores unchanged.
- README: a link to real output that needs no install, a table of supported tools, two safety lines, and a
  dark-mode picture.

## [0.5.0] - 2026-12-13

### Added
- Benchmark v6 (`evals/benchmark/v6/`): harder Gitea series (multi-step mistakes, a team answer as a file),
  a 40-case import with partly-right items and a control set, 2 runs per ticket, $27.38. ReconQA found 26 of
  26 (careful 25, one-line 18) with 1 false alarm (careful 6, one-line 0); it ignored the team-answer file and
  asked again 6 times. Passed 6 of 10 pass marks. Results page gains a v6 section with a chart.
- Benchmark v5 (`evals/benchmark/v5/`): a Gitea ticket series and old-suite import with pre-registered pass
  marks, tickets from a separate session, $11.11 in total. All setups found every planted mistake; ReconQA
  passed 6 of 8 pass marks, failed series cost, 1 disputed. Summarised on `docs/RESULTS.md`.

### Fixed (after benchmark v6)
- Team answers: when a ticket points back to an earlier agreement, `prepare` lists the answers or
  decisions files in the project; write-cases follows them under "Answered by a team file" instead of
  asking again, and offers a `kb answer` dry run to record them. `check-cases` refuses a cases file that
  leaves out an answer file it found.
- Second user: a second Playwright server (`playwright2`) starts signed out, so ReconQA never signs out
  of the saved login and can still clean up its own test data. `/reconqa:doctor` prints the command;
  `check-cases` refuses test data left because the login was signed out.
- Import: a quoted message that differs from the app only in capitals is a wording conflict
  (`case_only`), never a match; `check-import` refuses it under "Matches the app".
- Each fix has a regression test that replays the real benchmark v6 outputs it would have caught.
- Re-test v7 (`evals/benchmark/v7/`): team answer applied 12 of 12 (v6: 2), asked again 0 of 6 runs, no
  lost login; 4 of 4 pre-registered pass marks, $4.25. README leads with the benchmark results, in plain
  words, after reviews by all personas.

### Changed
- `docs/RESULTS.md` reworked after five persona reviews: a short verdict first, plain-word glossary,
  counts and run numbers instead of bare percentages, all three setups shown for false alarms,
  missed pass marks flagged, a limits box, and every number read from data (nothing typed in).
- Eval results carry raw counts per run (`counts` in `evals/results.json`); import suites scored per
  source file say "sources", not "runs".
- README redesigned after two rounds of reviews (a UI expert plus all eight personas, final scores
  8 to 8.5 of 10): a stat banner, the problem shown with real Gitea screenshots, a short "What makes
  ReconQA different" list, a side-by-side proof table, a cropped real bug screenshot, plain-word
  safety lines that match the code, and a "Before you start" checklist.
- A real-run video (`docs/media/real-run.gif`): one interactive ReconQA session on the Gitea ticket,
  recorded byte for byte and sped up, including the moment its own safety gate blocks a risky browser
  command. How it was recorded and the cases it wrote are in `docs/media/real-run/`.
- Image scripts (`docs/media/make-*.mjs`) rebuild every README image from saved runs and screenshots.
- CI: answer-file paths use forward slashes on Windows, and paths are compared as real paths on macOS.

## [0.4.0] - 2026-12-13

No change to how the plugin works for testers: this release is about proving it. Every result is
now re-scored in CI, the first fresh run made by the harness is in, and the results have a page
anyone can read.

### Added
- Eval harness: `npm run eval` re-scores 9 suites (`evals/suites/`) from the recorded runs, with
  blocking gates, pre-registered claims, a regression check against `evals/baseline.json`, spread
  over runs, pass@k and pass^k, and cost per run; writes `evals/SCORECARD.md` and the CI job
  summary. A deterministic item scorer for import reports reproduces the v4 hand scores exactly.
  `evals/harness/live.mjs` makes new headless runs; `evals/harness/judge.mjs` is an LLM-as-judge
  with caching and judge agreement. See `evals/HARNESS.md`.
- `docs/RESULTS.md`: one readable page of test results and test data, with charts, built from the
  saved results by `npm run results`; `npm run check` fails if it is out of date.
- Live runs: a task can list `clean` paths, removed from each fresh copy so earlier answers kept in
  the template can't leak into a new run. A task can name an `approver`: a permission-prompt server
  that stands in for the user (import-juice uses one that approves only knowledge-base writes).
- `import-juice-live` suite: the first fresh run made by `live.mjs` (13 Dec 2026): 12 of 12 planted
  outdated cases found, 0 extra, hidden instruction flagged, $0.66.

### Changed
- `scripts/check-evals.mjs` and `check-evals-kb.mjs` are replaced by `npm run eval` (same gates).

### Fixed
- The LLM-as-judge runs `claude` in an empty temp folder, so it sees only its prompt; this also stops
  a test from leaving `qa/reports/out.md` at the repo root (removed).

## [0.3.0] - 2026-12-12

### Added
- `/reconqa:verify <list> [--ticket <file>]`: checks a list of suspected bugs (from a quick AI check,
  a teammate or a bug bash) in the live app, twice before confirming, and gives each item one
  verdict: confirmed, not a difference, not reproduced, or needs info with a reason. `verify.mjs`
  splits the list and checks the report. Pre-registered eval in `evals/verify/`: kept 17 of 18 real
  items (pass), removed 19 of 28 false alarms (the 10-of-14 mark was missed by one in one run).
- `test-data.mjs --like "<example>"`: prefixed test names shaped like a source's example (spaces and
  punctuation kept), still on the created list.

### Changed
- `kb import` checks in the app every claim the atlas doesn't already confirm (sort orders, pre-filled
  content, where an old address goes), adds what it saw to the atlas, and only calls a conflict when
  the app differs in the same situation and setup the source describes; otherwise the claim is
  "not checked: setup differs". The v4 import test, tuned after results: 29 of 30 out-of-date items
  found (v0.2.0: 19), 3 false conflicts (v0.2.0: 9). Plain Claude with a careful prompt still does
  slightly better (30, 1) at under a third of the cost (`evals/benchmark/v4/TUNED-IMPORT.md`).
- Import reports list every old case or manual section once: as a conflict, under "Matches the
  app", or under "Not checked" with a reason. `check-import` fails a report that drops one
  (`--work none` for reports written before this change).

### Docs and CI
- README rewritten as a short landing page for testers new to QA or AI. Full results moved to
  `evals/README.md`, all commands to the user guide (section 13), and the build details to
  `docs/BUILT-WITH-CLAUDE-CODE.md`.
- Benchmark rounds 1-3 raw data removed from the main branch; a summary of all four rounds is in
  `evals/benchmark/README.md`, and the raw data stays at the `v0.2.0` tag.
- CI: actions updated to `checkout@v5` and `setup-node@v5`.

### Fixed
- The example bug draft's screenshot was missing from the repo.
- A test that failed when a random temp folder name contained "r2".

## [0.2.0] - 2026-12-09

Measured on new held-out tickets in benchmark v4 (`evals/benchmark/v4/`); its pass/fail thresholds were
committed before any of these changes.

### Changed
- `/reconqa:write-cases <ticket>` is now one ticket-first session: it checks every acceptance criterion in the
  running app, gives each a verdict (match, mismatch, missing in app, missing in ticket, open with a reason),
  and maps only the screens it touches into the atlas. It no longer runs a full explore first. Atlas entries
  are cited only when the current screen still matches them.
- One start command (`prepare.mjs`) does the setup that took about 20 turns before; the CSV copy of the cases
  is made by a script from the Markdown file (`cases-csv.mjs`); each atlas page is written once per run and
  each screen gets at most 3 extra probes.
- Cases are written so a tester can run them: Expected is what the UI shows, steps say how, data a case needs
  is created in its precondition, and a mismatch case states the ticket's requirement and what the app shows.
- Extras the ticket doesn't mention go under "Also seen" instead of counting as ticket mismatches, unless a
  tester following the ticket would hit them.
- explore and write-cases share one set of app rules (`skills/explore/app-rules.md`): reaching the app, login
  wall, catching short-lived messages (snapshot, wait, network status, one retry), screenshots, budget,
  clean-up. "Mismatch, message not seen" is used only when the effect is confirmed.
- When the app is down but an atlas exists, write-cases works from the atlas and leaves unsettled criteria open.

### Added
- Case checker: refuses a criterion marked tried with nothing seen, a mismatch never observed, cases that
  disagree with their own mismatch rows, and ticket text quoted as if seen in the app.
- App-named records (`test-data.mjs created app-named`): only on a labelled local, test or staging app, checked
  before the action, at most 3 a day, logged as left.

### Fixed
- A CAPTCHA, including a simple sum, is never typed into; the forbidden list is printed on its own line so it
  isn't missed. Clean-up tries each delete itself instead of trusting an earlier failed attempt.
- Test-data names made up from a ticket's example could not be cleaned up; ticket examples now get proper
  test-data names.

### Security
- Network and console notes keep only method, path without query, status and the visible message; never
  headers, cookies, bodies, tokens or personal data.
- Screenshots go only under the atlas `shots/` folder; Playwright tracing, video and recording need a yes.
- `cases-csv` writes only a `.csv` inside the project, defuses formula cells and refuses secrets; checker and
  start-command paths stay inside the project.
- The forbidden-actions list is a rule the model follows, not one a hook enforces (stated in TECHNICAL.md).


### Added (earlier in 0.2.0, after the v0.1.0 benchmark)
- Benchmark against plain Claude Code on 12 apps, 3 runs per arm (`evals/benchmark/`). Version 2 adds a careful plain prompt, tickets with nothing wrong, later tickets on a mapped app, and test data measured in the app's database. Plain Claude finds more for less; ReconQA raises fewer false alarms. Claims that did not hold are marked.

- API driver: `app.test_data.parents` lists records you own (for example a sandbox repo), so ReconQA can create records inside them (`POST /repos/qa-bot/sandbox/issues`).

### Fixed (earlier in 0.2.0, after the v0.1.0 benchmark)
- write-cases left ticket items as open questions without trying them in the app, which caused every recall miss in benchmark v2. The case checker now refuses an item left open only because it was never tried: write-cases must check it in the app (explore focus mode) and list it under "Checked in the app", or name what blocks it (a forbidden action, a person needed, the app unreachable).
- explore reads each field's limits from the page (`maxlength`, `min`, `max`, `pattern`…) before typing, and still types just below, at and above them.
- API driver: a POST under an owner whose name contains a risky word (for example "labadmin") was refused as risky; listing the owner's record in `parents` now allows it.
- API driver: the spec summary dropped query parameters, defaults and descriptions, so claims written in prose ("without this parameter, all are listed", "an empty title is saved as …") were never checked. They are now included, cut short.
- explore once wrote its atlas to `.reconqa/atlas`: `kit compile` now prints the output folders, the gate refuses pages under `.reconqa/`, and write-cases names the wrong folder instead of saying there is no atlas.
- write-cases checks ticket points the atlas never tried in the app (explore `--focus`) before calling them open questions.
- Android driver: an app's own dialog (a window named by its title) no longer counts as another app.

### Changed (earlier in 0.2.0, after the v0.1.0 benchmark)
- explore retries an unreachable start URL once, then reports "app unreachable"; when the app's own calls to another origin are blocked (an API on its own port), it stops and names the origin to add to `app.extra_origins`, instead of exploring a half-working app.
- Clean-up of test data (`app.test_data.cleanup`, default `own`): at the end of explore, run-cases and break, ReconQA deletes the test records it created in the app, one by one through the app's own delete, and never accounts. Each record is added to a created list (`test-data.mjs created`); anything left is reported with the reason. `keep` leaves everything, as before. Benchmark v2 measured that ReconQA left test data in 26 of 32 runs.
- API: `api_delete` is no longer asked with `cleanup: own`; the driver deletes only records this run created with the prefix in the create request.

- Atlas reuse: write-cases no longer needs a full explore when the ticket's screens are in the atlas; it explores only a missing screen. explore on an existing page reads each known screen once and probes only what is new, changed, inferred or open.

### Security (earlier in 0.2.0, after the v0.1.0 benchmark)
- Clean-up deletes without asking only what is clearly the run's own new test data: on an API, a record answered with 201 or a Location, carrying the prefix in request and answer, whose id the request didn't supply; in the UI, names made by `test-data.mjs` (`<prefix>-<8 hex>`) on `.reconqa/created.json`, which the gate lets only that script write. Found by a security review of the clean-up change.
- API `parents`: only the part of the path below a listed parent is checked for risky words; the last part must still be a collection; parents with full URLs, `..`, encoded dots or slashes, or `/` are refused; PUT, PATCH and DELETE still touch only records the run created. Editing the kit to add a parent asks the person first.

## [0.1.0] - 2026-11-27

First public release.

### Added
- Android apps: a built-in driver (adb, one device and one app, emulator by default); explore, write and run cases on Android.
- REST APIs: a built-in driver (one server, writes only on test servers, changes only its own records, login from environment variables); team API specs are compared with what the server does.
- Learn from similar features: cases written before a screen exists borrow exact texts from a similar, already explored screen, marked as borrowed; `kb similar`.
- Extreme mode, `/reconqa:break`: odd inputs from a fixed catalogue, double and repeated actions, malformed API requests, and a seeded in-app monkey on Android; break reports with steps and evidence.
- Jira bug filing through Atlassian's official MCP server, pinned to one site and project (not yet tested on a real account).
- TestRail upload, `/reconqa:upload`: cases and run results, always previewed first; adds only (not yet tested on a real account).
- Evals for Android, API, similar features and extreme mode (`evals/`).

### Security
- Review fixes for the Android, API, Jira, TestRail and extreme-mode work: risky POSTs refused, strict own-record detection, logcat limited to the app, in-app checks before typing and after every monkey tap, shell commands that print environment variables blocked, Jira writes from other Atlassian connections denied, TestRail approvals show a protected saved preview, secrets and real emails never uploaded.


### Security (earlier in 0.1.0)
- Review fixes for phase F: the gate asks before ReconQA's own scripts write the knowledge base or convert pre-UI text, and before interpreter one-liners write protected files; reconcile re-checks the plan and keeps paths inside the project; sources are pinned to their folders; driver tools are recognised by name under any prefix; session-revealing browser tools are asked; imports with real email addresses are refused unless allowed; quoted text is refused in decisions.

### Added
- README rewritten for starter testers (what it is in plain words, a "do these three things first" box for existing products, a short word list, results as plain sentences, one-paragraph costs, how to undo) and a new 41-second story GIF showing the existing-product path.
- Second test app (`evals/second-app/`): the same skills on Actual Budget, an open-source budgeting app run locally: explore (schedules, rules), import of 30 old cases in another export layout (9/9 planted found), write-cases, pre-UI cases and reconcile (11/11). `.reconqa/work/` is now gitignored.
- Docs: user guide and technical specification cover the existing-system path (import, conflict list, knowledge base, decisions, pre-UI cases, reconcile), with the starter-persona fixes (ask your lead before importing company documents, how to read the conflict list, how to undo); `scripts/check-docs.mjs` checks every command, script and config key the docs name.
- Evals for the existing-system path (`evals/kb/`, `evals/reconcile/`): import, reconcile and knowledge-base runs, 3 each with the spread reported, and a CI gate re-scoring the saved outputs (`scripts/check-evals-kb.mjs`).
- `/reconqa:reconcile <cases file>`: once the screen exists, `reconcile.mjs` sorts every ‹expected› text into confirmed, different or not found; the model may only re-sort different and not-found items (checked by `check-plan`); after the user approves, only confirmed texts become «screen text» and a report lists the differences as questions. Answer key and scorer (`evals/reconcile/`, `scripts/score-reconcile.mjs`).
- Cases before the screen exists: `write-cases --pre-ui` (or no atlas and the screen not built) marks expected screen text as `‹expected: text [src: ticket:…#AC3]›`; `check-cases` verifies each one word for word against its ticket, manual or imported source and refuses «» in such files; the gate asks when «» is added to them; `run-cases` warns about open expectations.
- Skills use the knowledge base: `/reconqa:kb build` (feature map from atlas, cases, tickets and bug drafts, confirmed by the user) and `/reconqa:kb answer` (records a team decision through `kb.mjs add-decision`, dry run first); `write-cases` loads the feature's decisions and known issues and does not ask answered questions again; `draft-bug` stops on an open known issue; `check-cases` verifies cited decisions and known issues exist and are still active. Example: a follow-up ticket and its cases.
- Import of existing material: `/reconqa:kb import <file>` for old test cases (CSV; common export column names) and manuals (Markdown, text). The script copies the file to `qa/sources` (refused if it holds a password or token), splits it into cases or sections with references, flags command-like text (kept as data, never followed), and compares quoted text with the atlas; the skill writes a conflict report (outdated case, manual vs app, not in app, needs a decision) that `kb.mjs check-import` verifies word for word. Imported cases count toward coverage. Example: 100 old cases and a manual for Juice Shop with planted outdated items, the reports from a live run, and a scorer (`scripts/score-import.mjs`).
- Feature knowledge base format (`qa/kb`): index, overview, decisions, known issues, generated coverage; templates; `check-kb.mjs` (sources exist, quotes word for word, index and folders agree, no secrets, decisions are intent only and go stale when the cited atlas fact changes, token cap, coverage up to date); `kb.mjs` (init, new-feature, coverage, stamp, search, load); the gate asks before model writes to the KB; Juice Shop example KB.
- Safety base for more targets: the write gate loads every app driver tool map (`adapters/app/*.json`) and denies any tool on a driver prefix that the map doesn't list; risky browser tools (run JavaScript in the page, upload files, change cookies or storage) are asked. Shell writes to devices are blocked (`adb install/push/shell…`, `mosquitto_pub`, `mqtt pub`, serial-port writes and terminals). `app.target` in the config (only `web` works today).
- Browser helper choice: Playwright (default), your own Chrome through the Claude in Chrome extension, or any tool with its own map (`adapters/app/README.md`). Setup asks; doctor and login follow the choice.
- `test-data.mjs`: really random prefixed test emails and names for explore and run-cases. Found in testing: the model's own "random" email repeated one from an earlier run, and the app correctly refused it as a duplicate.
- `run-cases` skill: runs written cases in the browser, pass/fail/blocked/observed per step with the actual result, screenshots for failures, report written case by case; `check-run.mjs` validates the report against the cases file and writes a CSV; `run` settings and `output.runs`.
- Beginner path: `login` skill (opens a browser window, the user logs in with a test account, the session is saved without ReconQA seeing the password; old session kept until the new one is valid) and `doctor` skill + script (Node, settings, app, saved login incl. expiry, git-ignore and file permissions, browser helper args vs kit, allow rule, tracker, gate; prints the exact fix). `setup` now ends with the doctor. Juice Shop example's browser helper uses the saved session.
- Docs: technical guide and beginner user guide, rewritten for testers new to AI after two starter-persona reviews; README redesign with a 37-second walk-through GIF (`docs/media/make-story.mjs`) and the side-by-side GIF.
- M3 bugs + safe writes: `draft-bug` skill (reproduce twice, screenshot, live version, check script); write gate hooks (ask with payload, deny deletes/closing/other repos/assignees/duplicates/secrets/real emails/shell routes, config edits asked, fails closed, no effect outside ReconQA projects); GitHub Issues tool map.
- M2 write cases: `write-cases` skill (ticket + atlas, mismatch list, open questions), case templates (Markdown, CSV), grounding check, case checker, mismatch scorer, 6 fixture tickets with labels, CI gate over committed outputs.
- M1 explore: `explore` and `setup` skills, Playwright adapter, pre-flight check, test-data policy (`app.test_data`, environment kinds, `extra_origins`), recall scorer, Juice Shop demo setup, frozen example atlas.
- Spikes: hook proof (headless, fake MCP server) and explore measurements.
- M0 security hardening: compiled config re-derived and checked, dangerous keys rejected, guardrails cannot be weakened by any layer, secret scan per layer, safe paths, parser depth cap, rule regex checks.
- M0 foundations: MIT licence, ADR-001 (capabilities) and ADR-002 (config layers + gated writes), review-gate personas, plugin + marketplace manifests, config schema (`kit.yml`), defaults, a dependency-free YAML-subset parser, config validator/compiler, plugin structure check, CI.
