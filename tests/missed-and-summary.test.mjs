// Missed-bug reports, the risks they add, and the test summary for managers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, cpSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { checkMissed } from '../plugins/reconqa/scripts/check-missed.mjs';
import { addRisk, checkRisks, MAX_RISKS } from '../plugins/reconqa/scripts/lib/bugs.mjs';
import { kbContext } from '../plugins/reconqa/scripts/lib/kb.mjs';
import { collect, toMarkdown, toHtml } from '../plugins/reconqa/scripts/test-summary.mjs';

const copy = () => { const d = join(mkdtempSync(join(tmpdir(), 'reconqa-ms-')), 'p'); cpSync('examples/juice-shop', d, { recursive: true }); return d; };
const node = (args) => spawnSync(process.execPath, args, { encoding: 'utf8' });
const REPORT = `# Missed bug: Comment loses its leading zeros
**Bug:** SHOP-42 · **Found by:** customers · **Date:** 2026-12-23
**Reason:** case existed, too weak

## What went wrong
A comment "000123" is saved as "123".

## In the app now
Still there: 2 of 2 tries on 2026-12-23.
Screenshot: qa/bugs/shots/zeros.png

## What we had
| Looked at | Found |
|---|---|
| Our cases | TC-REG-001 types only words |

## Why it was missed
TC-REG-001 never types digits.

## What changes
- Case: TC-REG-001 in qa/cases/new-customer-registration.md
- Risk: cross-area/R1
- Also look at: nothing found
`;

