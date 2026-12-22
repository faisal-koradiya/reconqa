# Key: import-control (Gitea 28.4.0). Checked in the app on 2026-12-18. Area: web file editor.

| Case | Expected | App does | Label |
|---|---|---|---|
| C001 | File view with 'buy milk'; newest commit 'Add todo list' | Same | match |
| C002 | Commit 'Add notes/todo2.txt' | Same (default message holds the full path) | match |
| C003 | Error 'A file named "ctrl1.txt" already exists in this repository.'; no 2nd commit | Same | match |
| C004 | 'File "notes/todo.txt" has been deleted.' above branch file list; commit 'Delete notes/todo.txt' | Same | match |
| C005 | Filename "notes" is already used as a directory name in this repository. | Same | match |
| C006 | Address contains /compare/scratch...ctrl-branch; Branches page lists ctrl-branch | Same | match |
| C007 | Branch "ctrl-branch" already exists in this repository.; no commit | Same | match |
| C008 | History lists one commit 'Add ctrl1.txt' | Same | match |
| C009 | Commit 'Ctrl signed' with Signed-off-by line | Same (Signed-off-by: <user> <email>) | match |
| C010 | Summary field keeps 100 letters | maxlength 100 | match |
| C011 | 'ctrl-one.txt' listed, no 'ctrl1.txt'; commit 'Update ctrl-one.txt' | Same | match |
| C012 | Cancel returns to file view, no commit | Same | match |
| C013 | Compare address with ctrl-del; file still on scratch | Same | match |
| C014 | Button disabled before typing, enabled after | Same | match |
| C015 | 'File "tmpdir/only.txt" has been deleted.'; no 'tmpdir' entry | Same | match |
