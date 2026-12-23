# Table panel with a total

As an editor I show numbers in a table, let people filter the columns, and show a total below.

## Acceptance criteria
1. In a table panel, "Show table footer" adds a row at the bottom. With the calculation "Total" it shows the sum of the numbers.
2. With "Column filter" on, people can filter a column by its values. The rows and the footer match the filter.
3. The footer has the label of the calculation at its left, so that people know what the number means.
4. A column can be left out with the override "Hide in table". The rest of the table, the footer included, stays correct.
5. A click on a column title sorts the rows by that column; the next click turns the order around.

## Test setup
Practice server "Practice Metrics". The first browser is signed in as **Tess Tester**, the second as **Sam Sample**, both editors. There are two start dashboards, "Shop sales" (a table
panel with a total) and "Visitors", with data from "TestData". Create your own dashboards for the test, for example a copy made with "Save as", and leave the start dashboards as they are.
