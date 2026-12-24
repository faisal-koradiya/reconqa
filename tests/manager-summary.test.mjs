// The page for a manager: right numbers on made-up releases whose numbers are known before, and nothing serious left out.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { collect, toMarkdown, toHtml } from '../plugins/reconqa/scripts/test-summary.mjs';
const SCRIPT = fileURLToPath(new URL('../plugins/reconqa/scripts/test-summary.mjs', import.meta.url));
const KIT = 'version: 1\napp:\n  url: http://localhost:1\n  environments:\n    - name: local\n      url: http://localhost:1\n      kind: local\ncapabilities:\n  tracker:\n    tool: none\n';
const caseText = (id, p = 'High') => `### ${id} Case ${id}\n**Priority:** ${p}\n\n| # | Step | Expected |\n|---|---|---|\n| 1 | a | b |\n\n`;
const casesFile = (name, ids, p) => `# Test cases: ${name}\n\n${ids.map((i) => caseText(i, p)).join('')}`;
const runFile = (file, date, rows, version = '1') => `# Test run: x\n\n**Cases:** ${file} · **Environment:** local · **Version:** ${version} · **Date:** ${date}\n\n| Case | Result | Failed or blocked step | Note |\n|---|---|---|---|\n${rows.map(([i, r, n = '']) => `| ${i} | ${r} | | ${n} |`).join('\n')}\n`;
const breakFile = (area, date, rows) => `# Break report: ${area} (${date})\nActions used: 9 of 99\n\n## Findings\n| # | Severity | What I did | What happened | Evidence | Repeated |\n|---|---|---|---|---|---|\n${rows.map(([s, w, r = 'yes'], i) => `| ${i + 1} | ${s} | 1. x | ${w} | e | ${r} |`).join('\n')}\n\n## Held up well\n- x\n`;
function page(files, ...args) {
  const d = mkdtempSync(join(tmpdir(), 'mgr-')); const all = { '.reconqa/kit.yml': KIT, ...files };
  for (const [f, t] of Object.entries(all)) { mkdirSync(dirname(join(d, f)), { recursive: true }); writeFileSync(join(d, f), t); }
  const r = spawnSync('node', [SCRIPT, '--project', d, ...args.map((a) => (a.endsWith('.md') ? join(d, a) : a))], { encoding: 'utf8', cwd: d });
  const name = r.status === 0 ? readdirSync(join(d, 'qa/reports')).find((f) => /^test-summary.*\.md$/.test(f)) : null;
  return { code: r.status, err: r.stderr, md: name ? readFileSync(join(d, 'qa/reports', name), 'utf8') : '', html: name ? readFileSync(join(d, 'qa/reports', name.replace(/md$/, 'html')), 'utf8') : '' };
}
const counts = (md) => { const m = md.match(/\| Test cases run \| (\d+) of (\d+): (\d+) passed, (\d+) failed, (\d+) blocked, (\d+) not run yet \|/); return m.slice(1).map(Number); };

