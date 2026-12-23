# Storage limit

As an administrator I give each user a storage limit, so that one person can't fill the server. "Mia Muster" has a limit of 30 MB, about 24 MB are in use.

## Acceptance criteria
1. The bottom left of Files shows how much is used and what the limit is.
2. A user can't store more than their limit. An action that needs more space than is left is refused with a message.
3. Deleting files permanently makes room again.
4. A user without a limit sees only how much is used.

## Test setup
Practice server "Practice Cloud". The first browser is signed in as **Mia Muster**, the second as **Tess Tester**. Each has a few start files (Documents, Photos,
"Nextcloud Manual.pdf" and others). Mia's start files may be copied. Create your own files and folders for the test and leave the start files as they are.
