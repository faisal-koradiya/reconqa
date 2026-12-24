#!/usr/bin/env node
// Run report checker: is a /reconqa:run-cases report complete and consistent with its cases file?
//   node check-run.mjs --project <dir> <report.md> [--cases <cases.md>] [--csv <out.csv>] [--old]
// --old: a report from before 1.0.1 (no "Also seen" section, no exact-text check).
// Checks: header fields; every case of the cases file (or of the "Selected" line) is in the report, and every case in
// the report exists in the cases file with the same number of
// steps; step results are valid; steps after a blocked one are "not run"; ran steps have an
// Actual; the case result follows from its steps; summary table and counts agree; failed and
// blocked cases have evidence files that exist; failed cases point to draft-bug.
// --csv writes one row per case for import into a test management tool (only when clean).
// Exit 0 = clean, 1 = problems (with line numbers), 2 = usage/config error.
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { load, looksSecret, looksAssignedSecret } from './lib/kit.mjs';
import { parseCases } from './check-cases.mjs';
import { cells, csvCell, BOM } from './lib/table.mjs';
import { isMain } from './lib/paths.mjs';

const STEP = ['pass', 'fail', 'blocked', 'observed', 'not run'];
const CASE = ['passed', 'failed', 'blocked', 'not run'];

export function parseRun(text) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const run = { header: {}, totals: null, summary: [], sections: [], lines };
  let cur = null, inSummary = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    for (const m of line.matchAll(/\*\*(Cases|Selected|Atlas|Environment|Version|Date):\*\*\s*([^·]+?)\s*(?=·|$)/g)) run.header[m[1].toLowerCase()] = m[2].trim();
    const t = line.match(/^\*\*Result:\*\*\s*(\d+) passed · (\d+) failed · (\d+) blocked · (\d+) not run\s*$/);
    if (t && !cur) { run.totals = { passed: +t[1], failed: +t[2], blocked: +t[3], 'not run': +t[4], line: i + 1 }; continue; }
    if (/^\|\s*Case\s*\|\s*Result\s*\|/.test(line)) { inSummary = true; continue; }
    if (inSummary) {
      if (!line.startsWith('|')) { inSummary = false; } else if (!/^\|\s*-/.test(line)) {
        const [id, result, step, note] = cells(line);
        run.summary.push({ id, result, step, note, line: i + 1 });
        continue;
      } else continue;
    }
    const h = line.match(/^##\s+(\S+)\s+(.*)$/);
    if (h && !/^(?:Test data|Also seen)\b/i.test(`${h[1]} ${h[2]}`)) { cur = { id: h[1], title: h[2].trim(), line: i + 1, result: null, rows: [], evidence: null, next: null }; run.sections.push(cur); continue; }
    if (/^##\s/.test(line)) { cur = null; continue; }
    if (!cur) continue;
    const r = line.match(/^\*\*Result:\*\*\s*(.+?)\s*$/);
    if (r) cur.result = { value: r[1], line: i + 1 };
    const row = line.match(/^\|\s*(\d+)\s*\|/);
    if (row) { const [n, result, actual = ''] = cells(line); cur.rows.push({ n: +n, result, actual, line: i + 1 }); }
    const ev = line.match(/^\*\*Evidence:\*\*\s*(.*)$/);
    if (ev) cur.evidence = { text: ev[1].trim(), line: i + 1 };
    const nx = line.match(/^\*\*Next:\*\*\s*(.*)$/);
    if (nx) cur.next = { text: nx[1].trim(), line: i + 1 };
  }
  return run;
}

export function caseResult(rows) {
  const r = rows.map((x) => x.result);
  if (r.includes('fail')) return 'failed';
  if (r.includes('blocked')) return 'blocked';
  if (r.length && r.every((x) => x === 'not run')) return 'not run';
  return 'passed';
}

const PATHS = /(?:^|[\s,;(])((?:[\w.-]+\/)*[\w.-]+\.(?:png|jpe?g|webp|gif))(?=$|[\s,;)])/gi;