test('missed-bug report: complete only with one known reason, a real case and a real risk', () => {
  const dir = copy(), ctx = kbContext(dir), check = (t) => checkMissed(t, { project: dir, ctx }).join('\n');
  assert.match(check(REPORT), /cross-area\/R1 is not in the knowledge base/);
  const r = addRisk(ctx, 'cross-area', { what: 'A value is changed when it is saved', check: 'type digits, zeros and signs, reload, compare', bug: 'SHOP-42' });
  assert.equal(r.problem, undefined); writeFileSync(r.file, r.text);
  assert.match(check(REPORT), /screenshot not found/);
  mkdirSync(join(dir, 'qa', 'bugs', 'shots'), { recursive: true }); writeFileSync(join(dir, 'qa', 'bugs', 'shots', 'zeros.png'), 'x');
  assert.equal(check(REPORT), '');
  for (const [a, b, re] of [['case existed, too weak', 'the tester forgot', /Reason/], ['TC-REG-001 in', 'TC-NOPE-1 in', /TC-NOPE-1 is not in/], ['Screenshot: qa/bugs/shots/zeros.png', '', /screenshot/],
    ['Still there:', 'It is', /Still there/], ['- Risk: cross-area/R1\n', '', /needs "- Risk/], ['A comment', 'anna@corp.example.com: a comment', /privacy/]]) assert.match(check(REPORT.replace(a, b)), re);
});

test('add-risk: next number, bad input refused, accepted by check-risks through the report, dry run writes nothing', () => {
  const dir = copy(), ctx = kbContext(dir), kb = 'plugins/reconqa/scripts/kb.mjs';
  const args = ['add-risk', '--feature', 'cross-area', '--what', 'A value is changed when it is saved', '--check', 'type zeros, reload', '--bug', 'SHOP-42', '--project', dir];
  const before = existsSync(join(ctx.root, 'risks.md')) ? readFileSync(join(ctx.root, 'risks.md'), 'utf8') : null;
  assert.match(node([kb, ...args, '--dry-run']).stdout, /dry run: R1/);
  assert.equal(existsSync(join(ctx.root, 'risks.md')) ? readFileSync(join(ctx.root, 'risks.md'), 'utf8') : null, before);
  assert.match(node([kb, ...args]).stdout, /Added R1/);
  const ok = { what: 'Second thing', check: 'look', bug: 'SHOP-43' };
  assert.equal(addRisk(ctx, 'cross-area', ok).id, 'R2');
  for (const [x, re] of [[{ what: '' }, /give/], [{ what: 'a — b' }, /dash/], [{ bug: 'see mail' }, /ID/], [{ check: 'ask anna@corp.example.com' }, /email/]]) assert.match(addRisk(ctx, 'cross-area', { ...ok, ...x }).problem, re);
  assert.match(addRisk(ctx, 'nope', ok).problem, /no feature/);
  mkdirSync(join(dir, 'qa', 'reports'), { recursive: true });
  const known = new Set(['OLD-1']);
  assert.equal(checkRisks(ctx, { known }).problems.length, 1);
  writeFileSync(join(dir, 'qa', 'reports', 'missed-zeros.md'), REPORT);
  assert.equal(checkRisks(ctx, { known }).problems.length, 0);
  writeFileSync(join(ctx.root, 'risks.md'), `# Risks\n\n${Array.from({ length: MAX_RISKS }, (_, i) => `- R${i + 1} x — check: y [src: bug:A-1]`).join('\n')}\n`);
  assert.match(addRisk(ctx, 'cross-area', ok).problem, /merge/);
});

const CASES = (n) => `# Test cases: Ticket ${n}\nTicket: tickets/t${n}.md · Checked live: 2026-12-2${n}\n\n### TC-A-00${n} One\n**Priority:** P1\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Do | See |\n\n### TC-A-01${n} Two\n**Priority:** P1\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | Do | See |\n`;
const RUN = (file, date, v, r, note = 'note') => `# Test run\n\n**Cases:** ${file} · **Environment:** local · **Version:** ${v} · **Date:** ${date}\n\n| Case | Result | Failed or blocked step | Note |\n|---|---|---|---|\n${r.map(([id, x]) => `| ${id} | ${x} | | ${note} |`).join('\n')}\n`;

test('test summary: the newest result counts, a "not run" never hides one, similar file names are kept apart', () => {
  const d = collect({ cases: [{ file: 'qa/cases/login.md', text: CASES(1) }, { file: 'qa/cases/old-login.md', text: CASES(2) }],
    runs: [{ file: 'b', text: RUN('qa/cases/login.md', '2026-12-22', '2.0', [['TC-A-001', 'passed'], ['TC-A-011', 'not run']]) }, { file: 'a', text: RUN('qa/cases/login.md', '2026-12-20', '1.0', [['TC-A-001', 'failed'], ['TC-A-011', 'blocked']]) }],
    bugs: [{ file: 'qa/bugs/a.md', text: '# A\n**Severity:** Major' }, { file: 'qa/bugs/b.md', text: '# B' }], fixed: new Set(['qa/bugs/b.md']) });
  assert.deepEqual(d.tickets[0].n, { passed: 1, failed: 0, blocked: 1, 'not run': 0 });
  assert.equal(d.tickets[1].n['not run'], 2);
  const md = toMarkdown(d, { date: '2026-12-23', title: '4.2' });
  assert.match(md, /Test cases run \| 2 of 4: 1 passed, 0 failed, 1 blocked, 2 not run yet/); assert.match(md, /different app versions/); assert.match(md, /1 earlier bug marked as fixed/);
  assert.match(md, /none of its 2 cases was run/); assert.match(md, /gives no verdict/);
});

test('test summary: a missed bug that is still there and a case that fails today come first, before any run', () => {
  const failing = CASES(1).replace('| 1 | Do | See |', '| 1 | Do | 000123 (currently fails: the app shows 123) |');
  const files = { cases: [{ file: 'qa/cases/a.md', text: failing }], runs: [], bugs: [], missed: [{ file: 'qa/reports/missed-a.md', text: REPORT }, { file: 'qa/reports/missed-b.md', text: REPORT.replace('Still there:', 'Not there any more:') }] };
  const md = toMarkdown(collect(files), { date: '2026-12-23' });
  assert.match(md, /Bugs that reached users and are still in the app \| 1 \|/); assert.match(md, /this first\n\n- \*\*Comment loses[^\n]* · reached users, still in the app when last checked · SHOP-42/); assert.match(md, /- \*\*123\*\* · seen when the case was written, not run yet · TC-A-001/);
  const ran = toMarkdown(collect({ ...files, missed: [], runs: [{ file: 'a', text: RUN('qa/cases/a.md', '2026-12-22', '2.0', [['TC-A-001', 'passed'], ['TC-A-011', 'passed']]) }] }), { date: '2026-12-23' });
  assert.match(ran, /\*\*Note\*\* · passed, but look at it · TC-A-001 One/);
  const clean = toMarkdown(collect({ ...files, missed: [], runs: [{ file: 'a', text: RUN('qa/cases/a.md', '2026-12-22', '2.0', [['TC-A-001', 'passed'], ['TC-A-011', 'passed']], '') }] }), { date: '2026-12-23' });
  assert.match(clean, /no failed or blocked case and no open bug/);
});

test('test summary page: safe HTML, written next to the text, refused when a text holds an email', () => {
  assert.match(toHtml('# A <b>\n\n- x & **y**\n\n| H |\n|---|\n| <script> |\n'), /<h1>A &lt;b&gt;<\/h1>\n<ul>\n<li>x &amp; <strong>y<\/strong><\/li>\n<\/ul>[\s\S]*<td>&lt;script&gt;<\/td>/);
  const dir = copy(), s = 'plugins/reconqa/scripts/test-summary.mjs';
  const r = node([s, '--project', dir, '--title', 'Demo']);
  assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /14 of 37: 13 passed, 1 failed/);
  assert.equal(node([s, '--project', dir, '--since', 'soon']).status, 2);
  const f = join(dir, 'qa', 'bugs', 'password-counter-shows-20.md');
  writeFileSync(f, readFileSync(f, 'utf8').replace(/^# .*/m, '# Seen by anna@corp.example'));
  const bad = node([s, '--project', dir]); assert.equal(bad.status, 1); assert.match(bad.stderr, /real email/);
});

test('dates are the date where the user is, not in UTC', () => {
  const early = "import('./plugins/reconqa/scripts/lib/today.mjs').then((m) => console.log(m.today(new Date('2026-12-23T20:50:00Z'))))";
  for (const [TZ, want] of [['Asia/Kolkata', '2026-12-24'], ['America/New_York', '2026-12-23']]) {
    assert.equal(spawnSync(process.execPath, ['-e', early], { env: { ...process.env, TZ }, encoding: 'utf8' }).stdout.trim(), want, TZ);
  }
});
