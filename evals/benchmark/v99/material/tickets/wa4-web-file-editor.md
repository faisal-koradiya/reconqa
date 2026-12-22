# WA-4 Web file editor: new file, edit, rename and folders

**User story:** As a contributor, I want to create, edit and rename files in the browser, including files in folders,
so that small documentation fixes do not need a local clone.

**Where:** the "Code" tab of a repository you create for this test (for example `labadmin/wa-test-editor`, created with
"Initialize Repository" ticked, default branch `main`).

## Acceptance criteria

1. The "Add File" menu on the repository home offers "New File", "Upload File" and "Apply Patch".
2. In the "New File" form, typing "docs/" in the "Name your file…" field moves "docs" into the path shown in front of
   the field and empties the field; committing "docs/guide.md" creates the folder "docs" with the file in it.
3. Pressing Backspace in the empty name field puts the last folder back into the field (the field then reads "docs").
4. When the commit summary is left empty, the new file is committed as "Add docs/guide.md" and the user lands on the
   file's page.
5. "Edit File" on a file's page opens the editor with the tabs "Edit File" and "Preview Changes"; the commit summary
   field suggests "Update docs/guide.md".
6. Changing the name in the edit form renames the file (the old name disappears from the folder); with an empty summary
   the commit is recorded as "Rename docs/guide.md to docs/manual.md".
7. Creating a file at a path that already exists is refused with the message 'A file named "docs/manual.md" already
   exists in the repository.'.
8. Under "Commit Changes", "Commit directly to the main branch." is selected by default; the other choice, "Create a
   new branch for this commit and start a pull request.", proposes the branch name "labadmin-patch-1".
