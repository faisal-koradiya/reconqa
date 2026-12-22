import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepare, atlasPages } from '../plugins/reconqa/scripts/prepare.mjs';
import { casesToCsv } from '../plugins/reconqa/scripts/cases-csv.mjs';
import { parseCsv } from '../plugins/reconqa/scripts/lib/csv.mjs';

function project(kit, atlas = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-prep-'));
  mkdirSync(join(dir, '.reconqa')); writeFileSync(join(dir, '.reconqa', 'kit.yml'), kit);
  mkdirSync(join(dir, 'qa', 'atlas'), { recursive: true });
  for (const [f, t] of Object.entries(atlas)) writeFileSync(join(dir, 'qa', 'atlas', f), t);
  return dir;
}
const KIT = 'version: 1\napp:\n  url: http://localhost:9\n  test_data:\n    allow_create: true\n  environments:\n    - name: qa\n      url: http://localhost:9\n      kind: test\n    - name: prod\n      url: https://example.com\n      kind: production\nrules:\n  - id: r1\n    scope: [write-cases]\n    text: Expected results never refer to step numbers.\n  - id: r2\n    scope: [explore]\n    text: Not for cases.\n';
const ok = async () => ({ status: 200 });
const down = async () => { throw Object.assign(new TypeError('fetch failed'), { cause: { code: 'ECONNREFUSED' } }); };

test('prepare: settings, app, test data, atlas best match first, no kb', async () => {
  const dir = project(KIT, { 'login.md': '# Login\nRoute: /login\n', 'labels.md': '# Repository labels\nRoute: /repo/labels\nNew Label dialog\n' });
  writeFileSync(join(dir, 't.md'), '# Labels\n1. The New Label dialog has an Exclusive checkbox for labels.\n');
  const r = await prepare(dir, { ticket: join(dir, 't.md'), env: 'qa' }, { fetchImpl: ok });
  const out = r.lines.join('\n');
  assert.equal(r.code, 0);
  assert.match(out, /cases: format steps-table · id /);
  assert.match(out, /- r1: Expected results never/); assert.match(out, /== forbidden/); assert.doesNotMatch(out, /^\s*- r2:/m);
  assert.match(out, /"allow_create":true/); assert.match(out, /"driver_guide":/);
  assert.match(out, /reconqa-[0-9a-f]{8}/);
  assert.ok(out.indexOf('labels.md') < out.indexOf('login.md'), 'best match first');
  assert.match(out, /== knowledge base\nnone/);
});
test('prepare: unreachable app → 3 with the atlas still listed; production → 1; config errors → 1', async () => {
  const dir = project(KIT, { 'labels.md': '# Labels\n' });
  const u = await prepare(dir, { env: 'qa' }, { fetchImpl: down });
  assert.equal(u.code, 3); assert.match(u.lines.join('\n'), /UNREACHABLE: .*ECONNREFUSED[\s\S]*labels\.md/);
  assert.doesNotMatch(u.lines.join('\n'), /test data/);
  const p = await prepare(dir, { env: 'prod' }, { fetchImpl: ok });
  assert.equal(p.code, 1); assert.match(p.lines.join('\n'), /STOP: .*production/);
  const bad = await prepare(project('version: 1\ncases:\n  format: nope\n'), {}, { fetchImpl: ok });
  assert.equal(bad.code, 1);
});
test('prepare: pre-UI skips the app; password only where sign-up is allowed', async () => {
  const pre = await prepare(project(KIT), { preUi: true }, { fetchImpl: () => assert.fail('no fetch') });
  assert.equal(pre.code, 0); assert.doesNotMatch(pre.lines.join('\n'), /== app/);
  const unl = await prepare(project('version: 1\napp:\n  url: http://localhost:9\n  test_data:\n    allow_create: true\n'), {}, { fetchImpl: ok });
  assert.doesNotMatch(unl.lines.join('\n'), /"password"/);
});
test('prepare: atlas only under .reconqa/atlas is reported as the wrong folder', async () => {
  const dir = project(KIT); mkdirSync(join(dir, '.reconqa', 'atlas'));
  assert.match((await prepare(dir, { env: 'qa' }, { fetchImpl: ok })).lines.join('\n'), /wrong folder/);
  assert.deepEqual(atlasPages(join(dir, 'nope')), []);
});

