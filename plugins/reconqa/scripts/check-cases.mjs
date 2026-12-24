#!/usr/bin/env node
// Case checker: checks generated cases (steps-table Markdown) against the kit's case rules.
//   node check-cases.mjs --project <dir> <cases.md>
// Checks: id pattern, required fields, priority scale, max_steps (rows per case),
// max_expected (sentences per Expected cell), step numbers in expected, banned words,
// every `rules` entry with a `check` scoped to write-cases, and open points: a ticket item left open
// only because it was never tried in the app (see checkOpenPoints).
// Case rules apply to the cases above a "## Mismatches" heading; open points, tried-but-nothing-seen,
// unobserved mismatches, cases that contradict their mismatch rows and unmarked ticket text are checked too.
// Exit 0 = clean, 1 = problems (listed with line numbers), 2 = usage/config error.
import { findAnswerFiles, checkTeamAnswers, pointsBack, ownDirs } from './lib/team-answers.mjs';
import { sensitive } from './lib/import.mjs';
import { looksSecret } from './lib/kit.mjs';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, join, dirname } from 'node:path';
import { checkGrounding } from './check-grounding.mjs';
import { load } from './lib/kit.mjs';
import { kbContext, checkKbCitations, checkPreUi } from './lib/kb.mjs';
import { isMain, inside } from './lib/paths.mjs';
import { cells } from './lib/table.mjs';
import { blankSummary } from './lib/summary-block.mjs';
import { loadHistory, checkAlreadyCovered, checkDecidedCases } from './lib/history.mjs';

export function parseCases(text) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const cases = [];
  let cur = null, after = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^#{1,6}\s*Mismatches\b/i.test(line)) { after = true; cur = null; continue; }
    if (after && /^##?\s/.test(line)) cur = null;
    const h = line.match(/^###\s+(\S+)\s+(.*)$/);
    // A case a person added below the table counts too (its heading looks like an ID: TC-REG-015).
    if (h && after && !/^\w+-[\w-]*\d/.test(h[1])) { cur = null; continue; }
    if (h) { cur = { id: h[1], title: h[2].trim(), line: i + 1, priority: null, preconditions: null, rows: [] }; cases.push(cur); continue; }
    if (!cur) continue;
    const p = line.match(/\*\*Priority:\*\*\s*([^·|*]+?)\s*(·|$)/);
    if (p) cur.priority = p[1].trim();
    const pre = line.match(/\*\*Preconditions:\*\*\s*(.*)$/);
    if (pre) cur.preconditions = pre[1].trim();
    if (/^\s*\|\s*\d+\s*\|/.test(line)) { const c = cells(line); cur.rows.push({ n: Number(c[0]), step: c[1] ?? '', expected: c[2] ?? '', line: i + 1, cells: c.length }); }
  }
  return cases;
}