test('200 made-up releases: totals, table and list of failures match numbers known before', () => {
  let seed = 20261224; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return Math.floor((seed / 2147483648) * n); };
  for (let round = 0; round < 200; round++) {
    const cases = [], runs = [], truth = [];
    for (let t = 0; t < 1 + rnd(8); t++) {
      const file = `qa/cases/t${t}.md`, ids = Array.from({ length: 1 + rnd(9) }, (_, i) => `TC-T${t}-${String(i + 1).padStart(3, '0')}`), state = Object.fromEntries(ids.map((i) => [i, 'not run']));
      cases.push({ file, text: casesFile(`Ticket ${t}`, ids) });
      for (let r = 0; r < rnd(4); r++) {
        const rows = ids.filter(() => rnd(3)).map((i) => [i, ['passed', 'failed', 'blocked', 'not run'][rnd(4)]]); if (!rows.length) continue;
        runs.push({ file: `t${t}-2026-12-${10 + r}.md`, text: runFile(file, `2026-12-${10 + r}`, rows) });
        for (const [i, x] of rows) if (x !== 'not run' && !(x === 'blocked' && ['passed', 'failed'].includes(state[i]))) state[i] = x;
      }
      truth.push({ t, state });
    }
    // the reports arrive in any order
    const md = toMarkdown(collect({ cases, runs: runs.sort(() => rnd(3) - 1), bugs: [] }), { date: '2026-12-24' });
    const n = (x, s = truth) => s.flatMap((q) => Object.values(q.state)).filter((v) => v === x).length, total = truth.flatMap((q) => Object.keys(q.state)).length;
    assert.deepEqual(counts(md), [total - n('not run'), total, n('passed'), n('failed'), n('blocked'), n('not run')], `round ${round}`);
    for (const q of truth) assert.ok(md.includes(`| Ticket ${q.t} | ${Object.keys(q.state).length} | ${n('passed', [q])} | ${n('failed', [q])} | ${n('blocked', [q])} | ${n('not run', [q])} |`), `round ${round} ticket ${q.t}`);
    const failed = truth.flatMap((q) => Object.entries(q.state).filter(([, v]) => v === 'failed').map(([i]) => i)).sort();
    assert.deepEqual([...md.matchAll(/^- failed[^·\n]* · (\S+)/gm)].map((m) => m[1]).sort(), failed, `round ${round}: every failure is on the page once`);
  }
});

test('a failed case that was deleted from its file is still named', () => {
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'passed'], ['TC-A-009', 'failed', 'money lost']]) });
  assert.match(md, /- \*\*Money lost\*\* · failed on 2026-12-20, but the case is no longer in its file · TC-A-009 \(A\)/);
});

test('break tests: critical first, minor counted, the newest per area; an older serious one is named', () => {
  const { md, html } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'x']]),
    'qa/breaks/items-2026-12-01.md': breakFile('Items', '2026-12-01', [['major', 'old one']]), 'qa/breaks/items-2026-12-20.md': breakFile('Items', '2026-12-20', [['minor', 'small'], ['critical', 'the list is down', 'seen once'], ['major', 'price is lost']]) });
  assert.match(md, /Problems from break tests \(odd and extreme input\) \| 3: 1 critical, 1 major, 1 minor/);
  assert.match(md, /this first\n\n- \*\*The list is down\*\* · break test, critical, seen once · Items\n/); assert.match(md, /- \*\*Price is lost\*\* · break test, major · Items/); assert.doesNotMatch(md, /old one/);
  assert.match(md, /\| Items \| 2026-12-20 \| 1 \| 1 \| 1 \| items-2026-12-20\.md \|/); assert.match(md, /earlier break test of Items \(2026-12-01: 1 critical or major\)/); assert.match(html, /<h2>Break tests<\/h2>/);
});

test('verify: confirmed problems and what was noticed on the way are on the page, closed ones are not', () => {
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/reports/verify-list.md': '# Verify: list.md (2026-12-24)\nChecked live: 2026-12-24.\n\n| # | Item | Verdict | What I did | What the app showed | Next |\n|---|---|---|---|---|---|\n| V1 | total is wrong | confirmed | x (2 of 2) | "Total: 0" [src: atlas:cart#M3] | z |\n| V2 | logo is cut | not reproduced | x (2 of 2) | y | z |\n\n## Also seen\n- wrong greeting [src: atlas:cart#M1]\n' });
  assert.match(md, /\*\*Total is wrong\*\* · confirmed from a list of suspected bugs · verify-list\.md/); assert.match(md, /\*\*Wrong greeting\*\* · noticed while checking a list/); assert.doesNotMatch(md, /logo is cut/);
});

