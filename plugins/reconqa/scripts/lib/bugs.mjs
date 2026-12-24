// Past bugs → risk checklists. No model calls: the script reads a bug export (CSV from any tracker), keeps only
// the fields ReconQA needs, and checks the risks.md files the kb skill writes from it.
//   - The raw export is never copied into the project (it usually holds reporter and assignee names and emails).
//   - Emails in kept text are masked; a line that looks like a password, token or key is dropped.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { basename, join } from 'node:path';
import { csvRecords, shiftedRows } from './csv.mjs';
import { looksSecret } from './kit.mjs';
import { parseIndex } from './kb.mjs';
import { relPath } from './paths.mjs';
import { loadHistory } from './history.mjs';
import { today as localToday } from './today.mjs';

// Column names bug trackers use in CSV exports (first match wins, in this order).
export const BUG_COLUMNS = {
  id: ['issue key', 'key', 'bug id', 'defect id', 'issue id', 'id', 'work item id', 'issue iid', 'number', 'ticket', 'ticket id', '#', 'nr', 'nr.', 'no', 'no.', 'bug no', 'bug no.', 'sr no', 's.no', 'sl no'],
  title: ['summary', 'title', 'subject', 'name'],
  text: ['description', 'details', 'steps to reproduce', 'body', 'comment'],
  area: ['component', 'components', 'component/s', 'area', 'module', 'feature', 'category', 'epic', 'section'],
  severity: ['severity', 'priority', 'impact'],
  status: ['status', 'state', 'resolution'],
  created: ['created', 'created at', 'date', 'opened', 'reported'],
  where: ['environment', 'found in', 'found in environment', 'source', 'origin', 'labels', 'label', 'tags', 'issue type', 'type'],
};
export const PROD_WORDS = /\b(prod|production|live|customer|customers|client|field)\b/i;
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const MAX_TEXT = 600;

export function bugColumns(header) {
  const out = {};
  for (const [k, names] of Object.entries(BUG_COLUMNS)) out[k] = names.find((n) => header.includes(n)) ?? null;
  return out;
}

// Bug text often has pasted credentials ("api_key=…", "password: …"): drop those lines as well.
const ASSIGNED_SECRET = /\b(?:api[_-]?key|secret|token|passw(?:or)?d|pwd|auth)\s*[:=]\s*\S{6,}/i;
export const cleanText = (s) => String(s ?? '').split('\n').filter((l) => !looksSecret(l) && !ASSIGNED_SECRET.test(l)).join('\n').replace(EMAIL, '[email]').replace(/\s+/g, ' ').trim();

