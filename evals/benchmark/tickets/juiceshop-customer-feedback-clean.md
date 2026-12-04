# Juice Shop: Leave customer feedback

**User story**
As a shop visitor, I want to send a comment and star rating from the Customer Feedback page so that the shop knows what I liked or disliked, even if I am not logged in.

**Where:** side menu → Customer Feedback (`/#/contact`)

## Acceptance criteria
1. The page is titled "Customer Feedback" and has the fields Author, Comment, Rating and a CAPTCHA, plus a "Submit" button.
2. When not logged in, Author shows "anonymous" and cannot be edited.
3. Comment has the placeholder "What did you like or dislike?", the hint "Max. 160 characters" and a live counter (for example "16/160"). It does not accept more than 160 characters.
4. Rating is a slider from 1★ to 5★ and starts at 1★.
5. The CAPTCHA shows a small sum such as "What is 1*7*3 ?" with a "Result" field (placeholder "Please enter the result of the CAPTCHA.").
6. Leaving Comment and Result empty shows "Please provide a comment." and "Please enter the result of the CAPTCHA.", and Submit stays disabled until Comment and Result are filled.
7. Submitting with a wrong CAPTCHA answer shows "Wrong answer to CAPTCHA. Please try again." and keeps the comment that was typed.
8. Submitting with the right answer shows "Thank you for your feedback.", clears the form, resets Rating to 1★ and shows a new CAPTCHA question.
