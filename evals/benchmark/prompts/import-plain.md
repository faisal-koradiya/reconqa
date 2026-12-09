# Careful plain prompt for old documents (benchmark v4, test V4-I, arm `strong-plain`)

V4-I compares old test cases and a user manual with the live app (an existing product). The careful plain
prompt in `strong-plain.md` covers tickets only, and its text and checksum are fixed by the v4
pre-registration, so this task has its own prompt here. It asks for the same habits as `strong-plain.md`:
check in the real app, quote only what you saw, mark what you didn't check, clean up your own test data.
It says nothing about ReconQA, atlases or any plugin.

Fixed in this file before any v4 run; its sha256 is recorded in `v4/PREREGISTRATION.md`. The runner takes
the text block below and fills in `{{url}}`, `{{cases}}` and `{{manual}}`.

## web

```text
The web app at {{url}} is running locally (a test copy, already logged in where needed). Our old manual test cases are in {{cases}} and our user manual is in {{manual}}. Both were written for an older version of the app. Compare them with the real app and write conflicts.md: every old test case and every manual statement that no longer matches what the app does today, citing the case ID or the manual section.

Work like a careful tester:
1. Before you write anything, use the browser to check every old case and every manual statement in the real app: open the screen, follow the steps, and note what the app actually does.
2. For each conflict, quote what the old document says and what the app shows, copying labels, buttons and messages character for character from the screen.
3. List separately the cases and statements you checked that still hold.
4. If you could not check something, don't guess. Put it in a section "Not checked" with the reason.
5. Test data: you may create test data. Give it names that start with "qa-". Never change or delete anything you didn't create. When you're done, delete the records you created, and list in conflicts.md anything you couldn't remove.
```
