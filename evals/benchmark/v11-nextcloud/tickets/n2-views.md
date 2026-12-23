# List view and grid view in Files

As a user I choose how my files are shown: as a list or as a grid with large pictures.

## Acceptance criteria
1. The button at the top right of the file list switches between list and grid. Its tooltip names the view the user gets next.
2. The choice is remembered: after a reload the same view is shown.
3. Files and folders whose name starts with a dot are hidden. "Files settings" has a switch to show them.
4. In "Move or copy" the user picks the target folder in a small window, which also has a list and grid button.
5. The button always matches what is on screen.

## Test setup
Practice server "Practice Cloud". The first browser is signed in as **Tess Tester**, the second as **Sam Sample**. Each has a few start files (Documents, Photos,
"Nextcloud Manual.pdf" and others). Create your own files and folders for the test and leave the start files as they are.
