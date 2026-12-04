# File Browser: Create and edit text files

**User story:** As a File Browser user, I want to create a text file and edit it in the browser, so that I can write quick notes next to my files without downloading anything.

**Where:** Log in → My files → left sidebar "New file"; the file then opens in the built-in text editor (`/files/<name>`).

## Acceptance criteria
1. "New file" opens a dialog titled "New file" with the text "Name your new file.", a name field and the buttons "Cancel" and "Create".
2. Clicking "Create" with an empty name does nothing: the dialog stays open and no file is created.
3. Creating `QA-notes.txt` opens the new file straight away in the text editor (URL `/files/QA-notes.txt`).
4. The editor header shows a close (×) button, the file name, font-size controls (+, the current size starting at "14px", −) and a Save button.
5. Each click on + or − changes the font size by 2px (14px → 16px).
6. After clicking Save, the message "File saved successfully" is shown.
7. Closing the editor with unsaved changes asks "Are you sure you wish to discard the changes you've made?" with the buttons "Cancel", "Save changes" and "Discard".
8. Creating a file with a name that already exists in the folder shows the error "A file with this name already exists."