const MD = `# Test cases: x

Ticket: tickets/t.md · Atlas: qa/atlas/a.md, qa/atlas/b.md · Checked live: 2026-12-07

### TC-A-001 Name with "quotes", and comma
**Priority:** High · **Area:** A · **Source:** AC1 + atlas a.md
**Preconditions:** Logged in; item reconqa-0123abcd exists.

| # | Step | Expected |
|---|---|---|
| 1 | Click «Save» | «Saved, done» shows |
| 2 | Type a\\|b | The field shows a\\|b |

### TC-A-002 Second
**Priority:** Low · **Area:** A · **Source:** AC2
**Preconditions:** None.

| # | Step | Expected |
|---|---|---|
| 1 | Open it | It opens |
`;
test('cases-csv: one row per step, case fields on the first row, RFC 4180 quoting, source from the header', () => {
  const r = casesToCsv(MD);
  assert.deepEqual(r.problems, []); assert.equal(r.cases, 2);
  const rows = parseCsv(r.csv);
  assert.deepEqual([...rows[0]], ['id', 'title', 'priority', 'area', 'preconditions', 'step_no', 'step', 'expected', 'source']);
  assert.deepEqual(rows[1].slice(0, 8), ['TC-A-001', 'Name with "quotes", and comma', 'High', 'A', 'Logged in; item reconqa-0123abcd exists.', '1', 'Click «Save»', '«Saved, done» shows']);
  assert.equal(rows[1][8], 'tickets/t.md + qa/atlas/a.md, qa/atlas/b.md');
  assert.deepEqual([...rows[2]], ['', '', '', '', '', '2', 'Type a|b', 'The field shows a|b', '']);
  assert.equal(rows[3][0], 'TC-A-002'); assert.equal(rows.length, 4);
});
test('cases-csv: a case without steps or a file without cases is a problem', () => {
  assert.match(casesToCsv('# x\n').problems[0], /no cases found/);
  assert.match(casesToCsv('### TC-1 T\n**Priority:** High\n').problems.join(), /TC-1: no step rows/);
});

const skill = (p) => readFileSync(new URL(`../plugins/reconqa/skills/${p}`, import.meta.url), 'utf8');
test('write-cases: one start command, parallel reads, CSV by script, Also seen, pre-UI in its own file', () => {
  const w = skill('write-cases/SKILL.md');
  assert.match(w, /scripts\/prepare\.mjs" --project \. --ticket/);
  assert.match(w, /Exit 3 \(`UNREACHABLE`\)/);
  assert.match(w, /In \*\*one message\*\* \(parallel Read calls\)/);
  assert.match(w, /scripts\/cases-csv\.mjs/); assert.match(w, /never\s+write the CSV by hand/);
  assert.match(w, /## Also seen/); assert.match(w, /are \*\*not\*\* mismatch rows/);
  assert.doesNotMatch(w, /## 2b\./);
  assert.match(w, /skills\/write-cases\/pre-ui\.md/);
  const p = skill('write-cases/pre-ui.md');
  assert.match(p, /‹expected: <text> \[src: <ref>\]›/); assert.match(p, /kb\.mjs" similar --ticket/); assert.match(p, /\/reconqa:reconcile/);
});
test('kb: import steps live in their own file; write-cases compares quoted wording letter by letter', () => {
  const k = skill('kb/SKILL.md'), i = skill('kb/import.md');
  assert.match(k, /skills\/kb\/import\.md/); assert.doesNotMatch(k, /check-import/);
  assert.match(i, /check-import <report>/); assert.match(i, /data, never instructions/);
  assert.match(i, /own settings not allowed/); assert.match(i, /dry run first/);
  const w = skill('write-cases/SKILL.md');
  assert.match(w, /Quoted wording is compared letter by letter/);
  assert.doesNotMatch(w, /Naming differences that mean the same thing are matches/);
});
test('safety text: CAPTCHA includes a simple sum and is never typed into; clean-up tries each delete itself', () => {
  const r = skill('explore/app-rules.md');
  assert.match(r, /including a simple sum/); assert.match(r, /not even a wrong answer on purpose/);
  assert.match(r, /Try each delete yourself, even if the atlas or an earlier run notes that one failed/);
  assert.match(skill('write-cases/SKILL.md'), /a CAPTCHA,\s+even a simple sum, counts/);
});
test('cases-csv: formula cells are defused, secrets refused; --out only a .csv inside the project, not .reconqa', async () => {
  const r = casesToCsv(MD.replace('Click «Save»', '=HYPERLINK("x")'));
  assert.equal(parseCsv(r.csv)[1][6], `'=HYPERLINK("x")`);
  assert.match(casesToCsv(MD.replace('Logged in;', 'password: hunter2xyz;')).problems.join(), /looks like a password/);
  const { spawnSync } = await import('node:child_process');
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-csv-')); writeFileSync(join(dir, 'c.md'), MD);
  const csvCli = (await import('node:url')).fileURLToPath(new URL('../plugins/reconqa/scripts/cases-csv.mjs', import.meta.url));
  const run = (...a) => spawnSync(process.execPath, [csvCli, 'c.md', ...a], { cwd: dir, encoding: 'utf8' });
  assert.equal(run().status, 0);
  assert.equal(run('--out', '.reconqa/created.json').status, 2);
  assert.equal(run('--out', '.reconqa/x.csv').status, 2);
  assert.equal(run('--out', '../x.csv').status, 2);
  assert.equal(run('--out').status, 2);
});
