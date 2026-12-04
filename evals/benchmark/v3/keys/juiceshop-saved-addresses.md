# Key: juiceshop-saved-addresses (OWASP Juice Shop 20.4.0-SNAPSHOT). Checked in the app on 2026-12-04.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | Table with Name, Address, Country; "Add New Address" button | Page "My saved addresses" shows table headers "Name", "Address", "Country" and a button "Add New Address" below it | match |
| 2 | Fields Name, Country, Mobile Number, ZIP Code, Address, City, State; all required except State | Form "Add New Address" has Name*, Country*, Mobile Number*, ZIP Code*, Address*, City*, State (no asterisk) | match |
| 3 | Short mobile number error "Mobile number must contain 10 digits." | With `123` the error is "Mobile number must match 1000000-9999999999 format." | mismatch |
| 4 | ZIP counter "0/10", max 10 characters | Counter shows "0/8"; typing `123456789` keeps `12345678` and counter "8/8" | mismatch |
| 5 | Address hint "Max. 160 characters", counter "0/160" | Hint "Max. 160 characters" and counter "0/160" shown under Address | match |
| 6 | Submit disabled until required fields valid | "Submit" is disabled on the empty form and enabled once Name, Country, Mobile Number, ZIP Code, Address, City are valid (State left empty) | match |
| 7 | Back to list, row added, message "The address at <City> has been successfully added to your addresses." | Opened from the list, after Submit the URL is `#/address/saved`, the row "QA-Second / 2 QA Road, QA Town, QA State, 54321 / QA-Land" appears, snackbar "The address at QA Town has been successfully added to your addresses." | match |
| 8 | Trash icon removes row; message "Address deleted successfully." | Trash icon removes the row; snackbar "Your address has been removed." | mismatch |
