# Save a dashboard and manage its variables

As an editor I change a dashboard, check my changes before I save them, and set up variables that people can pick at the top.

## Acceptance criteria
1. "Save dashboard" opens a side window with the tabs "Details" and "Changes". "Details" has a field for a note about the change.
2. "Changes" shows what will be saved. The user can go back and forth between the two tabs before saving.
3. After saving, "Versions" in the dashboard settings lists the new version with the note.
4. In the settings, "Variables" lists the variables. Clicking one opens it for editing; from there the browser's Back button returns to the list.
5. A new variable of the type "Custom" can be picked at the top of the dashboard, and the choice is kept after a reload.

## Test setup
Practice server "Practice Metrics". The first browser is signed in as **Tess Tester**, the second as **Sam Sample**, both editors. There are two start dashboards, "Shop sales" and
"Visitors", with data from "TestData". Create your own dashboards for the test and leave the start dashboards as they are.
