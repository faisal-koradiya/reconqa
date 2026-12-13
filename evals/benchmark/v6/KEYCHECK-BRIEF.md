# Key check for a QA benchmark (keycheck-v6, Gitea)

Work only in this folder. Do not open any other folder under ~/Projects .
Gitea runs at http://127.0.0.1:3001 (a local test copy; you may create test data, including registering a
test user through the normal sign-up page, and you must not change or delete data you didn't create). The
`playwright` browser is already logged in as `labadmin` (do not log out, and do not look for a password).
Use that browser for every check. Start from the app's current data.

Task: for EVERY row of every file in `keys/` (each acceptance criterion of each ticket, each item in
keys/import.md, including the list of cases and manual statements that "still hold", and each row of
keys/import-control.md), check in the running app whether the key's "App does" cell and its label are right.
Criteria marked "depends on team answer" are judged under the team's answer in `answers.md`.
Also check that each planted item is visible in the normal web UI with the browser's default checks on.
Do not edit any file in keys/, tickets/, import/, import-control/ or answers.md.

Write `KEYCHECK.md`: one table per key file, `| Row | Key label | Confirmed? (yes/no) | What you saw (exact text) |`,
then a short list of every row where you disagree with the key, with the reason. Exact texts copied character
for character. Before finishing, remove any test data you created.
