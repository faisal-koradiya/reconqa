# The `/reconqa:break` video

Two real runs on 24 December 2026, on the "new task" form of [Kanboard](https://kanboard.org) 1.2.22 on our own computer, with Claude Sonnet 5.6.

| | First run (in the video) | Second run |
|---|---|---|
| ReconQA | 1.0.0 | a test version of 1.0.1, made after the first run |
| Problems found | 5 | 6 |
| Repeated by us with a separate script | all 5 are real | all 6 are real |
| Time and price if billed per use | 3 minutes, $0.96 | 19 minutes, $3.51 |
| Report | [report-1.0.0.md](report-1.0.0.md) | [report-1.0.1.md](report-1.0.1.md) |

**What the first run missed.** It never tried a title made of an invisible character, and it didn't report that negative hours are saved, although exploring had seen
that. So 1.0.1 has to say for every field and every value whether it was tried, and if not, why. The second run found both. It listed one thing from the first
run, the year 1900 being refused, only as a question for the team.

**What both missed.** After "INF hours" is saved, Kanboard's own API can no longer list the tasks of that project. We found that by hand.

[break-kanboard.mp4](break-kanboard.mp4) shows the best moments of the first run: the browser at real speed, the clean-up seven times faster. The thinking between the steps is cut out.

Kanboard belongs to its owners. ReconQA is not affiliated with it. 1.2.22 is an old version, chosen because its bugs are known.
