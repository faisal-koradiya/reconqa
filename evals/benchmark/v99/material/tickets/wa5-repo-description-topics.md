# WA-5 Repository description, website and topics

**User story:** As a repository owner, I want to give my repository a description, a website and topics, so that
visitors understand what it is and can find it by subject.

**Where:** Settings > "Repository" and the home page of a repository you create for this test (for example
`labadmin/wa-test-about`, created with "Initialize Repository" ticked).

## Acceptance criteria

1. Settings > Repository has the fields "Description" and "Website"; "Update Settings" saves them and shows "The
   repository settings have been updated.".
2. A repository without a description shows "No description provided" on its home page.
3. A saved description appears on the repository home under the heading "Description" and in the browser tab title as
   "labadmin/<repository>: <description> - <repository> - Gitea lab".
4. Markdown in the description is shown formatted: the description "Support *tools* for QA" shows the word "tools" in
   italics on the repository home.
5. A saved website appears below the description as a link whose text is the full address (for example
   `https://example.com/qa`).
6. A website that does not start with http:// or https:// (for example `ftp://example.com/qa`) is refused with "Website
   is not a valid URL." and the "Website" field is marked; the saved address stays unchanged.
7. "Manage Topics" on the repository home lets the user add topics and "Save" them; after reloading the page the topics
   are shown in lowercase ("Testing" becomes "testing"), in alphabetical order, and each one links to the explore
   search for that topic.
8. A topic such as "_build" is marked red and "Save" shows "Topics must start with a letter or number, can include
   dashes ('-') and dots ('.'), can be up to 35 characters long. Letters must be lowercase."; the topic editor stays open.