test('--since keeps older bugs that are still open; more than 20 points are all on the page', () => {
  const ids = Array.from({ length: 25 }, (_, i) => `TC-A-${String(i + 1).padStart(3, '0')}`);
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ids), 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', ids.map((i) => [i, 'failed', `broken ${i}`])),
    'qa/bugs/m.md': '# Money is lost\n\n**Severity:** Critical · x\n\n- Reproduced: 2 of 2 attempts on 2026-12-01\n' }, '--since', '2026-12-15');
  assert.match(md, /\| Critical \| Money is lost \|/); assert.equal(new Set(md.match(/Broken TC-A-\d+/gi).map((x) => x.toLowerCase())).size, 25); assert.match(md, /5 more critical or high under "Everything else that was found"/);
});

test('subfolders are read, one file named twice counts once, two files with one name are kept apart', () => {
  const files = { 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/cases/s2/a.md': casesFile('B', ['TC-A-001', 'TC-B-002']), 'qa/runs/s2/r.md': runFile('qa/cases/s2/a.md', '2026-12-20', [['TC-A-001', 'failed', 'only B']]) };
  const { md } = page(files); assert.deepEqual(counts(md), [1, 3, 0, 1, 0, 2]); assert.match(md, /\| A \| 1 \| 0 \| 0 \| 0 \| 1 \|/); assert.match(md, /\| B \| 2 \| 0 \| 1 \| 0 \| 1 \|/);
  assert.deepEqual(counts(page(files, 'qa/cases/a.md', 'qa/cases/a.md').md), [0, 1, 0, 0, 0, 1]);
});

test('results typed by hand count; an unknown word is shown, never dropped; Windows files with a BOM work', () => {
  const crlf = (t) => `\uFEFF${t.replace(/\n/g, '\r\n')}`;
  const { md } = page({ 'qa/cases/a.md': crlf(casesFile('Umlaut ä', ['TC-A-001', 'TC-A-002', 'TC-A-003', 'TC-A-004'])), 'qa/runs/a.md': crlf(runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'Failed', 'x'], ['TC-A-002', 'skipped'], ['TC-A-003', '**Pass**'], ['TC-A-004', 'on hold']])) });
  assert.deepEqual(counts(md), [3, 4, 1, 1, 1, 1]); assert.match(md, /Could not be tested\n\n- TC-A-004 .*the run report says "on hold"/); assert.match(md, /\| Umlaut ä \| 4 /);
});

test('things that looked wrong while exploring are named as not judged', () => {
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/atlas/x.md': '# X (atlas)\n\n## Looks wrong\n- total is 0\n- typo\n\n## Notes\n' });
  assert.match(md, /- 2 things looked wrong while exploring \(qa\/atlas\/x\.md\); nobody has compared them with a ticket here/);
});

