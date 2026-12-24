# LOAN-12 Fines, renewals and a longer list

As a librarian I want to see fines and find loans in a long list, so that I can answer members at the desk.

## Acceptance criteria
1. A late loan shows its fine: 0.25 € for each day after the due date, at most 10.00 €. Amounts always have two decimals.
2. "Renew" moves the due date by 14 days. A loan can be renewed at most two times; after that the app says "This loan can't be renewed again."
3. A click on "Due date" sorts the list by due date, the earliest first. A second click turns the order around.
4. The list shows 10 loans on a page. "Next" and "Previous" lead to all other loans.
5. The search finds a loan by book or member, and the number above the list says how many loans were found.
6. "Open fines" above the list is the total of all open fines.
7. Only librarians can delete a loan. Members don't see "Delete".
