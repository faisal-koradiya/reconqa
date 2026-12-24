<!-- ReconQA run report template. One section per case, in the order of the cases file.
     Step results: pass, fail, blocked, observed, not run. After a blocked step the
     remaining steps are "not run"; after a failed one, those that can't be done as written any more. Exact UI text is marked per cases.ui_string_markup. -->
# Test run: {{title of the cases file}}

**Cases:** {{cases file}} · **Selected:** {{all, or the case ids the user asked for}} · **Atlas:** {{atlas file(s)}} · **Environment:** {{env name}} ({{url}}) · **Version:** {{live app version or "not shown by the app"}} · **Date:** {{YYYY-MM-DD}}
**Result:** {{n}} passed · {{n}} failed · {{n}} blocked · {{n}} not run

| Case | Result | Failed or blocked step | Note |
|---|---|---|---|
| {{case id}} | {{passed / failed / blocked / not run}} | {{step number or empty}} | {{one short line, required for failed, blocked and not run}} |

## Test data used
- {{each record created in this run, with the prefix; or "None"}}

## Also seen
- {{anything odd that no case checks: a console error, a wrong label, a failure that went away on the second try (which case, what you saw); or "none"}}

## {{case id}} {{case title}}
**Result:** {{passed / failed / blocked / not run}}

| # | Result | Actual |
|---|---|---|
| 1 | {{pass / fail / blocked / observed / not run}} | {{what the app did, exact text marked; empty only for "not run"}} |

**Evidence:** {{screenshot path(s); required for failed and blocked. API: the request and its status. Blocked with nothing to show: "no screenshot: <why>"}}
**Next:** /reconqa:draft-bug {{case id}} step {{n}}   <!-- failed cases only; several failed steps: all on this line, separated by " · " -->

---
*Run with ReconQA: an AI ran these steps in the browser. Check each failure before reporting it.*
