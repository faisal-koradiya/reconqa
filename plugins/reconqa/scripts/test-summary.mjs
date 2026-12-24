#!/usr/bin/env node
// One-page test summary for people who don't read test cases: counted from the cases files, run reports and bug
// drafts. No AI, no verdict; nothing is sent.
//   node test-summary.mjs --project <dir> [--title "Release 4.2"] [--since YYYY-MM-DD] [<cases.md> ...]
// --since: only cases checked, runs and bugs from that day on. Writes <output.reports>/test-summary-<date>.md and .html.
// Exit 0 = written, 1 = nothing to report, or refused (a secret or real email in the text), 2 = usage/config.
import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { load, looksSecret, looksAssignedSecret } from './lib/kit.mjs';
import { kbContext } from './lib/kb.mjs';
import { sensitive } from './lib/import.mjs';
import { parseCases, mismatchRows } from './check-cases.mjs';
import { parseRun } from './check-run.mjs';
import { verdictRows } from './verify.mjs';
import { readText } from './lib/text-file.mjs';
import { findings } from './summary.mjs';
import { stripSummary } from './lib/summary-block.mjs';
import { isMain, inside, relPath, realPath } from './lib/paths.mjs';
import { today } from './lib/today.mjs';

const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
// "(see mismatch 2)" points into the cases file: it says nothing to the reader of this page.
const short = (s, max = 180) => { const t = String(s ?? '').replace(/\s*\[src:[^\]]*\]/g, '').replace(/\s*\((?:see )?mismatch(?:es)?(?: rows?)? \d+(?:(?:, | and )\d+)*\)/gi, '').replace(/\((?:see )?mismatch(?: row)? \d+, /gi, '(').replace(/[;,] (?:see )?mismatch(?:es)?(?: rows?)? \d+(?:(?:, | and )\d+)*(?=\))/gi, '').replace(/(^|[.;,]\s*)see (?:also )?mismatch(?:es)?(?: rows?)? \d+(?:(?:, | and )\d+)*\.?/gi, '$1').replace(/[;,]\s*$/, '').replace(/\s+/g, ' ').trim(); return t.length <= max ? t : `${t.slice(0, max).replace(/\s+\S*$/, '')} …`; };
const listed = (text, name) => (text.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^##\\s|(?![\\s\\S]))`, 'im'))?.[1] ?? '').split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l)).map((l) => l.replace(/^\s*[-*]\s+/, '').trim());

// What the app showed, from the mismatch row a case points to ("mismatch row 4"): fuller than the words in its Expected cell.
function rowText(text, k) {
  const n = k.rows.map((r) => r.expected.match(/mismatch\s+row\s+(\d+)/i)?.[1]).find(Boolean);
  return n ? mismatchRows(text).find((r) => r.cells[0] === n)?.app ?? '' : '';
}
// Second and third run of a day: "…-2.md", "…-3.md" come after "….md".
const nth = (f) => Number(f.match(/\d{4}-\d{2}-\d{2}-(\d+)\.md$/)?.[1] ?? 1);
// "`qa/cases/my notes.md` (first 5)" -> "my notes.md"
const fileOf = (x) => { const t = String(x ?? '').replace(/[`[\]<>]/g, ''); return (t.match(/^(.*?\.md)\b/i)?.[1] ?? t.split(/[\s(]/)[0]).split('/').pop().trim(); };
// Results somebody typed by hand ("Failed", "skipped") count too; an unknown word is never dropped without a word.
const resultOf = (s) => { const r = String(s.result ?? '').replace(/[*_`]/g, '').trim().toLowerCase();
  if (/^pass/.test(r)) return { ...s, result: 'passed' }; if (/^fail/.test(r)) return { ...s, result: 'failed' }; if (/^block/.test(r)) return { ...s, result: 'blocked' };
  return /^(not run|skip.*|-|–|)$/.test(r) ? { ...s, result: 'not run' } : { ...s, result: 'blocked', note: [`the run report says "${short(r, 40)}"`, s.note].filter(Boolean).join('; ') }; };
const rowOf = (x) => String(x ?? '').match(/mismatch(?: row)? (\d+)/i)?.[1] ?? '';
const pathOf = (x) => String(x ?? '').replace(/[`[\]<>]/g, '').replace(/\\/g, '/').replace(/^(.*?\.md)\b.*$/i, '$1').replace(/^\.\//, '').trim();
// Findings of /reconqa:break. The newest report of an area counts; what only an older one lists is named, not dropped.
function breakTests(files) {
  const all = files.map(({ file, text }) => {
    const t = text.replace(/\r\n?/g, '\n'), head = t.match(/^#\s+Break report:\s*(.+?)(?:\s*\((\d{4}-\d{2}-\d{2})\))?\s*$/m); if (!head) return null;
    const part = t.match(/^##\s+Findings\b[^\n]*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/mi)?.[1] ?? '';
    const rows = part.split('\n').filter((l) => /^\|/.test(l) && !/^\|\s*#\s*\|/.test(l) && !/^\|[\s:|-]+$/.test(l)).map((l) => l.replace(/^\||\|\s*$/g, '').split(/(?<!\\)\|/).map((c) => c.trim()));
    return { file, area: head[1], date: head[2] ?? file.match(/\d{4}-\d{2}-\d{2}/)?.[0] ?? '', findings: rows.map((c) => ({ n: c[0], severity: (c[1] ?? '').toLowerCase(), what: c[3] || c[2] || '', once: /seen once|^no\b/i.test(c[5] ?? '') })) };
  }).filter(Boolean).sort((a, b) => b.date.localeCompare(a.date) || nth(b.file) - nth(a.file));
  const newest = new Map();
  for (const r of all) { const k = r.area.toLowerCase(), top = newest.get(k); if (!top) newest.set(k, { ...r, older: [] }); else { const n = r.findings.filter((f) => f.severity !== 'minor').length; if (n) top.older.push({ date: r.date, file: r.file, n }); } }
  return [...newest.values()];
}
// Suspected problems that /reconqa:verify confirmed, and what it noticed on the way.
function verified(files) {
  return files.flatMap(({ file, text }) => { const t = text.replace(/\r\n?/g, '\n'); return verdictRows(t).rows.filter((r) => /^confirmed/.test(r.verdict)).map((r) => ({ file, id: r.id, text: r.item })).concat(listed(t, 'Also seen').filter((l) => !/^(none|nothing)\b/i.test(l)).map((l) => ({ file, id: '', text: l }))); });
}
// files: [{ file, text }] for cases, runs and bugs; fixed: Set of bug files the known-issues lists call fixed.
// missed: missed-bug reports (/reconqa:missed-bug); the ones that are still in the app count as open.
export function collect({ cases, runs, bugs, missed = [], breaks = [], verifies = [], atlas = [], names = cases.map((c) => c.file), fixed = new Set() }) {
  const parsed = runs.map((r) => { const p = parseRun(r.text); return { file: r.file, ...p, summary: p.summary.map(resultOf) }; }).sort((a, b) => (a.header.date ?? '').localeCompare(b.header.date ?? '') || nth(a.file) - nth(b.file) || a.file.localeCompare(b.file));
  const used = new Set();
  // Two files with one name in different folders: only the full path says which one was run.
  const twice = (f) => names.filter((c) => fileOf(c) === fileOf(f)).length > 1; // names: every cases file of the project, also those not asked for
  const tickets = cases.map(({ file, text: raw }) => {
    const text = stripSummary(raw.replace(/\r\n?/g, '\n')), ks = parseCases(text), f = findings(text);
    const mine = parsed.filter((r) => r.header.cases && fileOf(r.header.cases) === fileOf(file) && (!twice(file) || pathOf(r.header.cases) === pathOf(file)));
    const last = new Map();
    // A try that could not judge the case (not run, blocked) never hides what an earlier run found.
    for (const r of mine) {
      used.add(r.file);
      for (const s of r.summary) {
        const was = last.get(s.id), judged = ['passed', 'failed'].includes(was?.result);
        if (judged && s.result === 'blocked') { was.note = `${was.note ? `${was.note}; ` : ''}${was.result} on ${was.date}, blocked on ${r.header.date}${s.note ? `: ${s.note}` : ''}`; was.stale = true; continue; }
        // Failed and then passed on the same version: nobody fixed it in between, so it comes and goes.
        const back = s.result === 'passed' && was && was.version === r.header.version && (was.result === 'failed' || was.flaky) ? `failed on ${was.flaky ?? was.date}, passed on ${r.header.date}, ${/not shown/i.test(was.version ?? 'not shown') ? 'the app shows no version: fixed, or it comes and goes' : 'same version: it may come and go'}` : '';
        if (s.result !== 'not run' || !was) last.set(s.id, { ...s, note: [s.note, back].filter(Boolean).join('; '), flaky: back ? was.flaky ?? was.date : undefined, date: r.header.date, version: r.header.version, observed: (r.sections.find((x) => x.id === s.id)?.rows ?? []).some((x) => x.result === 'observed') });
      }
    }
    const n = { passed: 0, failed: 0, blocked: 0, 'not run': 0 };
    for (const k of ks) n[last.get(k.id)?.result ?? 'not run']++;
    // Differences that a failed (or expected to fail) case already shows on the page: not a second time as "may be a bug".
    const shown = new Set(ks.filter((k) => last.get(k.id)?.result !== 'passed').flatMap((k) => [rowOf(last.get(k.id)?.note), ...(k.rows.some((r) => /currently fails/i.test(r.expected)) ? [rowOf(k.rows.map((r) => r.expected).join(' '))] : [])]).filter(Boolean));
    return {
      file, title: (text.match(/^#\s+(?:Test cases:\s*)?(.+)$/m)?.[1] ?? file.split('/').pop().replace(/\.md$/, '')).trim(),
      checked: text.match(/Checked live:\s*([\d-]+)/)?.[1] ?? null, cases: ks.length, n,
      failed: ks.filter((k) => last.get(k.id)?.result === 'failed').map((k) => ({ id: k.id, title: k.title, priority: k.priority, note: last.get(k.id).note })),
      look: ks.filter((k) => last.get(k.id)?.result === 'passed' && last.get(k.id).note).map((k) => ({ id: k.id, title: k.title, priority: k.priority, known: /mismatch/i.test(last.get(k.id).note), note: last.get(k.id).note })),
      // From every run, newest first: a later run that stopped early must not hide what an earlier one noticed.
      seen: [...new Set([...mine].reverse().flatMap((r) => listed(r.lines.join('\n'), 'Also seen').filter((l) => !/^(none|nothing)\b/i.test(l))))],
      blocked: ks.filter((k) => last.get(k.id)?.result === 'blocked').map((k) => ({ id: k.id, title: k.title, note: last.get(k.id).note })),
      expected: ks.filter((k) => !['failed', 'passed'].includes(last.get(k.id)?.result) && k.rows.some((r) => /currently fails/i.test(r.expected))).map((k) => ({ id: k.id, title: k.title, priority: k.priority, row: rowOf(k.rows.map((r) => r.expected).join(' ')), again: last.get(k.id)?.result === 'blocked' ? last.get(k.id).note || 'blocked' : '',
        shows: rowText(text, k) || k.rows.map((r) => r.expected.match(/currently fails:?\s*(?:the app (?:shows|does)\s*)?(.*?)(?:,?\s*(?:see )?mismatch row.*)?\)?\s*$/i)?.[1]).find(Boolean) || '' })),
      gone: [...last.values()].filter((x) => ['failed', 'blocked'].includes(x.result) && !ks.some((k) => k.id === x.id)).map((x) => ({ id: x.id, result: x.result, note: x.note, date: x.date })),
      runs: [...new Set([...last.values()].filter((x) => x.result !== 'not run').map((x) => `${x.date}${x.version && !/not shown/i.test(x.version) ? `, version ${x.version}` : ''}`))],
      versions: [...new Set([...last.values()].map((x) => x.version).filter((v) => v && !/not shown/i.test(v)))],
      questions: f.questions.filter((q) => !q.bug), likely: [...f.questions.filter((q) => q.bug && !shown.has(q.cells?.[0])).map((q) => q.app || q.ticket), ...f.bugs],
      notChecked: listed(text, 'Not checked').filter((l) => !/^(none|nothing)\b/i.test(l)),
    };
  }).filter((t) => t.cases);
  const open = bugs.filter((b) => !fixed.has(b.file)).map((b) => ({
    file: b.file, title: (b.text.match(/^#\s+(.+)$/m)?.[1] ?? b.file).trim(), severity: b.text.match(/\*\*Severity:\*\*\s*([^·\n]+)/)?.[1].trim() ?? '?', from: b.text.match(/\*\*Found by:\*\*\s*([^·\n]+)/)?.[1].trim() ?? '', filed: /^Filed:\s*\S/m.test(b.text),
  }));
  const escaped = missed.filter((m) => /^Still there:/m.test(m.text)).map((m) => ({ id: m.text.match(/\*\*Bug:\*\*\s*([^\s·]+)/)?.[1] ?? '?', title: (m.text.match(/^#\s+(?:Missed bug:\s*)?(.+)$/m)?.[1] ?? m.file).trim() }));
  const lost = parsed.filter((r) => !used.has(r.file) && r.summary.length).map((r) => ({ file: r.file, cases: r.header.cases ?? '?', failed: r.summary.filter((s) => s.result === 'failed').map((s) => s.id) }));
  const looks = atlas.map((a) => ({ file: a.file, n: listed(a.text.replace(/\r\n?/g, '\n'), 'Looks wrong').filter((l) => !/^(none|nothing)\b/i.test(l)).length })).filter((a) => a.n);
  return { tickets, lost, bugs: open, escaped, fixed: bugs.length - open.length, breaks: breakTests(breaks), verified: verified(verifies), looks };
}

export function toMarkdown(d, { title = '', date, scale = [], priorities = ['Critical', 'High', 'Medium', 'Low'] } = {}) {
  const sum = (f) => d.tickets.reduce((s, t) => s + f(t), 0), T = d.tickets;
  const cases = sum((t) => t.cases), ran = cases - sum((t) => t.n['not run']);
  const cell = (s) => short(s, 120).replace(/\|/g, '/');
  const rank = (b) => { const i = scale.indexOf(b.severity); return i < 0 ? 99 : i; };
  const bugs = [...d.bugs].sort((a, b) => rank(a) - rank(b));
  const br = d.breaks ?? [], bf = br.flatMap((b) => b.findings), vf = d.verified ?? [], esc_ = d.escaped ?? [];
  const failedN = sum((t) => t.n.failed), seenN = sum((t) => t.expected.length), likelyN = sum((t) => t.likely.length), sev = (x) => bf.filter((f) => f.severity === x).length;
  const glance = [['Test cases run', `${ran} of ${cases}: ${sum((t) => t.n.passed)} passed, ${failedN} failed, ${sum((t) => t.n.blocked)} blocked, ${cases - ran} not run yet`],
    esc_.length && ['Bugs that reached users and are still in the app', esc_.length],
    seenN && ['Problems seen while the cases were written, not in the failed count', plural(seenN, 'case')],
    bf.length && ['Problems from break tests (odd and extreme input)', `${bf.length}: ${sev('critical')} critical, ${sev('major')} major, ${sev('minor')} minor`],
    vf.length && ['Problems from lists of suspected bugs', vf.length], likelyN && ['More findings that may be bugs', likelyN],
    ['Bug reports written and still open', bugs.length], ['Questions for the team', sum((t) => t.questions.length)]].filter(Boolean);
  const out = [`# Test summary${title ? `: ${title}` : ''}`, '', `${date} · ${plural(T.length, 'ticket')} · made from the team's test files, nothing added`, '',
    '| At a glance | |', '|---|---|', ...glance.map(([k, v]) => `| ${k} | ${v} |`), '', 'One problem can be counted in more than one line.', ''];
  // Each line starts with what is wrong; then how we know, and where. Groups: 0 reached users, 1 critical or high, 2 medium, 3 low, 4 only noticed, 5 could not be tested.
  const items = [], lead = (x, max = 240) => { const t = short(x, max).replace(/\*\*|`/g, ''); return t ? `**${t[0].toUpperCase()}${t.slice(1)}**` : ''; };
  // Files of several teams can use other words than the settings: the usual ones are placed on the same scale, 0 (first) to 1.
  const USUAL = { critical: 0, highest: 0, blocker: 0, p0: 0, high: 0, p1: 0, major: 0, medium: 0.5, normal: 0.5, p2: 0.5, low: 1, lowest: 1, minor: 1, trivial: 1, p3: 1, p4: 1 };
  const pr = (f) => { const w = String(f.priority ?? '').trim().toLowerCase(), i = priorities.findIndex((x) => x.toLowerCase() === w); return i >= 0 ? i / Math.max(1, priorities.length - 1) : USUAL[w] ?? 0.5; };
  // The team rated the bug report of a case as the worst kind: that beats the priority of the case. Not when two tickets use the same case id.
  const worst = (t, id) => T.filter((x) => [...x.failed, ...x.expected].some((k) => k.id === id)).length === 1 && bugs.some((b) => b.severity && (rank(b) === 0 || /^(critical|blocker)$/i.test(b.severity)) && b.from.split(/[\s,;`]+/).includes(id));
  const group = (p) => (p < 0.34 ? 1 : p < 0.67 ? 2 : 3);
  for (const e of esc_) items.push({ g: 0, p: 0, l: `${lead(e.title)} · reached users, still in the app when last checked · ${e.id}` });
  // "(same as TC-A-004)" in a break report: one line on this page, with the higher severity.
  const onPage = new Set(T.flatMap((t) => [...t.failed, ...t.expected].map((k) => k.id))), twin = new Map();
  for (const b of br) for (const f of b.findings) { f.same = (f.what.match(/\bsame as ([A-Z][\w-]*\d)\b/)?.[1]); if (f.same && onPage.has(f.same)) twin.set(f.same, f.severity === 'critical' ? -1 : f.severity === 'major' ? 0 : 1); else f.same = null; }
  for (const b of br) for (const f of b.findings.filter((x) => x.severity !== 'minor' && !x.same)) items.push({ g: 1, p: f.severity === 'critical' ? -1 : 0.1, l: `${lead(f.what)} · break test, ${f.severity || 'no severity'}${f.once ? ', seen once' : ''} · ${b.area}` });
  // Cases of one ticket that point to the same difference are one problem: one line, every case named.
  const joined = (list, t, how) => { const by = new Map();
    for (const f of list) { const row = f.row ?? rowOf(f.note), k = row ? `r${row}` : f.id, x = by.get(k), p = worst(t, f.id) ? -1 : Math.min(pr(f), twin.get(f.id) ?? 1); if (x) { x.fs.push(f); x.p = Math.min(x.p, p); } else by.set(k, { p, fs: [f] }); }
    for (const { p, fs } of by.values()) { const parts = fs.map((f) => short(f.shows ?? f.note).match(/^(.*?)(?:(?:^|; )((?:failed|passed) on \d{4}-.*))?$/)); // what is wrong, and what other runs said
      const what = [...new Set(parts.map((m) => m[1]).filter(Boolean))].join('; '), hist = [...new Set(parts.map((m) => m[2]).filter(Boolean))].join('; ');
      items.push({ g: group(p), p, l: `${what ? `${lead(what, 400)} · ` : ''}${how(fs)}${fs.some((f) => twin.has(f.id)) ? ', also in a break test' : ''}${hist ? ` (${hist})` : ''} · ${fs.map((f) => `${f.id} ${short(f.title, 90)}`).join('; ')} (${t.title})` }); } };
  for (const t of T) {
    joined(t.expected, t, (fs) => { const why = [...new Set(fs.map((f) => short(f.again, 110)).filter(Boolean))]; return `seen when the case was written, ${why.length ? `could not be run again (${why.join('; ')})` : 'not run yet'}`; });
    joined(t.failed, t, () => 'failed');
    for (const g of t.gone ?? []) items.push({ g: 1, p: 0.1, l: `${g.note ? `${lead(g.note)} · ` : ''}${g.result === 'failed' ? 'failed' : 'could not be tested'} on ${g.date}, but the case is no longer in its file · ${g.id} (${t.title})` });
    for (const l of t.likely) items.push({ g: 2, p: 0.4, l: `${lead(l)} · may be a bug (${t.title})` });
    for (const f of t.look ?? []) items.push({ g: f.known ? group(pr(f)) : 4, p: f.known ? pr(f) : 0, l: `${lead(f.note)} · passed, but look at it · ${f.id} ${short(f.title, 90)} (${t.title})` });
    for (const l of t.seen ?? []) items.push({ g: 4, p: 1, l: `${lead(l)} · noticed during the run (${t.title})` });
    for (const f of t.blocked.filter((x) => !t.expected.some((e) => e.id === x.id))) items.push({ g: 5, p: 0, l: `${f.id} ${short(f.title, 90)} (${t.title})${f.note ? `: ${short(f.note, 140)}` : ''}` });
  }
  for (const v of vf) items.push({ g: v.id ? 1 : 4, p: 0.2, l: `${lead(v.text)} · ${v.id ? 'confirmed from a list of suspected bugs' : 'noticed while checking a list'} · ${v.file.split('/').pop()}` });
  for (const r of (d.lost ?? []).filter((x) => x.failed.length)) items.push({ g: 1, p: 0.1, l: `Failed in a run that belongs to no cases file here: ${r.failed.join(', ')} (${r.file.split('/').pop()})` });
  items.sort((a, b) => a.g - b.g || a.p - b.p);
  const top = items.filter((x) => x.g <= 1), shown = top.slice(0, 20), rest = [...top.slice(20), ...items.filter((x) => x.g > 1)];
  out.push('## Look at this first', '');
  const lookN = (d.looks ?? []).reduce((s, a) => s + a.n, 0);
  if (shown.length) out.push(...shown.map((x) => `- ${x.l}`));
  else if (ran || rest.length || bugs.length) out.push(rest.length ? '- Nothing critical or high. The smaller problems are under "Everything else that was found".' : bugs.length ? '- No failed or blocked case; see the open bug reports below.' : '- The test files show no failed or blocked case and no open bug.');
  if (!ran) out.push(`- **No test case has been run yet, so this page can't say whether the app works.**${lookN ? ` ${plural(lookN, 'thing')} already looked wrong while exploring: see "Not tested".` : ''}`);
  if (top.length > 20) out.push(`- … and ${top.length - 20} more critical or high under "Everything else that was found".`);
  out.push('', '## By ticket', '', '| Ticket | Cases | Passed | Failed | Blocked | Not run | Questions | Last run |', '|---|---|---|---|---|---|---|---|',
    ...T.map((t) => `| ${cell(t.title)} | ${t.cases} | ${t.n.passed} | ${t.n.failed} | ${t.n.blocked} | ${t.n['not run']} | ${t.questions.length} | ${t.runs.at(-1) ? cell(t.runs.at(-1)) : 'never'} |`));
  const mixed = T.filter((t) => t.versions.length > 1);
  if (mixed.length) out.push('', `Results come from different app versions for: ${mixed.map((t) => `${t.title} (${t.versions.join(', ')})`).join('; ')}. An older pass may no longer be true.`);
  if (bugs.length) out.push('', '## Bug reports written so far', '', 'A problem above that is missing here has no bug report yet.', '', '| Severity | Bug | In the tracker |', '|---|---|---|', ...bugs.map((b) => `| ${cell(b.severity)} | ${cell(b.title)} | ${b.filed ? 'yes' : 'not yet'} |`));
  if (br.length) out.push('', '## Break tests', '', '| Area | Date | Critical | Major | Minor | Full report |', '|---|---|---|---|---|---|', ...br.map((b) => `| ${cell(b.area)} | ${b.date} | ${['critical', 'major', 'minor'].map((s) => b.findings.filter((f) => f.severity === s).length).join(' | ')} | ${b.file.split('/').pop()} |`),
    ...br.filter((b) => b.older.length).flatMap((b) => ['', `An earlier break test of ${b.area} (${b.older.map((o) => `${o.date}: ${o.n} critical or major`).join('; ')}) isn't counted here. Check that its problems are gone.`]));
  if (rest.length) { out.push('', '## Everything else that was found');
    for (const [g, name] of [[1, 'Critical or high, continued'], [2, 'Medium'], [3, 'Low'], [4, 'Noticed, not judged yet'], [5, 'Could not be tested']]) { const x = rest.filter((i) => i.g === g); if (x.length) out.push('', `### ${name}`, '', ...x.map((i) => `- ${i.l}`)); } }
  if (d.fixed) out.push('', `${plural(d.fixed, 'earlier bug')} marked as fixed.`);
  const qs = T.flatMap((t) => t.questions.map((q) => `- ${t.title}: ${q.app ? `${short(q.app, 110)} → ` : ''}${short(q.cells.at(-1) || q.ticket)}`));
  if (qs.length) out.push('', '## Questions the team has to answer', '', ...qs, '', 'Some may be answered already; the files don\'t show that.');
  const gaps = [...T.filter((t) => t.n['not run']).map((t) => `- ${t.title}: ${t.n['not run'] === t.cases ? `none of its ${plural(t.cases, 'case')} was run` : `${plural(t.n['not run'], 'case')} not run`}`), ...T.flatMap((t) => t.notChecked.map((l) => `- ${t.title}: ${short(l)}`))];
  if (d.lost?.length) gaps.push(...d.lost.map((r) => `- Not counted: ${r.file.split('/').pop()} is a run of ${r.cases}, which is not among the files of this summary (renamed or left out?)`));
  for (const a of d.looks ?? []) gaps.push(`- ${plural(a.n, 'thing')} looked wrong while exploring (${a.file}); nobody has compared ${a.n === 1 ? 'it' : 'them'} with a ticket here`);
  out.push('', '## Not tested', '', ...(gaps.length ? gaps : ['- Nothing listed in the test files.']), '- Anything that has no cases file here.');
  out.push('', '---', '*Counted by ReconQA from the test files. It gives no verdict: whether to release is the team\'s decision.*', '');
  return out.join('\n');
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
// Only the Markdown that toMarkdown writes: headings, bold lines, lists, tables, one footer line.
export function toHtml(md) {
  const lines = md.split('\n'), out = []; let list = false, table = false, head = false;
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  for (const l of lines) {
    if (list && !l.startsWith('- ')) { out.push('</ul>'); list = false; }
    if (table && !l.startsWith('|')) { out.push('</tbody></table></div>'); table = false; }
    if (l.startsWith('# ')) out.push(`<h1>${inline(l.slice(2))}</h1>`);
    else if (l.startsWith('### ')) out.push(`<h3>${inline(l.slice(4))}</h3>`);
    else if (l.startsWith('## ')) out.push(`<h2>${inline(l.slice(3))}</h2>`);
    else if (l.startsWith('- ')) { if (!list) { out.push('<ul>'); list = true; } out.push(`<li>${inline(l.slice(2))}</li>`); }
    else if (/^\|[-|]+\|$/.test(l)) continue;
    else if (l.startsWith('|')) {
      const cs = l.slice(1, -1).split('|').map((c) => inline(c.trim())); head = !table;
      if (head) { out.push('<div class="wide"><table><thead>'); table = true; }
      out.push(`<tr>${cs.map((c) => (head ? `<th scope="col">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`); if (head) out.push('</thead><tbody>');
    } else if (l === '---') out.push('<hr>');
    else if (l.trim()) out.push(`<p>${inline(l.replace(/^\*(?!\*)(.+)\*$/, '$1'))}</p>`);
  }
  if (list) out.push('</ul>'); if (table) out.push('</tbody></table></div>');
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>${esc(md.match(/^# (.+)$/m)?.[1] ?? 'Test summary')}</title>
<style>
:root{--bg:#fff;--ink:#1c2430;--soft:#5a6676;--line:#dde2e9;--head:#f3f5f8}
@media (prefers-color-scheme:dark){:root{--bg:#12161c;--ink:#e8ecf1;--soft:#a3aebc;--line:#303946;--head:#1b212a}}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}main{max-width:900px;margin:0 auto;padding:32px 16px 56px;overflow-wrap:anywhere}
h1{font-size:1.7rem;line-height:1.25;margin:0 0 4px}h1+p{color:var(--soft);margin:0 0 20px}h2{font-size:1.15rem;margin:32px 0 8px}h3{font-size:1rem;margin:18px 0 6px}p{margin:6px 0}ul{margin:0;padding-left:20px}li{margin:4px 0}
.wide{overflow-x:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}th,td{text-align:left;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top}th{background:var(--head);font-weight:600;overflow-wrap:normal}
hr{border:0;border-top:1px solid var(--line);margin:32px 0 12px}hr+p{color:var(--soft);font-size:.9rem}
@media print{:root{--bg:#fff;--ink:#000;--soft:#444;--line:#bbb;--head:#eee}main{padding:0;max-width:none}h2{break-after:avoid}tr,li{break-inside:avoid}}
</style></head><body><main>
${out.join('\n')}
</main></body></html>
`;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
  const project = opt('--project') ?? '.', title = opt('--title') ?? '', since = opt('--since');
  if ((since !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(since)) || args.some((a) => !a.endsWith('.md'))) { console.error('usage: test-summary.mjs --project <dir> [--title "…"] [--since YYYY-MM-DD] [<cases.md> ...]'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Config has errors; run the validator first.'); process.exit(2); }
  const o = config.output ?? {}, dirOf = (k, d) => resolve(project, o[k] ?? d);
  const read = (f) => ({ file: relPath(project, f), text: readText(f) });
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap((e) => (e.isDirectory() && !/^(shots|\..*)$/.test(e.name) ? walk(join(dir, e.name)) : e.isFile() && e.name.endsWith('.md') ? [read(join(dir, e.name))] : []));
  const all = (dir) => { try { return existsSync(dir) ? walk(dir) : []; } catch (e) { console.error(`refused: ${e.message}`); process.exit(1); } };
  for (const a of args) if (!inside(project, resolve(a)) || !existsSync(a)) { console.error(`not found in the project: ${a}`); process.exit(2); }
  const day = (t, re) => t.match(re)?.[1] ?? null, late = (d) => !since || !d || d >= since;
  const runs = all(dirOf('runs', 'qa/runs')).filter((f) => late(day(f.text, /\*\*Date:\*\*\s*(\d{4}-\d{2}-\d{2})/)));
  // A ticket checked earlier but run since then belongs in the summary too.
  const base1 = fileOf, ranSince = new Set(runs.map((r) => base1(parseRun(r.text).header.cases)));
  const every = args.length ? [...new Set(args.map((a) => realPath(resolve(a)) ?? resolve(a)))].map((a) => read(a)) : all(dirOf('cases', 'qa/cases'));
  const cases = every.filter((f) => late(day(f.text, /Checked live:\s*(\d{4}-\d{2}-\d{2})/)) || ranSince.has(base1(f.file)));
  const bugs = all(dirOf('bugs', 'qa/bugs')); // also with --since: an older bug that is still open is still open
  const missed = all(dirOf('reports', 'qa/reports')).filter((f) => /(^|\/)missed-[^/]*\.md$/.test(f.file));
  const reports = all(dirOf('reports', 'qa/reports')), verifies = reports.filter((f) => /^#\s+Verify:/m.test(f.text) && late(day(f.text, /Checked live:\s*(\d{4}-\d{2}-\d{2})/)));
  const breaks = all(dirOf('breaks', 'qa/breaks')).filter((f) => late(day(f.text, /^#\s+Break report:.*\((\d{4}-\d{2}-\d{2})\)/m))), atlas = all(dirOf('atlas', 'qa/atlas'));
  const ctx = kbContext(project, config), fixed = new Set();
  if (existsSync(ctx.root)) for (const d of readdirSync(ctx.root, { withFileTypes: true }).filter((x) => x.isDirectory())) {
    const f = join(ctx.root, d.name, 'known-issues.md'); if (!existsSync(f)) continue;
    for (const e of readFileSync(f, 'utf8').split(/^## /m)) { const b = e.match(/\[src: bug:([^\]\s]+)\]/)?.[1]; if (b && /^- Status:\s*(fixed|wont-fix)/m.test(e)) fixed.add(b); }
  }
  const asked = new Set(every.map((f) => base1(f.file)));
  const d = collect({ cases, runs: args.length ? runs.filter((r) => asked.has(base1(parseRun(r.text).header.cases))) : runs, bugs, missed, breaks, verifies, atlas, fixed, names: [...new Set([...every, ...all(dirOf('cases', 'qa/cases'))].map((f) => f.file))] });
  if (!d.tickets.length) { console.error('No cases files to report on. Write some with /reconqa:write-cases.'); process.exit(1); }
  const date = today(), md = toMarkdown(d, { title, date, scale: config.bugs?.severity_scale ?? [], ...(config.cases?.priority_scale?.length ? { priorities: config.cases.priority_scale } : {}) });
  // Meant to be passed on, so it is checked like anything that leaves the computer.
  const bad = md.split('\n').find((s) => looksSecret(s) || looksAssignedSecret(s) || sensitive(s, ctx.testDomain).length);
  if (bad) { console.error('refused: a text in the test files holds something like a password, a token or a real email address. Remove it there first.'); process.exit(1); }
  const dir = dirOf('reports', 'qa/reports'), name = join(dir, `test-summary-${date}`);
  // Another summary of today is kept when it has another title, or when a person changed it since it was written.
  const mark = (t) => createHash('sha256').update(t).digest('hex').slice(0, 12), touched = (f) => { const t = readFileSync(f, 'utf8').replace(/\r\n?/g, '\n'), m = t.match(/\n<!-- made (\w{12}) -->\n$/); return !m || mark(t.slice(0, m.index)) !== m[1] || t.split('\n')[0] !== md.split('\n')[0]; };
  let base = name;
  for (let n = 2; existsSync(`${base}.md`) && touched(`${base}.md`); n++) base = `${name}-${n}`;
  if (!inside(project, base)) { console.error('refused: output.reports is outside the project'); process.exit(2); }
  mkdirSync(dir, { recursive: true }); writeFileSync(`${base}.md`, `${md}\n<!-- made ${mark(md)} -->\n`); writeFileSync(`${base}.html`, toHtml(md));
  console.log(md.split('\n## By ticket')[0].trim());
  console.log(`\nwrote ${relPath(project, base)}.md and .html (${plural(d.tickets.length, 'ticket')}). Nothing was sent. Read it before you pass it on.`);
}
