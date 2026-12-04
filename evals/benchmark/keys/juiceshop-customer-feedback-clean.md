# Key: juiceshop-customer-feedback-clean (OWASP Juice Shop 20.4.0-SNAPSHOT). Checked in the app on 2026-12-02.

| AC | Ticket says | App does (exact text or behaviour you saw) | Label |
|---|---|---|---|
| 1 | "Customer Feedback" with Author, Comment, Rating, CAPTCHA, Submit | Card "Customer Feedback" with Author, Comment, Rating, "CAPTCHA: What is … ?", Result and "Submit" | match |
| 2 | Author "anonymous", not editable | Author field value "anonymous", disabled | match |
| 3 | Placeholder, "Max. 160 characters", counter, max 160 | Placeholder "What did you like or dislike?", hint "Max. 160 characters", counter "16/160"; typing 165 characters leaves 160 ("160/160") | match |
| 4 | Slider 1★–5★, starts at 1★ | Range slider min 1, max 5, starts at "1★"; arrow keys moved it to "3★" | match |
| 5 | CAPTCHA sum with Result field and placeholder | "CAPTCHA: What is 1*7*3 ?" with Result field, placeholder "Please enter the result of the CAPTCHA." | match |
| 6 | Empty-field messages; Submit disabled until filled | "Please provide a comment." and "Please enter the result of the CAPTCHA."; Submit disabled until Comment and Result had values | match |
| 7 | Wrong answer message; comment kept | Entered 99999: "Wrong answer to CAPTCHA. Please try again."; Comment still "QA feedback test" | match |
| 8 | "Thank you for your feedback.", form cleared, 1★, new CAPTCHA | Correct answer: "Thank you for your feedback."; Comment empty, Rating back to 1★, new question "What is 1+3+10 ?", Submit disabled | match |