// { columns, bugs: [{ id, title, text, area, severity, status, created, prod }], problems }
export function parseBugs(text) {
  const { header, records } = csvRecords(text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'));
  const columns = bugColumns(header), problems = shiftedRows(records);
  if (!columns.title) throw new Error(`no title column (looked for: ${BUG_COLUMNS.title.join(', ')}); columns found: ${header.join(', ')}`);
  const seen = new Set(), bugs = [];
  for (const r of records) {
    const v = (k) => (columns[k] ? r.values[columns[k]] : '');
    const title = cleanText(v('title'));
    if (!title) continue;
    let id = cleanText(v('id')) || `row-${r.row}`;
    if (seen.has(id)) { problems.push(`id ${id} appears twice; the second is ${id}-${r.row}`); id = `${id}-${r.row}`; }
    seen.add(id);
    const where = columns.where ? cleanText(v('where')) : '';
    bugs.push({ id, title, text: cleanText(v('text')).slice(0, MAX_TEXT), area: cleanText(v('area')), severity: cleanText(v('severity')), status: cleanText(v('status')), created: cleanText(v('created')), prod: PROD_WORDS.test(where) });
  }
  if (!columns.id) problems.push('no id column: bugs are numbered by row (row-<n>); add an id column to cite them');
  if (!columns.area) problems.push('no component or area column: features are guessed from the words only');
  return { columns, bugs, problems };
}

// Count per area value, most first (helps the skill map tracker components to knowledge-base features).
export function areaCounts(bugs) {
  const m = new Map();
  for (const b of bugs) for (const a of (b.area || '(none)').split(/[,;]\s*/)) m.set(a, (m.get(a) ?? 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

// Every bug id from every bugs work file (.reconqa/work/bugs-*.json).
export function knownBugIds(project) {
  const dir = join(project, '.reconqa', 'work'), ids = new Set();
  if (!existsSync(dir)) return ids;
  for (const f of readdirSync(dir).filter((f) => /^bugs-.*\.json$/.test(f) && !/\.part\d+\.json$/.test(f))) {
    try { for (const b of JSON.parse(readFileSync(join(dir, f), 'utf8')).bugs ?? []) ids.add(b.id); } catch { /* a broken work file is reported by check-risks */ }
  }
  return ids;
}

// One risk item: "- R<n> [⚠] <what went wrong> — check: <what to check> [src: bug:<id>, bug:<id>]"
export const RISK_LINE = /^-\s+R(\d+)\s+(⚠\s+)?(.+?)\s+[—–-]{1,2}\s+check:\s+(.+?)\s*\[src:\s*([^\]]+)\]\s*(\(\d+ bugs?\))?\s*$/;
export const MAX_RISKS = 15;

// Bug ids cited by risks that don't come from an import: the team's history and the missed-bug reports.
function otherBugIds(ctx) {
  const ids = new Set();
  try { for (const r of loadHistory(ctx)) if (r.kind === 'bug' && r.id) ids.add(r.id); } catch { /* reported elsewhere */ }
  const dir = ctx.reportsDir;
  if (dir && existsSync(dir)) for (const f of readdirSync(dir).filter((x) => /^missed-.*\.md$/.test(x))) { const id = readFileSync(join(dir, f), 'utf8').match(/\*\*Bug:\*\*\s*([^\s·]+)/)?.[1]; if (id) ids.add(id); }
  return ids;
}

// One new risk from a bug that was missed: { id, entry, file, text } or { problem }. folder: a feature, or "cross-area".
export function addRisk(ctx, folder, { what, check, bug, today = localToday() }) {
  const one = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
  const w = one(what), c = one(check), b = one(bug).replace(/^bug:/, '');
  if (!w || !c || !b) return { problem: 'give --what, --check and --bug' };
  if (/\s[—–-]{1,2}\s/.test(w)) return { problem: '--what must not have a dash between words (it separates the two parts)' };
  if (/[\[\]]/.test(w + c)) return { problem: 'leave [ and ] out' };
  if (!/^[A-Za-z0-9][\w.#-]*$/.test(b)) return { problem: '--bug must be the bug\'s ID, e.g. SHOP-42' };
  if (cleanText(`${w} ${c}`) !== `${w} ${c}`) return { problem: 'the text has an email address or something like a password: leave it out' };
  const rows = existsSync(join(ctx.root, 'index.md')) ? parseIndex(readFileSync(join(ctx.root, 'index.md'), 'utf8')).rows : [];
  const row = rows.find((r) => r.folder === folder);
  if (folder !== 'cross-area' && !row) return { problem: `no feature "${folder}" (features: ${rows.map((r) => r.folder).join(', ') || 'none'}; or cross-area)` };
  const file = folder === 'cross-area' ? join(ctx.root, 'risks.md') : join(ctx.root, folder, 'risks.md');
  const old = existsSync(file) ? readFileSync(file, 'utf8') : `# Risks: ${row?.feature ?? 'every area'}\nEach item is a past failure; new cases should check it. Report only: never a to-do list for old test suites.\n\n`;
  const nums = [...old.matchAll(/^-\s+R(\d+)\b/gm)].map((m) => +m[1]);
  if (nums.length >= MAX_RISKS) return { problem: `${relPath(ctx.project, file)} already has ${nums.length} risks: merge two similar ones first` };
  const id = `R${Math.max(0, ...nums) + 1}`, entry = `- ${id} ⚠ ${w} — check: ${c} [src: bug:${b}] (1 bug)`;
  return { id, entry, file, date: today, text: `${old.replace(/\n*$/, nums.length ? '\n' : '\n\n')}${entry}\n` };
}

// Problems in the risks.md files: the root one (cross-area) and one per feature folder in index.md.
export function checkRisks(ctx, { known = knownBugIds(ctx.project), testDomain = ctx.testDomain ?? 'example.test' } = {}) {
  const problems = [], files = [], others = otherBugIds(ctx);
  const add = (file, line, message) => problems.push({ file: relPath(ctx.project, file), line, message });
  const index = join(ctx.root, 'index.md');
  const folders = existsSync(index) ? parseIndex(readFileSync(index, 'utf8')).rows.map((r) => r.folder) : [];
  for (const f of [join(ctx.root, 'risks.md'), ...folders.map((d) => join(ctx.root, d, 'risks.md'))]) if (existsSync(f)) files.push(f);
  for (const f of files) {
    const lines = readFileSync(f, 'utf8').split('\n');
    let items = 0;
    lines.forEach((l, i) => {
      if (looksSecret(l)) add(f, i + 1, 'looks like a password, token or key: remove it');
      const emails = (l.match(EMAIL) ?? []).filter((e) => !e.toLowerCase().endsWith(`@${testDomain}`));
      if (emails.length) add(f, i + 1, 'has an email address: risks name roles, never people');
      if (!/^-\s+R\d+/.test(l)) return;
      items++;
      const m = l.match(RISK_LINE);
      if (!m) { add(f, i + 1, 'risk line must read: - R<n> [⚠] <what went wrong> — check: <what a case should check> [src: bug:<id>, …]'); return; }
      const ids = m[5].split(/[,;]\s*/).map((s) => s.trim()).filter(Boolean);
      if (!ids.length || ids.some((s) => !/^bug:/.test(s))) add(f, i + 1, 'cite the bugs as [src: bug:<id>, bug:<id>]');
      for (const s of ids.filter((s) => /^bug:/.test(s))) if (known.size && !known.has(s.slice(4)) && !others.has(s.slice(4))) add(f, i + 1, `${s} is not in the imported bugs (kb.mjs import-bugs)`);
    });
    if (items > MAX_RISKS) add(f, null, `${items} risks: keep the ${MAX_RISKS} that matter most (merge similar ones)`);
    if (!items) add(f, null, 'no risk items');
  }
  return { files: files.map((f) => relPath(ctx.project, f)), problems };
}

export const workName = (file) => `bugs-${basename(file).replace(/\.[^.]+$/, '').replace(/[^\p{L}\p{N}._-]+/gu, '-')}`;