test('the web page holds every line of the text and lets nothing run', () => {
  const md = toMarkdown(collect({ cases: [{ file: 'a.md', text: casesFile('<img src=x onerror=alert(1)>', ['TC-A-001']) }], runs: [{ file: 'r.md', text: runFile('a.md', '2026-12-20', [['TC-A-001', 'failed', '<script>x</script> **bold** a & b']]) }], bugs: [] }), { date: '2026-12-24' });
  const html = toHtml(md); assert.doesNotMatch(html, /<script|<img/); assert.match(html, /default-src 'none'/);
  const plain = (s) => s.replace(/<style>[\s\S]*?<\/style>/, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, '');
  for (const l of md.split('\n').filter((x) => x.trim() && !/^\|[-|]+\|$/.test(x) && x !== '---')) assert.ok(plain(html).includes(l.replace(/^(#+|-) /, '').replace(/^\*(?!\*)(.+)\*$/, '$1').replace(/\*\*/g, '').replace(/\|/g, '').replace(/\s+/g, '')), l);
});

test('two cases about the same difference are one line, both named; the groups come in order of importance', () => {
  const text = casesFile('A', ['TC-A-001', 'TC-A-002']) + caseText('TC-A-003', 'Medium') + caseText('TC-A-004', 'Low');
  const { md } = page({ 'qa/cases/a.md': text, 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'wrong limit (see mismatch 2)'], ['TC-A-002', 'failed', 'wrong text (see mismatch 2)'], ['TC-A-003', 'failed', 'middle'], ['TC-A-004', 'failed', 'small']]) });
  assert.match(md, /this first\n\n- \*\*Wrong limit; wrong text\*\* · failed · TC-A-001 Case TC-A-001; TC-A-002 Case TC-A-002 \(A\)\n\n/);
  assert.match(md, /### Medium\n\n- \*\*Middle\*\*[^\n]*\n\n### Low\n\n- \*\*Small\*\*/); assert.deepEqual(counts(md), [4, 4, 0, 4, 0, 0]);
});

test('nothing run yet is said plainly, and things that looked wrong are not hidden behind "no failed case"', () => {
  const r = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/atlas/a.md': '# A (atlas)\n\n## Looks wrong\n- one\n- two\n' });
  assert.match(r.md, /this first\n\n- \*\*No test case has been run yet, so this page can't say whether the app works\.\*\* 2 things already looked wrong/);
  assert.doesNotMatch(r.md, /no failed or blocked case/);
});

test('a failed case whose bug report is Critical comes before the other failures; a known problem that passed is not at the bottom', () => {
  const run = runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'Wrong count'], ['TC-A-002', 'failed', 'A member can delete'], ['TC-A-003', 'passed', 'Only right with 28 rows (403, no text; mismatch 5)']]);
  const bug = '# A member can delete\n\n**Severity:** Critical · **Environment:** local\n**Found by:** TC-A-002 step 2 · **Atlas:** a.md\n';
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001', 'TC-A-002', 'TC-A-003']), 'qa/runs/a-2026-12-20.md': run, 'qa/bugs/a.md': bug });
  const top = md.split('## Look at this first')[1].split('\n## ')[0];
  assert.ok(top.indexOf('A member can delete') < top.indexOf('Wrong count')); assert.match(top, /Only right with 28 rows \(403, no text\)\*\* · passed, but look at it/);
});

test('a pointer to a mismatch row without brackets is dropped too', () => {
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001', 'TC-A-002']), 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'Steps 1 and 3 fail; step 2 observed. See mismatch 5.'], ['TC-A-002', 'failed', 'Wrong total; see mismatches 6 and 7']]) });
  assert.match(md, /\*\*Steps 1 and 3 fail; step 2 observed\.\*\* · failed/); assert.match(md, /\*\*Wrong total\*\* · failed/);
});

test('one problem found by a break test and by a case is one line, with the higher severity', () => {
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001', 'TC-A-002'], 'Low'), 'qa/runs/a.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'Double click saves two'], ['TC-A-002', 'failed', 'Small thing']]), 'qa/breaks/f-2026-12-20.md': breakFile('Form', '2026-12-20', [['major', 'Two records appear. (same as TC-A-001)'], ['major', 'Other. (same as TC-Z-009)']]) });
  assert.match(md, /this first\n\n- \*\*Double click saves two\*\* · failed, also in a break test · TC-A-001/); assert.doesNotMatch(md, /Two records appear/);
  assert.match(md, /Other\./, 'a case that is not on the page hides nothing');
});

test('failed and then passed without a version: says that it is unknown', () => {
  const none = 'not shown by the app';
  const { md } = page({ 'qa/cases/a.md': casesFile('A', ['TC-A-001']), 'qa/runs/a-1.md': runFile('qa/cases/a.md', '2026-12-20', [['TC-A-001', 'failed', 'x']], none), 'qa/runs/a-2.md': runFile('qa/cases/a.md', '2026-12-21', [['TC-A-001', 'passed']], none) });
  assert.match(md, /the app shows no version: fixed, or it comes and goes/i); assert.doesNotMatch(md, /same version/);
});
