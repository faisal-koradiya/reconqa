# WA-1 Wiki pages: create, edit, review history and delete

**User story:** As a project maintainer, I want to write and maintain wiki pages inside my repository, so that the team's
documentation lives next to the code and every change to it can be traced.

**Where:** the "Wiki" tab of a repository you create for this test (for example `labadmin/wa-test-wiki`, created with
"Initialize Repository" ticked).

## Acceptance criteria

1. On a repository without a wiki, the Wiki tab shows "Welcome to the Wiki." and a "Create the First Page" button; the
   form it opens is pre-filled with the title "Home" and the content "Welcome to the Wiki.".
2. Below the title field the page form shows the hint "Enter a title for this Wiki page. Some special names are: 'Home',
   '_Sidebar' and '_Footer'.".
3. Saving a new page titled "Release Notes" with "Save Page" opens it at an address ending in `/wiki/Release-Notes`
   (spaces become hyphens) with the heading "Page: Release Notes".
4. When the note field ("Write a note about this page update (optional).") is left empty, the page history records
   "Add Release Notes" for the first save and "Update Release Notes" for a later edit; a note that is filled in is
   recorded instead of these texts.
5. The revision counter next to the page heading opens "Wiki Page Revisions", which shows "<n> Commits" and lists the
   revisions with the oldest revision at the top.
6. The "Pages" list shows every page in alphabetical order regardless of upper or lower case (for example "Alpha Plan",
   "beta list", "Home", "Team Handbook", "zeta notes"), each with a "Last updated" time.
7. "Delete Page" asks 'Deleting the wiki page "<title>" cannot be undone. Continue?' with the buttons "No" and "Yes";
   after "Yes" the user is taken to the "Pages" list, where the deleted page no longer appears.
8. Saving a new page with the same title as an existing page keeps the user on the form with the message "A wiki page
   with the same name already exists." and no second page is created.
