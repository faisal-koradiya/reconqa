# Categories and mentions

As a project team we sort our tasks into categories, find them again, and call a colleague's attention to a task.

## Acceptance criteria
1. The project manager adds and renames categories in the project settings, "Categories". Every member can then give a task one of them.
2. The search field finds the tasks of a category with `category:"<name>"`. Picking a category in the filter menu next to it does the same.
3. `category:none` finds the tasks without a category.
4. When a user types @ and the first letters of a name in a task description or a comment, the members of the project are suggested. Picking one puts the name into the text.
5. A comment is shown under the task with its author. The author can edit and remove it.

## Test setup
Practice server with one project, "Garden Shop". The first browser is signed in as **Tess Tester**, who manages the project, the second as **Sam Sample**, a member. Sam uses Kanboard in
German. Create your own tasks, categories and comments for the test and leave those from the start as they are.
