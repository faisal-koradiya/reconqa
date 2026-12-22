# Web file editor: short user manual

This page describes how to create, change and delete files from the browser in a Gitea repository. You need write access, and the branch must not be closed to direct pushes by a protection rule.

## 1. Opening the editor

1.1 On the Code tab of a repository, the 'Add File' button opens a menu with 'New File', 'Upload File' and 'Apply Patch'.

1.2 To change an existing file, open it and click the pencil icon with the tooltip 'Edit File'.

1.3 To remove a file, open it and click the trash icon with the tooltip 'delete file'.

## 2. Names and folders

2.1 There is no separate command for folders. Type a path such as 'docs/sub/b.txt' in the name field and the folders are created together with the file.

2.2 If a file with the same name already exists, the editor shows the error 'A file named "x" already exists in this repository.' and nothing is committed.

2.3 If the name is already used by a folder, the editor shows an error and nothing is committed.

2.4 When the last file of a folder is deleted, the folder disappears from the file list.

## 3. The commit area

3.1 The commit area offers a commit summary, an optional extended description and a checkbox 'Add a Signed-off-by trailer by the committer at the end of the commit log message.' The checkbox is ticked by default.

3.2 The commit summary can be up to 255 characters long. When it is left empty, the editor uses 'Add <path>' for new files, 'Update <path>' for changes and 'Delete <path>' for deletions.

3.3 You can rename a file by changing the file name field of the editor; the commit is named after the new name.

## 4. Committing and proposing

4.1 'Commit directly to the <branch> branch.' is selected by default and the button reads 'Commit Changes'.

4.2 Selecting 'Create a new branch for this commit and start a pull request.' shows a field for the new branch name, proposed as your user name followed by '-patch-1' (the number goes up when that name is taken), and the button reads 'Propose file change'.

4.3 When you save an edit without changing anything, the editor does nothing and no commit is created, because the 'Commit Changes' button stays disabled.

4.4 If the chosen new branch name is already used, an error names the branch and nothing is committed.

## 5. After saving

5.1 After a new file or an edit is committed directly, the file view of the file opens.

5.2 After a deletion the file list of the branch opens with the message 'File "x" has been deleted.'

5.3 After 'Propose file change' the file view of the file on the new branch opens.