// The files an Evidence line names: plain, in `backticks`, as a [link](path), or with a space in the name (then the file must exist).
export function evidenceFiles(text, dir = '.') {
  const out = [], take = (_, a, b) => { out.push((a ?? b).trim()); return ' , '; };
  let rest = text.replace(/`([^`]+\.(?:png|jpe?g|webp|gif))`|\]\(<?([^)>]+\.(?:png|jpe?g|webp|gif))>?\)/gi, take);
  rest = rest.split(/([,;])/).map((p) => { const f = p.trim(); if (/\s/.test(f) && /\.(?:png|jpe?g|webp|gif)$/i.test(f) && existsSync(join(dir, f))) { out.push(f); return ''; } return p; }).join('');
  return [...out, ...[...rest.matchAll(PATHS)].map((m) => m[1])];
}

// «…» texts a passed step must show word for word; not those an Expected says are absent or currently wrong.
const EXCUSED = /per ticket|currently fails|\b(?:no|not|never|without|isn'?t|doesn'?t|gone|disappears?|instead of)\b/i;
const sameText = (s) => s.replace(/\s+/g, ' ').trim();

export function checkRun(text, { casesText, projectDir = '.', old = false, target = null } = {}) {
  const run = parseRun(text);
  const problems = [];
  const bad = (line, msg) => problems.push({ line, msg });
  for (const k of ['cases', 'environment', 'version', 'date']) if (!run.header[k]) bad(1, `header: **${k[0].toUpperCase() + k.slice(1)}:** is missing`);
  if (run.header.date && !/^\d{4}-\d{2}-\d{2}$/.test(run.header.date)) bad(1, 'header: Date must be YYYY-MM-DD');
  if (!run.totals) bad(1, 'missing the "**Result:** n passed · n failed · n blocked · n not run" line');
  if (!run.sections.length) bad(1, 'no case sections ("## <case id> <title>")');

  const cases = casesText ? new Map(parseCases(casesText).map((c) => [c.id, c])) : null;
  if (cases && !old) {
    const picked = run.header.selected?.match(/[^\s,;]+/g), want = picked && !/^all\b/i.test(run.header.selected) ? picked : [...cases.keys()];
    const wrong = want.filter((id) => !cases.has(id)), left = want.filter((id) => cases.has(id) && !run.sections.some((s) => s.id === id));
    if (wrong.length) bad(1, `header: **Selected:** names case(s) that are not in the cases file: ${wrong.join(', ')}`);
    if (left.length) bad(1, `${left.length} case(s) of the cases file are not in this report: ${left.join(', ')}. Run them now, or give each a section with every step "not run" and the reason in the summary note. Only if the user asked for certain cases: list those in the header as **Selected:** <ids>`);
  }
  const counts = { passed: 0, failed: 0, blocked: 0, 'not run': 0 };
  const results = new Map();
  for (const s of run.sections) {
    const src = cases?.get(s.id);
    if (cases && !src) bad(s.line, `${s.id}: not in the cases file`);
    if (src && src.rows.length !== s.rows.length) bad(s.line, `${s.id}: ${s.rows.length} step result(s), the case has ${src.rows.length} step(s)`);
    let stopped = false, held = false;
    s.rows.forEach((row, idx) => {
      if (row.n !== idx + 1) bad(row.line, `${s.id}: step numbers must run 1, 2, 3...`);
      if (!STEP.includes(row.result)) { bad(row.line, `${s.id} step ${row.n}: result "${row.result}" must be one of ${STEP.join(', ')}`); return; }
      if (held && row.result !== 'not run') bad(row.line, `${s.id} step ${row.n}: steps after a blocked step must be "not run"`);
      if (row.result === 'blocked') held = true;
      if (['fail', 'blocked'].includes(row.result)) stopped = true;
      if (row.result === 'not run' && !stopped && s.rows.some((x) => x.result !== 'not run')) bad(row.line, `${s.id} step ${row.n}: "not run" although no step before it failed: run it, or mark it blocked with the reason`);
      const want = src?.rows[idx]?.expected ?? '';
      if (!old && row.result === 'pass' && !EXCUSED.test(want.replace(/«[^»]*»/g, '«»'))) { // a "not" inside the app's own text excuses nothing
        const gone = [...want.matchAll(/«([^»]+)»/g)].map((m) => sameText(m[1])).filter((q) => !sameText(row.actual).includes(q));
        if (gone.length) bad(row.line, `${s.id} step ${row.n}: "pass", but Actual does not show ${gone.map((q) => `«${q}»`).join(', ')}. Look at the page again: write the exact text it shows, or mark the step fail`);
      }
      if (!old && row.result === 'pass' && /currently fails/i.test(want) && !/\bdata of (?:mismatch )?row \d+/i.test(row.actual)) bad(row.line, `${s.id} step ${row.n}: "pass", but the case says this currently fails. Try it once more with the data that showed the problem (the mismatch row). Still wrong: mark it fail. Right: write "tried with the data of row <n>: <what it shows>" in Actual`);
      if (!old && row.result === 'observed' && /currently fails/i.test(want)) bad(row.line, `${s.id} step ${row.n}: this step says what is right ("currently fails"), so "observed" would hide a known problem: mark it pass, fail or blocked`);
      if (!old && row.result === 'not run' && !held && stopped && !row.actual) bad(row.line, `${s.id} step ${row.n}: run it if it can still be done as written after the failed step, or say in Actual why it can't ("no record was saved")`);
      if (row.result !== 'not run' && !row.actual) bad(row.line, `${s.id} step ${row.n}: Actual is empty; say what the app did`);
    });
    const expected = caseResult(s.rows);
    if (!s.result) bad(s.line, `${s.id}: missing **Result:**`);
    else if (s.result.value !== expected) bad(s.result.line, `${s.id}: result "${s.result.value}" but its steps make it "${expected}"`);
    if (CASE.includes(expected)) counts[expected]++;
    results.set(s.id, { section: s, result: expected });
    if (['failed', 'blocked'].includes(expected)) {
      const files = s.evidence ? evidenceFiles(s.evidence.text, projectDir) : [];
      const said = s.evidence?.text ?? '';
      const noPicture = (target === 'api' && /\b(?:GET|POST|PUT|PATCH|DELETE)\b.*\b\d{3}\b/.test(said)) || (expected === 'blocked' && /^no screenshot: \S.{8,}/i.test(said));
      if (!files.length && !noPicture) bad(s.evidence?.line ?? s.line, `${s.id}: ${expected} needs **Evidence:** with a screenshot path${target === 'api' ? ', or the request and its status ("POST /api/users → 500")' : ''}${expected === 'blocked' ? ', or "no screenshot: <why>"' : ''}`);
      for (const f of files) if (!existsSync(join(projectDir, f))) bad(s.evidence.line, `${s.id}: evidence file not found: ${f}`);
    }
    if (expected === 'failed') {
      for (const { n: step } of s.rows.filter((r) => r.result === 'fail')) if (!new RegExp(`draft-bug ${s.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} step ${step}\\b`).test(s.next?.text ?? '')) bad(s.next?.line ?? s.line, `${s.id}: add "**Next:** /reconqa:draft-bug ${s.id} step ${step}" (every failed step, on one line)`);
    }
  }
  if (!old && !/^##\s+Also seen\b[^\n]*\n+\s*[-*]\s+\S/im.test(run.lines.join('\n'))) bad(1, 'add "## Also seen": everything odd you noticed that no case checks (an error in the console, a wrong label, a failure that went away on the second try), or "- none"');
  const seen = new Set();
  for (const r of run.summary) {
    seen.add(r.id);
    const got = results.get(r.id);
    if (!got) { bad(r.line, `summary: ${r.id} has no section below`); continue; }
    if (r.result !== got.result) bad(r.line, `summary: ${r.id} says "${r.result}", its section says "${got.result}"`);
    if (got.result !== 'passed' && !r.note) bad(r.line, `summary: ${r.id} is ${got.result}; add a short note why`);
    if (got.result === 'passed' && got.section.rows.some((x) => x.result === 'observed') && !r.note) bad(r.line, `summary: ${r.id} has an observed step; add a short note saying what to look at`);
    const firstBad = got.section.rows.find((x) => ['fail', 'blocked'].includes(x.result))?.n;
    const failed = got.section.rows.filter((x) => x.result === 'fail').map((x) => x.n);
    if (!old && failed.length > 1 && failed.some((n) => !new RegExp(`\\b${n}\\b`).test(r.note ?? ''))) bad(r.line, `summary: ${r.id} failed at steps ${failed.join(', ')}: the note says what went wrong at each ("step ${failed[0]}: …; step ${failed[1]}: …")`);
    if (firstBad && String(r.step) !== String(firstBad)) bad(r.line, `summary: ${r.id} failed or blocked step should be ${firstBad}`);
  }
  for (const id of results.keys()) if (!seen.has(id)) bad(results.get(id).section.line, `${id}: missing from the summary table`);
  if (run.totals) for (const k of CASE) if (run.totals[k] !== counts[k]) bad(run.totals.line, `Result line says ${run.totals[k]} ${k}, the sections give ${counts[k]}`);
  run.lines.forEach((l, i) => { if (looksSecret(l) || looksAssignedSecret(l) || /[?&](?:\w*token|code|key|api_?key|secret|sig(?:nature)?|session\w*|password)=[^\s&"'»)]{4,}/i.test(l)) bad(i + 1, 'something like a token or key is written here: remove it, and write addresses without the part after "?"'); });
  // Passwords don't belong in a run report, even throwaway ones.
  let inData = false;
  run.lines.forEach((l, i) => {
    if (/^##\s/.test(l)) inData = /^##\s+Test data/i.test(l);
    if (inData && /password\W+(?!(as|not|from|generated|in)\b)\S*[\d#!@$%^&*]\S*/i.test(l)) bad(i + 1, 'a password seems to be written here; remove it');
  });
  return { problems, run, results };
}

export function toCsv(results) {
  const rows = [['case_id', 'title', 'result', 'failed_or_blocked_step', 'actual', 'evidence']];
  for (const [id, { section, result }] of results) {
    const badRows = section.rows.filter((r) => ['fail', 'blocked'].includes(r.result));
    rows.push([id, section.title, result, badRows.map((r) => r.n).join(', '), badRows.length > 1 ? badRows.map((r) => `step ${r.n}: ${r.actual}`).join(' / ') : badRows[0]?.actual ?? '', section.evidence?.text ?? '']);
  }
  return rows.map((r) => r.map((c) => csvCell(c.replace(/«|»/g, '"'))).join(',')).join('\n') + '\n';
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const project = opt('--project') ?? '.';
  let casesFile = opt('--cases');
  const csvOut = opt('--csv');
  const oi = args.indexOf('--old'), old = oi >= 0; if (old) args.splice(oi, 1);
  const file = args[0];
  if (!file) { console.error('usage: check-run.mjs --project <dir> <report.md> [--cases <cases.md>] [--csv <out.csv>]'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const text = readFileSync(file, 'utf8');
  casesFile ??= parseRun(text).header.cases;
  const casesPath = casesFile && (existsSync(casesFile) ? casesFile : join(project, casesFile));
  if (!casesPath || !existsSync(casesPath)) { console.error(`Cases file not found: ${casesFile ?? '(none in header)'}`); process.exit(2); }
  const { problems, results } = checkRun(text, { casesText: readFileSync(casesPath, 'utf8'), projectDir: project, old, target: config.app?.target });
  for (const p of problems) console.error(`${file}:${p.line}: ${p.msg}`);
  if (problems.length) { console.error(`\n${problems.length} problem(s).`); process.exit(1); }
  if (csvOut) writeFileSync(csvOut, BOM + toCsv(results));
  const c = { passed: 0, failed: 0, blocked: 0, 'not run': 0 };
  for (const { result } of results.values()) c[result]++;
  const look = [...results.values()].filter((r) => r.result === 'passed' && r.section.rows.some((x) => x.result === 'observed')).length;
  console.log(`Run report OK: ${results.size} case(s): ${c.passed} passed${look ? ` (${look} of them with something only a person can judge)` : ''}, ${c.failed} failed, ${c.blocked} blocked, ${c['not run']} not run.${csvOut ? ` CSV: ${csvOut}` : ''}`);
}
