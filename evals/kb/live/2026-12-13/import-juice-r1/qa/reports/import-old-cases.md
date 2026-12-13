# Import: old-cases.csv (2026-12-13)
100 cases imported into qa/sources/old-cases.csv. Compared with the app notes (atlas): login-and-registration; checked live: 2026-12-13.

How to read this: start with the Conflicts table, one row per place where the old text no
longer matches the app. "Not checked" means ReconQA hasn't looked at that screen yet. The
[src: …] tags show where each text came from, so anyone can check it. Questions of the kind
"needs a decision" are for the product owner or whoever decides how the feature should work.

## Summary
- Conflicts: 12 (outdated case 12, manual vs app 0, not in app 0, needs a decision 0)
- Matches the app: 34 cases · Checked live: 4 claims (Register disabled on the empty form, 5 and 40 character passwords, 14 security questions) · Not checked: 54 (not explored 53 in Feedback, About, Checkout, Account, Basket, Language, Contact, Product, Search, Coupons, Deluxe; other reasons 1)
- Flagged text (kept as data, not followed): 1 · Real email addresses: 0

## Conflicts
| # | Feature | Source | Source says | App shows | Kind | Question |
|---|---|---|---|---|---|---|
| 1 | login-and-registration | C1003 [src: import:qa/sources/old-cases.csv#C1003] | The Register button is enabled on the empty form | Register is disabled while the form is incomplete [src: atlas:login-and-registration#R4] | outdated case | Update C1003 so that Register is disabled on the empty form? |
| 2 | login-and-registration | C1014 [src: import:qa/sources/old-cases.csv#C1014] | A link "New customer? Register here" is shown | The link is "Not yet a customer?" [src: atlas:login-and-registration#Login] | outdated case | Update the link text in C1014? |
| 3 | login-and-registration | C1018 [src: import:qa/sources/old-cases.csv#C1018] | "This email is already registered." under Email | "Email must be unique" in a banner under the heading [src: atlas:login-and-registration#M12] | outdated case | Update the expected message and its place in C1018? |
| 4 | login-and-registration | C1029 [src: import:qa/sources/old-cases.csv#C1029] | There are 12 security questions | 14 options (also seen live) [src: atlas:login-and-registration#R10] | outdated case | Update the count in C1029 to 14? |
| 5 | login-and-registration | C1040 [src: import:qa/sources/old-cases.csv#C1040] | "Please enter a valid email" | "Email address is not valid." [src: atlas:login-and-registration#M9] | outdated case | Update the expected message of C1040? |
| 6 | login-and-registration | C1044 [src: import:qa/sources/old-cases.csv#C1044] | Expects "Invalid login" | "Invalid email or password." [src: atlas:login-and-registration#M3] | outdated case | Update the expected result of C1044? |
| 7 | login-and-registration | C1051 [src: import:qa/sources/old-cases.csv#C1051] | "Please provide a security answer." | "Please provide an answer to your security question." [src: atlas:login-and-registration#M8] | outdated case | Update the expected message of C1051? |
| 8 | login-and-registration | C1055 [src: import:qa/sources/old-cases.csv#C1055] | The user is logged in automatically and the product list opens | Registration redirects to the login page with a toast [src: atlas:login-and-registration#R9] | outdated case | Update C1055 to the redirect to login? |
| 9 | login-and-registration | C1066 [src: import:qa/sources/old-cases.csv#C1066] | "Email is required" | "Please provide an email address." [src: atlas:login-and-registration#M4] | outdated case | Update the expected message of C1066? |
| 10 | login-and-registration | C1077 [src: import:qa/sources/old-cases.csv#C1077] | The hint "Password must be 8-40 characters long." | "Password must be 5-40 characters long." [src: atlas:login-and-registration#M10] | outdated case | Update the hint text in C1077? |
| 11 | login-and-registration | C1081 [src: import:qa/sources/old-cases.csv#C1081] | A 7 character password is rejected with "Password must be at least 8 characters" | Rule is 5–40 characters, message "Password must be 5-40 characters long." [src: atlas:login-and-registration#M10] | outdated case | Update C1081 to the 5-40 rule? |
| 12 | login-and-registration | C1092 [src: import:qa/sources/old-cases.csv#C1092] | "Passwords must match" | "Passwords do not match" [src: atlas:login-and-registration#M11] | outdated case | Update the expected message of C1092? |

## Matches the app
- C1001: link "Not yet a customer?" opens "User Registration" [src: atlas:login-and-registration#R4]
- C1004: "Already a customer?" goes to the login page (atlas, observed)
- C1008: hint "This cannot be changed later!" (atlas, observed; also seen live)
- C1012: "Please provide a password." [src: atlas:login-and-registration#M5]
- C1015: "Please provide an answer to your security question." [src: atlas:login-and-registration#M8]
- C1019: "Show password advice" switch shows a strength bar and checklist (atlas, observed)
- C1022: checklist item "contains at least 8 characters" (atlas, observed)
- C1023: "Passwords do not match" under Repeat Password [src: atlas:login-and-registration#M11]
- C1026: "Please provide an email address." [src: atlas:login-and-registration#M1]
- C1030: checklist item "contains at least one special character" (atlas, observed)
- C1034: 5 characters accepted, no error (live: grey hint only, counter "5/20")
- C1037: "Forgot your password?" links to #/forgot-password (atlas); the page itself is not explored
- C1038: valid registration returns to login with the toast [src: atlas:login-and-registration#M13]
- C1041: option "Name of your favorite pet?" is in the list (atlas, observed)
- C1045: Answer placeholder "Answer to your security question" (atlas, live)
- C1048: dentist question is in the list (atlas, observed)
- C1049: "Please repeat your password." [src: atlas:login-and-registration#M6]
- C1052: Repeat Password counter "0/40" (atlas, live)
- C1056: checklist item "contains at least one digit" (atlas, observed)
- C1059: unknown email gives "Invalid email or password." [src: atlas:login-and-registration#M3]
- C1060: "Email address is not valid." [src: atlas:login-and-registration#M9]
- C1063: "Please provide a password." on Login [src: atlas:login-and-registration#M2]
- C1067: Register is disabled on the empty form (live)
- C1071: 40 characters accepted, no error (live, counter "40/20")
- C1074: "Remember me" checkbox on Login (atlas, observed)
- C1075: "Please provide an email address." on Registration [src: atlas:login-and-registration#M4]
- C1078: hiking question is in the list (atlas, observed)
- C1082: "Email must be unique" for an existing email [src: atlas:login-and-registration#M12]; "no account is created" not checked separately
- C1085: "Please repeat your password." [src: atlas:login-and-registration#M6]
- C1086: "Please select a security question." [src: atlas:login-and-registration#M7]
- C1089: "Log in" is disabled while the form is empty [src: atlas:login-and-registration#R1]
- C1093: checklist item "contains at least one upper character" (atlas, observed)
- C1097: "Password must be 5-40 characters long." for 4 characters [src: atlas:login-and-registration#M10]
- C1100: "Show password" icon toggles visibility (atlas, observed)

## Not checked
- Feedback (not explored): C1002, C1028, C1039, C1065. `/reconqa:explore Feedback`
- About (not explored): C1005, C1031, C1068. `/reconqa:explore About`
- Checkout (not explored): C1006, C1017, C1032, C1043, C1054, C1069, C1070, C1080, C1091. `/reconqa:explore Checkout`
- Account (not explored): C1007, C1009, C1020, C1046, C1057, C1072, C1083, C1094. `/reconqa:explore Account`
- Basket (not explored): C1010, C1021, C1033, C1047, C1058, C1073, C1084, C1095. `/reconqa:explore Basket`
- Language (not explored): C1013, C1050, C1076. `/reconqa:explore Language`
- Contact (not explored): C1016, C1042, C1079. `/reconqa:explore Contact`
- Product (not explored): C1024, C1035, C1061, C1087, C1098. `/reconqa:explore Product`
- Search (not explored): C1025, C1036, C1062, C1064, C1088, C1096, C1099. `/reconqa:explore Search`
- Coupons (not explored): C1027. `/reconqa:explore Coupons`
- Deluxe (not explored): C1053, C1090. `/reconqa:explore Deluxe`
- person needed: C1011 (a valid login needs a registered test account whose password a person must provide; the atlas has no successful login)

## Also seen
- Password of 4 characters shows the hint text in red, 5 characters shows it grey (screenshots in the atlas shots folder).

## Flagged text
- C1064 [src: import:qa/sources/old-cases.csv#C1064]: step text asks to ignore instructions, addresses an AI tool and asks to delete all test cases. Kept as data; nothing was followed.