const sentences = (s) => s.split(/(?<=[.!?])\s+(?=[A-Z«"])/).filter((x) => x.trim()).length;
const idRegex = (pattern) => new RegExp('^' + pattern
  .replace(/[.*+?^$()|[\]\\]/g, '\\$&')
  .replace(/\{area\}/g, '[A-Z0-9]+')
  .replace(/\{n:0?(\d+)\}/g, (_, d) => `\\d{${d},}`)
  .replace(/\{n\}/g, '\\d+') + '$');

export function checkCases(text, config) {
  const c = config.cases ?? {};
  const problems = [];
  const add = (line, rule, msg) => problems.push({ line, rule, msg });
  const cases = parseCases(text);
  if (!cases.length) add(1, 'format', 'No cases found (expected "### <id> <title>" headings).');
  const idRe = c.id_pattern ? idRegex(c.id_pattern) : null;
  for (const k of cases) for (const r of k.rows) if (r.cells !== 3) add(r.line, 'format', `${k.id} step ${r.n}: the row has ${r.cells} cells, needs 3 (| # | Step | Expected |). Put test data into the step, and write a | inside a text as \\|`);
  // A case under another heading level would silently drop out of every count and export.
  text.replace(/\r\n?/g, '\n').split('\n').forEach((l, i) => { const m = l.match(/^(#{1,2}|#{4,6})\s+(\S+)/); if (m && (idRe ? idRe.test(m[2]) : /^[A-Z]+-[A-Z0-9-]*\d+$/.test(m[2]))) add(i + 1, 'format', `${m[2]}: a case heading needs exactly three # ("### ${m[2]} …"), otherwise the case is not counted`); });
  const seen = new Set();
  const banned = config.words?.banned ?? [];
  const rules = (config.rules ?? []).filter((r) => r.check && (!r.scope || r.scope.includes('write-cases')));
  for (const k of cases) {
    if (idRe && !idRe.test(k.id)) add(k.line, 'id_pattern', `${k.id} does not match ${c.id_pattern}`);
    if (seen.has(k.id)) add(k.line, 'id_pattern', `duplicate id ${k.id}`);
    seen.add(k.id);
    const fields = { title: k.title, preconditions: k.preconditions, priority: k.priority,
      steps: k.rows.map((r) => r.step).join('\n'), expected: k.rows.map((r) => r.expected).join('\n') };
    for (const f of c.required_fields ?? []) if (!fields[f] || !String(fields[f]).trim()) add(k.line, 'required_fields', `${k.id}: missing ${f}`);
    if (k.priority && c.priority_scale && !c.priority_scale.includes(k.priority)) add(k.line, 'priority_scale', `${k.id}: priority "${k.priority}" not in ${c.priority_scale.join('/')}`);
    if (c.max_steps && k.rows.length > c.max_steps) add(k.line, 'max_steps', `${k.id}: ${k.rows.length} steps (max ${c.max_steps})`);
    for (const r of k.rows) {
      if (c.max_expected && sentences(r.expected) > c.max_expected) add(r.line, 'max_expected', `${k.id} step ${r.n}: ${sentences(r.expected)} expected sentences (max ${c.max_expected})`);
      if (c.step_numbers_in_expected === false && /\b(in |from |of )?step\s*#?\d+/i.test(r.expected)) add(r.line, 'step_numbers_in_expected', `${k.id} step ${r.n}: expected refers to a step number`);
    }
    const all = [['title', k.title, k.line], ['preconditions', k.preconditions ?? '', k.line],
      ...k.rows.flatMap((r) => [['steps', r.step, r.line], ['expected', r.expected, r.line]])];
    for (const b of banned) {
      const re = new RegExp((b.whole_word === false ? '' : '\\b') + b.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (b.whole_word === false ? '' : '\\b'), 'i');
      for (const [, v, line] of all) if (re.test(v)) add(line, 'words.banned', `${k.id}: "${b.word}"${b.use ? ` (use "${b.use}")` : ''}`);
    }
    for (const rule of rules) {
      const flags = rule.check.ignore_case ? 'i' : '';
      for (const [field, v, line] of all) {
        if (rule.check.field !== 'any' && rule.check.field !== field) continue;
        if (!v) continue;
        if (rule.check.must_not_match && new RegExp(rule.check.must_not_match, flags).test(v)) add(line, rule.id, `${k.id}: ${rule.text}`);
        if (rule.check.must_match && !new RegExp(rule.check.must_match, flags).test(v)) add(line, rule.id, `${k.id}: ${rule.text}`);
      }
    }
  }
  return { cases: cases.length, problems };
}

// Open points: a ticket item may stay an open question only after it was checked in the app, or for a
// stated reason that a run can't get past. "Not tried" alone is not a reason: write-cases must check it
// first (explore focus mode). Looks at every line outside the cases themselves; skipped for pre-UI cases.
const UNTRIED = /\b(?:not|never)\s+(?:yet\s+)?(?:tried|probed|tested|checked|run|re-?explored|observed|seen|captured|reached)\b/i;
const BLOCKER = /quick mode|approval|second browser|app unreachable|atlas only|assum|forbidden|not allowed|denied|needs? (?:a |the )?(?:person|human|approval|real)|asks? (?:a|the) person|waits? for (?:a|the) person|delete|real account|password|credential|unreachable|(?:could not|can'?t|cannot) be reached|not reachable|blocked|pre-?UI|message not captured|visual check|budget \(\d+ of \d+ steps\)/i;
export function checkOpenPoints(text) {
  const lines = text.split('\n');
  if (/pre-?UI/i.test(lines.slice(0, 6).join('\n'))) return [];
  const checked = new Set(); // AC numbers listed under a "Checked in the app" heading or line
  let inChecked = false;
  for (const l of lines) {
    if (/^#{1,6}\s/.test(l)) inChecked = /checked in the app/i.test(l);
    if (inChecked || /^\W*checked in the app\b/i.test(l)) for (const m of l.matchAll(/\bAC\s?(\d+)/gi)) checked.add(m[1]);
  }
  const problems = [];
  let inCase = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^###\s/.test(l)) inCase = true; else if (/^#{1,2}\s/.test(l)) inCase = false;
    if (inCase || !/open (?:question|point)/i.test(l) || !UNTRIED.test(l) || BLOCKER.test(l)) continue;
    if (/:\s*$/.test(l)) continue; // a list heading, not an item
    // a row already judged (mismatch, missing, likely defect, match) is settled; a side note in it may stay open
    if (l.startsWith('|') && l.split('|').some((c) => /^(?:mismatch|missing in (?:app|ticket)|likely defect|match)\b/i.test(c.trim()))) continue;
    const acs = [...l.matchAll(/\bAC\s?(\d+)/gi)].map((m) => m[1]);
    if (acs.length && acs.every((n) => checked.has(n))) continue;
    problems.push({ line: i + 1, rule: 'open-points', msg: `left open without trying it in the app${acs.length ? ` (AC${acs.join(', AC')})` : ''}: check it with explore focus mode and update the row, or name what blocks it (a forbidden action, a person needed, the app unreachable)` });
  }
  return problems;
}


// Tried and saw nothing is a result, not an open point (v3: "waited 3 s, no message captured. Stays open").
// Re-try once with the message-catching steps, then give a verdict: mismatch (what was seen instead),
// "mismatch, message not seen" (the effect was confirmed, no text), or name a real blocker.
const TRIED_NOTHING = /\bwaited\b|no (?:\w+ )?(?:message|toast|text|error) (?:was )?(?:appeared|appears|found|seen|shown|captured)|nothing (?:appeared|was shown)|too (?:brief|short-lived|quick)|(?:may|might) have been missed|(?:was|were) (?:not|never) captured|\bnot captured\b|did(?: not|n'?t) re-?try|not re-?tried|lost (?:on|in|during) the first/i;
const OPEN_WORD = /(?<!\b(?:stays|stayed|stay|remains|remained|kept|keeps|is|was|still) )\bopen\b(?! (?:the|a|an|it|its)\b)|unsettled|unconfirmed|not confirmed|not proven/i;
export function checkBudgetReason(text) {
  return text.split('\n').flatMap((l, i) => /\bopen\b/i.test(l) && /\bbudget\b/i.test(l) && /\bsteps?\b|ran (?:out|low)|\blimit\b/i.test(l) && !/budget \(\d+ of \d+ steps\)/i.test(l)
    ? [{ line: i + 1, rule: 'open-points', msg: 'a budget reason must say how many steps were used: "budget (<used> of <max> steps)"' }] : []);
}
// Test data left behind because the saved login was signed out (to switch to a second user): the run
// could no longer clean up. app-rules F: never sign out; use the second-user browser.
const LOST_LOGIN = /(?:session|login)\b[^.;\n]{0,60}\b(?:ended|lost|replaced|gone)|\b(?:signed|logged) out\b|\blog ?out\b|signed in as (?:that|the second|another) user/i;
export function checkSignedOut(text) {
  const m = text.match(/^#{1,6}\s*Test data[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|(?![\s\S]))/im);
  if (!m) return [];
  const start = text.slice(0, m.index).split('\n').length;
  return m[1].split('\n').flatMap((l, i) => /\bleft\b/i.test(l) && LOST_LOGIN.test(l) && !/\bleft:?\s*(?:none|nothing|0)\b|nothing (?:was )?left|user agreed/i.test(l)
    ? [{ line: start + 1 + i, rule: 'second-user', msg: 'test data was left because the saved login was signed out: never sign out of it; test the second user in the second-user browser (app-rules F), or leave those checks open with the reason "second browser not set up"' }] : []);
}
// A time that moves ("now", "5 minutes ago") in an expected text: the case fails for everyone who runs it later.
// "now" counts alone or after an event ("<user> pinned this now"), not in a button such as "Pay now".
const MOVING_TIME = /^(?:just )?now$|\bjust now$|\b(?:\d+|an?|one) (?:second|minute|hour|day|week|month|year)s? ago\b|^(?:<|\S+ )?.*\b(?!started\b)\w+ed (?:this|it|the \w+|\w+ \w+)(?: \w+){0,3} now$/;
const TIME_SAID = /relative time|followed by the time|changes? (?:with|over) time|time varies|per ticket/i;
export function checkMovingTime(text) {
  return parseCases(text).flatMap((k) => k.rows.flatMap((r) => {
    if (TIME_SAID.test(r.expected)) return [];
    const q = [...r.expected.matchAll(/«([^»]+)»|"([^"]+)"|“([^”]+)”/g)].map((m) => (m[1] ?? m[2] ?? m[3]).trim()).find((x) => MOVING_TIME.test(x));
    return q ? [{ line: r.line, rule: 'moving-time', msg: `${k.id} step ${r.n} expects "${q}", a time that changes: expect the text without it, and say "followed by the time" if it matters` }] : [];
  }));
}
// "A second user is signed in" doesn't tell a tester how to get one. Said in the case or once in the header notes.
const SECOND_USER = /\b(?:second|another|other) (?:\w+ )?(?:user|account)\b/i;
const HOW_SECOND_USER = /\b(?:register|sign(?:ing)? up|create)\b[^.|]{0,60}\b(?:user|account|one|email|name)\b|\b(?:log|sign) in (?:as|with)\b|\btest account\b/i;
export function checkSecondUserSetup(text) {
  const header = text.split(/^###\s/m)[0].split(/^#{1,6}\s*Checked in the app/im)[0];
  if (HOW_SECOND_USER.test(header)) return [];
  const bad = parseCases(text).filter((k) => SECOND_USER.test(k.preconditions ?? '') && !HOW_SECOND_USER.test(k.preconditions));
  return bad.length ? [{ line: bad[0].line, rule: 'second-user-setup', msg: `${bad.map((k) => k.id).join(', ')}: the preconditions need a second user but not how to get one. Say it there (register one with a new test email, in a second browser), or once in the header notes` }] : [];
}
// Comments or subscriptions left on records that were there before the run. A warning: the report is honest
// and must stay so, but the user should hear it.
export function checkLeftOnOthers(text) {
  const m = text.match(/^#{1,6}\s*Test data[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|(?![\s\S]))/im);
  if (!m) return [];
  const start = text.slice(0, m.index).split('\n').length;
  const said = (l) => l.replace(/"[^"]*"|«[^»]*»/g, '').replace(/\([^)]*\bdeleted\b[^)]*\)/gi, ''); // not words in a record's title
  return m[1].split('\n').flatMap((line, i) => { const l = said(line); return /\b(?:comments?|repl(?:y|ies)|votes?|reactions?|pins?|subscri\w+|unsubscri\w+)\b/i.test(l) && /\bleft\b/i.test(l) && !/\bleft:?\s*(?:none|nothing|0)\b|nothing (?:was )?left|left with (?:the|its|their) /i.test(l)
    ? [{ line: start + 1 + i, rule: 'left-on-others', msg: 'comments or subscriptions were left behind: tell the user where, so a person can remove them; next time make them only on records the run created (app-rules A)' }] : []; });
}
// What a team file says goes into the cases file: never a secret or a real email address.
export function checkTeamSection(text, testDomain) {
  const m = text.match(/^#{1,6}\s*Answered by a team file[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|(?![\s\S]))/im);
  if (!m) return [];
  const start = text.slice(0, m.index).split('\n').length;
  return m[1].split('\n').flatMap((l, i) => (looksSecret(l) || sensitive(l, testDomain).length)
    ? [{ line: start + 1 + i, rule: 'team-answers', msg: 'a line under "Answered by a team file" has a secret or a real email address: give only the decision, and roles instead of names' }] : []);
}
// Ticket-first files (header "Checked live:") list every open criterion with its reason.
export function checkNotCheckedSection(text) {
  const head = text.split('\n').slice(0, 6).join('\n');
  if (!/Checked live:|Atlas only \(app unreachable\)/i.test(head) || /^#{1,6}\s*Not checked/im.test(text)) return [];
  return [{ line: 1, rule: 'not-checked', msg: 'add a "## Not checked, and why" section (each open criterion and its reason, or "None.")' }];
}
export function checkTriedNothing(text) {
  const lines = text.split('\n'); const problems = [];
  let inCase = false;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^###\s/.test(l)) inCase = true; else if (/^#{1,2}\s/.test(l)) inCase = false;
    if (inCase || !OPEN_WORD.test(l) || !TRIED_NOTHING.test(l) || BLOCKER.test(l)) continue;
    if (/message not (?:seen|shown)/i.test(l)) continue; // already a verdict (app-rules D)
    if (l.startsWith('|') && l.split('|').some((c) => /^(?:mismatch|missing in (?:app|ticket)|likely defect|match)\b/i.test(c.trim()))) continue; // a judged row
    const acs = [...l.matchAll(/\bAC\s?(\d+)/gi)].map((m) => m[1]);
    problems.push({ line: i + 1, rule: 'tried-nothing', msg: `tried but left open${acs.length ? ` (AC${acs.join(', AC')})` : ''}: seeing nothing is a result. Re-try once (wait for the text, then read network status and console), then write a verdict: mismatch with what you saw instead, "mismatch, message not seen" if the effect happened but no text showed, or name what blocks it` });
  }
  return problems;
}

// Rows of the "Mismatches" table: [{ line, cells, label, ticket, app }]. Columns found from the header
// ("Ticket" and "App"), else the usual order: #, ticket says, app shows, kind.
export function mismatchRows(text) {
  const lines = text.split('\n'); const rows = [];
  let inM = false, ti = 1, ai = 2, ki = 3;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (/^#{1,6}\s/.test(l)) { inM = /mismatch|ticket versus app|ticket vs\.? app/i.test(l); continue; }
    if (!inM || !l.startsWith('|')) continue;
    const cells = l.split(/(?<!\\)\|/).slice(1, -1).map((c) => c.trim().replace(/\\\|/g, '|'));
    if (cells.every((c) => /^:?-{2,}:?$/.test(c))) continue;
    const t = cells.findIndex((c) => /^ticket/i.test(c)), a = cells.findIndex((c) => /^app\b/i.test(c)), k = cells.findIndex((c) => /^(kind|label|verdict|result|status)\b/i.test(c));
    if (t >= 0 && a >= 0) { ti = t; ai = a; if (k >= 0) ki = k; continue; }
    const label = (cells[ki] ?? '').toLowerCase();
    rows.push({ line: i + 1, cells, label, ticket: cells[ti] ?? '', app: cells[ai] ?? '' });
  }
  return rows;
}

const isMismatch = (label) => /^mismatch\b/.test(label);
// A mismatch is something seen. "Not seen / not captured" in its observation means it is open, or the
// lower-severity "mismatch, message not seen" when the effect was confirmed.
export function checkMismatchObserved(text) {
  return mismatchRows(text).filter((r) => isMismatch(r.label) && (!r.app || /^[-—–]$/.test(r.app) || /^(?:not (?:seen|captured|observed|checked|tried)|per ticket|unknown)\b/i.test(r.app)))
    .map((r) => ({ line: r.line, rule: 'mismatch-observed', msg: 'a mismatch must say what the app showed instead; if nothing was seen it is open (with a reason), or "mismatch, message not seen" if the effect happened but no text showed' }));
}

// A criterion that matches never goes in the Mismatches table, not even as a note (write-cases "one row,
// one claim"): readers and scorers count every row as a reported difference.
export function checkNoMatchRows(text) {
  return mismatchRows(text).filter((r) => /^(?:match(?:es)?|ok|none|note|info|pass(?:es)?)\b/.test(r.label))
    .map((r) => ({ line: r.line, rule: 'match-row', msg: 'a matching criterion is listed in the Mismatches table: remove the row; put a small display point in the header notes or "## Also seen"' }));
}

// A side finding is not a criterion's mismatch: a row that says so itself belongs under "## Also seen".
export function checkSideRows(text) {
  return mismatchRows(text).filter((r) => !/missing in ticket/.test(r.label) && /^\W*(?:related to|not covered|not (?:stated|mentioned|in the ticket)|nothing about|the ticket (?:is silent|says nothing))/i.test(r.ticket))
    .map((r) => ({ line: r.line, rule: 'side-finding', msg: 'this row says the ticket makes no such claim: move it to "## Also seen" (as "related to AC<n>: …") and point its case there' }));
}

// A run may stop at the first failed step: a second difference further down in the same case could stay unseen.
export function checkOneDifferencePerCase(text) {
  const nums = (m) => m.match(/\d+/g) ?? [];
  const rowsOf = (e) => { if (!/currently fail|per ticket/i.test(e)) return []; // "row 1" of a table in the app is no mismatch row
    const named = [...e.matchAll(/mismatch(?:es)? (?:rows? )?(\d+(?:(?:,? and |, )\d+)*)/gi)].flatMap((m) => nums(m[1]));
    return named.length ? named : [...e.matchAll(/currently fail[^|]*?\brows? (\d+(?:(?:,? and |, )\d+)*)/gi)].flatMap((m) => nums(m[1])); };
  return parseCases(text).flatMap((k) => {
    const all = k.rows.flatMap((r) => rowsOf(r.expected).map((n) => ({ r, n }))), first = all[0], other = first && all.find((x) => x.n !== first.n);
    return other ? [{ line: other.r.line, rule: 'one-difference', msg: `${k.id} has two differences: row ${first.n} in step ${first.r.n} and row ${other.n} in step ${other.r.n}. The first one hides the second when the case is run: write one case for each, with data that shows only that one` }] : [];
  });
}

// Distinctive bits of a text: quoted strings and numbers with a unit (16px, 10 characters, 30 days).
const bits = (s) => new Set([...s.matchAll(/«([^»]{2,})»|"([^"]{2,})"|“([^”]{2,})”/g)].map((m) => (m[1] ?? m[2] ?? m[3]).trim().toLowerCase())
  .concat([...s.matchAll(/\b(\d+(?:\.\d+)?)\s?(px|%|kb|mb|b|characters?|chars|digits|days?|hours?|minutes?|seconds?|items?|labels?)\b/gi)].map((m) => `${m[1]}${m[2].toLowerCase()}`)));
// Only message-like bits (4+ words or a sentence) and numbers with units: button names repeat across rows.
const MESSAGE_LIKE = (b) => /^\d/.test(b) || b.split(/\s+/).length >= 4 || /[.!?]$/.test(b);
// A step that says the ticket's text is NOT what to expect is fine.
const NEGATED = /\bno (?:text|message|error|toast|banner)\b|\bno ["“«]|should not (?:be )?(?:expected|shown|appear)|must not (?:be )?(?:expected|shown|appear)|is not shown|not the ticket'?s|instead of|rather than/i;
// A case may not expect, as observed, what its own mismatch row says the app does not do.
// Allowed when the step says so: "per ticket" / "currently fails" / "known mismatch".
export function checkCasesAgreeWithMismatches(text, atlasTexts = []) {
  const atlas = atlasTexts.join('\n').toLowerCase();
  const wrong = new Map(); // ticket-only bit -> mismatch row line
  for (const r of mismatchRows(text)) {
    if (!isMismatch(r.label)) continue;
    const appBits = bits(r.app);
    for (const b of bits(r.ticket)) if (MESSAGE_LIKE(b) && !atlas.includes(b) && !appBits.has(b) && ![...appBits].some((x) => x.includes(b))) wrong.set(b, r.line);
  }
  if (!wrong.size) return [];
  const problems = [];
  for (const k of parseCases(text)) for (const row of k.rows) {
    if (/per ticket|currently fails|known mismatch|expected to fail/i.test(row.expected) || NEGATED.test(row.expected)) continue;
    const eb = bits(row.expected);
    for (const [b, ml] of wrong) if (eb.has(b)) problems.push({ line: row.line, rule: 'cases-agree', msg: `${k.id} step ${row.n} expects "${b}", but mismatch row (line ${ml}) says the app doesn't do that. Expect what the app does, or write "Expected (per ticket, currently fails): …"` });
  }
  return problems;
}

// Text quoted from the ticket in an Expected cell that the atlas never saw must be marked as the ticket's.
export function checkTicketTextMarked(text, ticketText, atlasTexts) {
  const atlas = atlasTexts.join('\n').toLowerCase(); const ticket = ticketText.toLowerCase();
  const problems = [];
  for (const k of parseCases(text)) for (const row of k.rows) {
    if (/per ticket|not seen in (?:the )?app|currently fails/i.test(row.expected) || NEGATED.test(row.expected)) continue;
    for (const m of row.expected.matchAll(/"([^"]{8,})"|“([^”]{8,})”/g)) {
      const q = (m[1] ?? m[2]).trim().toLowerCase();
      if (q.split(/\s+/).length < 2 || !ticket.includes(q) || atlas.includes(q)) continue;
      problems.push({ line: row.line, rule: 'ticket-text', msg: `${k.id} step ${row.n}: "${m[1] ?? m[2]}" comes from the ticket and was not seen in the app; check it in the app, or mark it "(per ticket, not seen in app)"` });
    }
  }
  return problems;
}

// "AC1, AC3-AC5 and 7" -> [1, 3, 4, 5, 7]
export const acList = (s) => [...new Set([...String(s).matchAll(/\bAC\s?(\d+(?:\s*(?:,|and|&|\+|-|–|to|\/)\s*(?:AC\s?)?\d+\b)*)/gi)].flatMap((m) => {
  const out = [];
  for (const x of m[1].matchAll(/(\d+)(?:\s*(?:-|–|to)\s*(?:AC\s?)?(\d+))?/gi)) for (let n = +x[1]; n <= Math.min(+(x[2] ?? x[1]), +x[1] + 99); n++) out.push(n);
  return out;
}))];

// Numbers of a ticket's criteria, however it is written: "AC1: …" lines, a numbered list, or plain bullets under a
// heading "Acceptance criteria" (Markdown, bold or plain). [] = none found.
export function ticketCriteria(text) {
  const ls = text.replace(/\r\n?/g, '\n').split('\n');
  const named = ls.map((l) => l.match(/^\s*(?:[-*+]\s+|#+\s+|\|\s*|\d+[.)]\s+)?\**AC[\s#-]?(\d+)\b/i)?.[1]).filter(Boolean).map(Number);
  if (named.length) return [...new Set(named)];
  const at = ls.findIndex((l) => /^\W*(?:acceptance\s+criteria|akzeptanzkriterien|crit[eè]res\s+d.acceptation|criterios\s+de\s+aceptaci[oó]n)\W*$/i.test(l));
  if (at < 0) return [];
  const level = ls[at].match(/^#+/)?.[0].length ?? 9, body = [];
  for (const l of ls.slice(at + 1)) { const h = l.match(/^(#+)\s/); if ((h && h[1].length <= level) || (/^\*\*[^*]+\*\*:?\s*$/.test(l) && level === 9)) break; body.push(l); }
  const numbered = body.map((l) => l.match(/^\s{0,3}(\d+)[.)]\s/)?.[1]).filter(Boolean).map(Number);
  if (numbered.length) return [...new Set(numbered)];
  return body.filter((l) => /^\s?(?:[-*+•]|\[[ x]\])\s+\S/i.test(l)).map((_, i) => i + 1);
}

const partOf = (text, name) => text.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^#{1,2}\\s|(?![\\s\\S]))`, 'im'))?.[1] ?? '';
const atStart = (l) => acList(l.replace(/^\s*[-*]\s+/, '').split(/:\s|→|->/)[0]);

// Every criterion of the ticket ends somewhere: looked at (or a reason why not) and with a case (or a reason why not).
export function checkEveryCriterion(text, criteria) {
  const problems = [], add = (msg) => problems.push({ line: 1, rule: 'criteria', msg });
  const lines = (name) => partOf(text, name).split('\n').filter((l) => /^\s*[-*]\s/.test(l));
  const rows = mismatchRows(text), open = new Set(lines('Not checked').flatMap(atStart));
  for (const r of rows) if (/^open\b/.test(r.label)) for (const n of acList(r.cells.join(' '))) open.add(n);
  const looked = new Set([...lines('Checked in the app').flatMap(atStart), ...rows.flatMap((r) => acList(r.ticket)), ...open]);
  const covered = new Set([...open, ...lines('Already covered').flatMap(atStart), ...parseCases(text).flatMap((k) => acList(k.title)),
    ...text.split('\n').filter((l) => /\*\*Source:?\*\*/i.test(l)).flatMap((l) => acList(l.slice(l.search(/\*\*Source/i))))]);
  const a = criteria.filter((n) => !looked.has(n)), b = criteria.filter((n) => looked.has(n) && !covered.has(n));
  if (a.length) add(`nothing says that AC${a.join(', AC')} ${a.length > 1 ? 'were' : 'was'} checked: check ${a.length > 1 ? 'them' : 'it'} in the app and add "- AC<n>: what you did → what you saw" under "## Checked in the app", or a line with the reason under "## Not checked, and why"`);
  if (b.length) add(`no case for AC${b.join(', AC')}: write one (its Source names the criterion), or list the old case under "## Already covered"`);
  return problems;
}

// "Not tried" is no reason, also without the words "open question".
export function checkReasons(text) {
  const problems = [], lines = text.split('\n');
  let inNot = false, inCase = false;
  lines.forEach((l, i) => {
    if (/^#{1,2}\s/.test(l)) { inNot = /^##\s+Not checked/i.test(l); inCase = false; } else if (/^###\s/.test(l)) inCase = true;
    if (inCase) return;
    const item = (inNot && /^\s*[-*]\s+\**AC\s?\d/i.test(l)) || (l.startsWith('|') && mismatchRows(text).some((r) => r.line === i + 1 && /^open\b/.test(r.label)));
    if (!item || BLOCKER.test(l)) return;
    const rest = l.replace(/\bAC\s?\d+/gi, '').replace(/\bopen\b|[^\p{L}]/giu, '');
    if (rest.length < 6 || UNTRIED.test(l) || /\bskipp?ed\b|\b(?:no|out of|ran out of|lack of) time\b|\blater\b|\buntested\b/i.test(l)) problems.push({ line: i + 1, rule: 'open-points', msg: `"${l.trim().slice(0, 80)}": not tried is no reason. Check it in the app now, or name what blocks it (a forbidden action, a person needed, the app unreachable)` });
  });
  return problems;
}

// --thorough (write-cases without --quick): the edges of every criterion and the second look must be written down.
export function checkThorough(text, ticketText = '', criteria = ticketCriteria(ticketText)) {
  if (/Atlas only \(app unreachable\)|pre-?UI/i.test(text.split('\n').slice(0, 6).join('\n'))) return []; // nothing could be tried
  const part = (name) => text.match(new RegExp(`^##\\s+${name}[^\\n]*\\n([\\s\\S]*?)(?=^#{1,2}\\s|(?![\\s\\S]))`, 'im'))?.[1]?.trim();
  const problems = []; const add = (rule, msg) => problems.push({ line: 1, rule, msg });
  const edges = part('Edges tried');
  if (!edges) add('edges', 'no "## Edges tried" section: one line per criterion with the edges you tried and what you saw');
  else {
    const lines = edges.split('\n').filter((l) => /^\s*[-*]\s/.test(l));
    const has = (n) => lines.some((l) => new RegExp(`^\\s*[-*]\\s+\\**(?:AC\\s?\\d+\\s*,\\s*)*AC\\s?${n}\\b`, 'i').test(l) && /→|->|no edges?:/i.test(l));
    const left = criteria.filter((n) => !has(n));
    if (left.length) add('edges', `no edges for AC${left.join(', AC')}: try them now, or write "AC<n>: no edges: <why none can happen>"`);
    // Free text that looks like a number or a code word is easily changed on saving, and easily forgotten in a test.
    const std = lines.filter((l) => /^\s*[-*]\s+\**standard inputs?\b/i.test(l));
    if (!std.length) add('edges', 'no "- Standard inputs: …" line under "## Edges tried": save the standard inputs in every free text field of the ticket now, or write "- Standard inputs: no free text field in this ticket"');
    else for (const full of std) if (!/no free[- ]text field/i.test(full)) {
      // The honest way out: "not saved: 0, null: creating is not allowed here". The reason must be a real blocker, never time or effort.
      const out = full.match(/not saved:\s*([^:;]+):\s*([^;]+)/i), l = out ? full.replace(out[0], '') : full, left = out ? out[1] : '';
      if (out && !/not allowed|allow_create|(?:can|could)(?:n?'?t| ?not) be (?:deleted|cleaned)|no other field|refused|too short|max(?:imum)?\b|limit of|read[- ]only|forbidden/i.test(out[2])) { add('edges', `standard inputs not saved: "${out[2].trim()}" is no reason. Name what stops you (creating is not allowed, the record could not be deleted, the field refused it), or save them now`); continue; }
      const STD = ['000123', '1.50', '1e3', 'true', 'null', 'only spaces'], some = STD.some((v) => !left.includes(v)); // some: at least one was to be saved
      const miss = STD.filter((v) => !l.includes(v) && !left.includes(v));
      if (/\b(?:together|combined|in (?:one|a few|a single) (?:text|value|string)s?|rather than (?:one by one|alone)|not tried|as one (?:text|value))\b/i.test(l)) add('edges', 'standard inputs must be saved one by one, each as the whole text, and all of them: put together they hide the bug. Do the missing ones now');
      else if (miss.length || (some && !/→|->/.test(l))) add('edges', `standard inputs not done: ${miss.length ? `try ${miss.join(', ')}` : 'write what you saw after "→"'}`);
      else if (some && !/\bused in:\s*\S/i.test(l)) add('edges', 'standard inputs: add "used in: …". Search, filter, list or link by each saved value wherever the ticket uses that field, and write what you got (or "used in: nowhere else")');
    }
  }
  const second = part('Second look');
  if (!second) add('second-look', 'no "## Second look" section: start the second look, repeat what it found, and list each difference with its result');
  else if (/\b(?:same session|not (?:by )?an? (?:separate|independent)|done by (?:me|myself)|(?:cost|budget|time) (?:limit|budget|reasons?))\b/i.test(second) && !/agent failed:\s*\S/i.test(second))
    add('second-look', 'the second look must be done by the reconqa:second-look agent: start it now (cost and time are no reason to skip it)');
  else if (!/agent failed:\s*\S/i.test(second)) {
    // The agent's own count, so that nothing it reported gets lost on the way into this file.
    const said = second.match(/agent reported:?\s*(\d+)/i), got = second.split('\n').filter((l) => /^\s*[-*]\s+/.test(l) && !/^\s*[-*]\s+none\b/i.test(l) && !/agent reported/i.test(l)).reduce((n, l) => n + Number(l.match(/\((\d+) lines\)/i)?.[1] ?? 1), 0);
    if (!said) add('second-look', 'start the section with "Agent reported: <n>", the number of lines under its "## Differences" (0 if none)');
    else if (Number(said[1]) > got) add('second-look', `the agent reported ${said[1]} difference(s), but ${got} are listed here: one line each, with its result (write "(2 lines)" where two of them are one problem)`);
  }
  if (second) for (const l of second.split('\n')) {
    if (/^\s*[-*]\s+\**AC\s?\d/i.test(l) && !/\brow \d+|also seen|not confirmed:\s*\S/i.test(l)) add('second-look', `no result for "${l.trim().slice(0, 80)}": repeat it, then write "row <n>", "also seen" or "not confirmed: <what you saw>"`);
    else if (/\bnot (?:repeated|re-?tried|reproduced by me|checked again)\b/i.test(l)) add('second-look', `"${l.trim().slice(0, 80)}": repeat it in the app now, also when it is only "also seen"`);
  }
  return problems;
}

// The same ID in two files: results and uploads get mixed up.
function otherFileIds(file, cases) {
  const ids = new Map(cases.map((c) => [c.id, c.line])), dir = dirname(file), hits = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md') && join(dir, x) !== file)) {
    const same = parseCases(readFileSync(join(dir, f), 'utf8').replace(/\r\n?/g, '\n')).filter((c) => ids.has(c.id)).map((c) => c.id);
    if (same.length) hits.push({ line: ids.get(same[0]), rule: 'id-in-use', msg: `${same.length} case ID(s) are also used in ${f} (${same.slice(0, 4).join(', ')}${same.length > 4 ? ', …' : ''}): number the cases of a new file after the highest one in use` });
  }
  return hits;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2); const th = args.indexOf('--thorough'); if (th >= 0) args.splice(th, 1);
  const pi = args.indexOf('--project');
  const project = pi >= 0 ? args.splice(pi, 2)[1] : '.';
  const file = args[0];
  if (!file) { console.error('usage: check-cases.mjs --project <dir> <cases.md>'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Config has errors; run the validator first.'); process.exit(2); }
  // The generated summary only repeats lines from below: check each line once.
  const text = blankSummary(readFileSync(file, 'utf8').replace(/\r\n?/g, '\n'));
  const r = checkCases(text, config);
  // Decisions and known issues the cases rely on must exist and still be active.
  const ctx = kbContext(project, config);
  for (const p of checkKbCitations(text, ctx)) r.problems.push({ line: p.line, rule: 'knowledge-base', msg: p.message });
  // Pre-UI expectations: each cites a ticket, manual or imported source that contains the text.
  const pre = checkPreUi(text, ctx);
  for (const p of pre.problems) r.problems.push({ line: p.line, rule: 'pre-ui', msg: p.message });
  r.problems.push(...checkOpenPoints(text));
  r.problems.push(...checkTriedNothing(text), ...checkMismatchObserved(text), ...checkBudgetReason(text), ...checkSignedOut(text), ...checkMovingTime(text), ...checkSecondUserSetup(text), ...checkOneDifferencePerCase(text));
  let decided = [];
  try { if (/^\s*(?:Ticket:|.*·\s*Ticket:)/m.test(text.split('\n').slice(0, 6).join('\n'))) { const h = loadHistory(ctx); r.problems.push(...checkAlreadyCovered(text, h)); decided = checkDecidedCases(text, h); } }
  catch (e) { r.problems.push({ line: 1, rule: 'already-covered', msg: e.message }); }
  const warnings = [...(th >= 0 ? [] : checkNotCheckedSection(text)), ...otherFileIds(resolve(file), parseCases(text)), ...checkLeftOnOthers(text), ...checkNoMatchRows(text), ...checkSideRows(text), ...decided];
  // A cases file that names its atlas is grounded here too, not only when a skill remembers to run it.
  const atlasList = ((text.split('\n').slice(0, 6).join('\n').match(/\bAtlas:\s*([^·(\n]+)/) ?? [])[1] ?? '').split(/[,\s]+/).filter((x) => /\.md$/.test(x));
  const ticketRef = (text.split('\n').slice(0, 6).join('\n').match(/\bTicket:\s*([^·\n]+)/) ?? [])[1]?.replace(/\s+\([^)]*\)\s*$/, '').replace(/[`<>]/g, '').trim();
  // A ticket that points back to an earlier agreement: every team answer file found must be accounted for.
  const ticketFile = ticketRef && inside(project, resolve(project, ticketRef)) ? resolve(project, ticketRef) : null;
  const ticketText = ticketFile && existsSync(ticketFile) && statSync(ticketFile).isFile() ? readFileSync(ticketFile, 'utf8') : '';
  if (ticketText && pointsBack(ticketText).length) r.problems.push(...checkTeamAnswers(text, ticketText, findAnswerFiles(project, { skip: ownDirs(ctx) })));
  if (th >= 0) {
    // A ticket without criteria of its own: the cases file names them ("## Criteria", "- AC1: …").
    const own = ticketCriteria(partOf(text, 'Criteria')), criteria = ticketCriteria(ticketText).length ? ticketCriteria(ticketText) : own;
    if (!ticketText.trim()) r.problems.push({ line: 1, rule: 'criteria', msg: `the ticket "${ticketRef ?? '(none in the header)'}" was not found or is empty: save the ticket's text in the project (tickets/<key>.md) and name that file in the header` });
    else if (!criteria.length) r.problems.push({ line: 1, rule: 'criteria', msg: 'no acceptance criteria found in the ticket: add "## Criteria" to this file, above "## Checked in the app", with every claim of the ticket as its own line "- AC<n>: <what the ticket says>"' });
    r.problems.push(...checkThorough(text, ticketText, criteria), ...checkEveryCriterion(text, criteria), ...checkReasons(text), ...checkNotCheckedSection(text));
  }
  r.problems.push(...checkTeamSection(text, ctx.testDomain));
  const atlasTexts = [];
  for (const ref of atlasList) {
    // A bare page name ("labels.md") is looked up in the atlas folder; a path is taken from the project.
    const af = [resolve(project, ref), join(ctx.atlasDir, ref)].filter((f) => inside(project, f)).find((f) => existsSync(f)) ?? resolve(project, ref);
    if (!inside(project, af)) { r.problems.push({ line: 1, rule: 'grounding', msg: `the atlas named in the header (${ref}) is outside the project` }); continue; }
    if (!existsSync(af)) r.problems.push({ line: 1, rule: 'grounding', msg: `the atlas named in the header (${ref}) was not found` });
    else atlasTexts.push(readFileSync(af, 'utf8'));
  }
  r.problems.push(...checkCasesAgreeWithMismatches(text, atlasTexts));
  if (atlasTexts.length && ticketText) r.problems.push(...checkTicketTextMarked(text, ticketText, atlasTexts));
  if (atlasTexts.length) {
    const markup = config.cases?.ui_string_markup ?? 'guillemets';
    for (const m of checkGrounding(text, atlasTexts, markup).missing) r.problems.push({ line: m.line, rule: 'grounding', msg: `«${m.text}» is not in the atlas (${atlasList.join(', ')})` });
  }
  r.problems.sort((a, b) => a.line - b.line);
  for (const p of r.problems) console.log(`line ${p.line} [${p.rule}] ${p.msg}`);
  for (const w of warnings) console.log(`warning: line ${w.line} [${w.rule}] ${w.msg}`);
  if (pre.expectations) console.log(`${pre.expectations} expected text(s) written before the screen existed (‹expected›): not yet checked against the app. Run /reconqa:reconcile once the screen is built.`);
  console.log(`${r.cases} cases, ${r.problems.length} problem(s)`);
  process.exit(r.problems.length ? 1 : 0);
}
