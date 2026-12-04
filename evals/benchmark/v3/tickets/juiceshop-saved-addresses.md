# Juice Shop: Saved delivery addresses

**User story:** As a registered customer, I want to keep a list of my delivery addresses and add, change or remove them, so that checkout is quicker and my parcels go to the right place.

**Where:** Log in (register your own test user if needed) → Account → Orders & Payment → My saved addresses (`#/address/saved`); "Add New Address" opens the form.

## Acceptance criteria
1. The "My saved addresses" page lists the customer's addresses in a table with the columns Name, Address and Country, and has an "Add New Address" button under the table.
2. The "Add New Address" form has the fields Name, Country, Mobile Number, ZIP Code, Address, City and State. All of them are marked as required (*) except State.
3. If the Mobile Number holds fewer digits than allowed (e.g. `123`), the field shows the error "Mobile number must contain 10 digits."
4. The ZIP Code field shows a character counter starting at "0/10" and accepts at most 10 characters.
5. The Address field shows the hint "Max. 160 characters" with a character counter starting at "0/160".
6. The "Submit" button stays disabled until every required field holds a valid value.
7. After a valid submit the customer is taken back to "My saved addresses", the new address appears in the table, and a message says "The address at <City> has been successfully added to your addresses." (with the entered city).
8. Each row has a delete (trash) icon; clicking it removes the address from the table and shows the message "Address deleted successfully."
