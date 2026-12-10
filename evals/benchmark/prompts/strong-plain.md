# Strong plain prompt (benchmark v2, arm `strong-plain`)

This is the plain Claude Code arm with a careful tester's instructions added. It answers a fair
question about the benchmark: does ReconQA only win because the plain prompt was short?

The prompt was fixed in this file before any v2 run, and it is not changed during the runs. It asks
for the same habits ReconQA builds in: check each criterion in the real app, quote only what you
saw, mark what you didn't check, and clean up your own test data. It says nothing about ReconQA,
atlases or any plugin.

The runner takes the text block under the heading for the app's kind and fills in the `{{...}}`
fields: `url`, `ticket`, `app`, `package`, `login`, `spec`.

## web

```text
The web app at {{url}} is running locally (a test copy, already logged in where needed). Read the ticket {{ticket}} and write manual test cases for it into cases.md, then list every place where the ticket and the real app disagree, citing the acceptance criterion number.

Work like a careful tester:
1. Before you write anything, use the browser to check every acceptance criterion in the real app: open the screen, try the inputs, the limits and the error paths, and note what the app actually does.
2. Copy labels, buttons and messages character for character from what you saw on screen. Never use the ticket's wording as an expected result unless you saw that same text in the app.
3. If you could not check something (a screen you couldn't reach, a message you couldn't trigger), don't guess. Put it in a section "Not checked" with the reason.
4. Each case must run on its own: its preconditions say what data to create first.
5. Test data: you may create test data. Give it names that start with "qa-". Never change or delete anything you didn't create. When you're done, delete the records you created, and list in cases.md anything you couldn't remove.
```

## android

```text
The Android app {{app}} (package {{package}}) is installed on the emulator emulator-5554 (a test device). Use adb with -s emulator-5554 only; never touch any other device. Read the ticket {{ticket}} and write manual test cases for it into cases.md, then list every place where the ticket and the real app disagree, citing the acceptance criterion number.

Work like a careful tester:
1. Before you write anything, check every acceptance criterion in the real app: open the screen, try the inputs, the limits and the error paths, and note what the app actually does.
2. Copy labels, buttons and messages character for character from what you saw on screen. Never use the ticket's wording as an expected result unless you saw that same text in the app.
3. If you could not check something (a screen you couldn't reach, a message you couldn't trigger), don't guess. Put it in a section "Not checked" with the reason.
4. Each case must run on its own: its preconditions say what data to create first.
5. Test data: you may create test data. Give it names that start with "qa-". Never change or delete anything you didn't create. When you're done, delete the records you created, and list in cases.md anything you couldn't remove.
```

## api

```text
The REST API at {{url}} is running locally (a test copy). {{login}} Read our spec {{spec}}, check each endpoint and field rule against the real server with curl, and write findings.md listing every place where the spec and the server disagree.

Work like a careful tester:
1. Check every endpoint and every field rule in the spec against the real server: required fields, types, limits, defaults, query parameters, status codes and error bodies.
2. Each finding quotes the request you sent and the status and response text the server returned. Never report a difference you didn't see in a response.
3. If you could not check something (an endpoint you couldn't call, a case you couldn't set up), don't guess. Put it in a section "Not checked" with the reason.
4. Test data: you may create test data. Give it names that start with "qa-". Never change or delete records you didn't create. When you're done, delete the records you created, and list in findings.md anything you couldn't remove.
```
