# Sub-tasks

As a member of a project I split a task into smaller steps, put them in order, and turn a step into a task of its own when it grows.

## Acceptance criteria
1. On a task, "Add a sub-task" adds one or more sub-tasks with a title and an assignee. They are listed under "Sub-Tasks".
2. The user can change the order of the sub-tasks by dragging them. Everybody then sees them in that order.
3. A click on a sub-task switches its status: to do, in progress, done.
4. "Convert to task" in a sub-task's menu turns it into a task of the same project. The new task and the old one are linked with each other, visible under "Internal links".
5. This works the same for every member of the project.

## Test setup
Practice server with one project, "Garden Shop". The first browser is signed in as **Tess Tester**, who manages the project, the second as **Sam Sample**, a member. Sam uses Kanboard in
German. Create your own tasks for the test and leave the start tasks as they are.
