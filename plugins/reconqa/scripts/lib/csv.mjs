// Small RFC 4180 CSV reader: quoted fields, doubled quotes, newlines inside quotes, CRLF.
// Commas, semicolons (spreadsheets in many countries) or tabs: read from the header row.
// parseCsv(text) -> array of rows (arrays of strings). Each row also has .line (1-based start line).
export function delimiterOf(text) {
  const n = { ',': 0, ';': 0, '\t': 0 };
  let quoted = false;
  for (const c of text.replace(/^\uFEFF/, '')) {
    if (c === '"') quoted = !quoted;
    else if (!quoted && c === '\n') break;
    else if (!quoted && c in n) n[c]++;
  }
  return n[';'] > n[','] && n[';'] >= n['\t'] ? ';' : n['\t'] > n[','] ? '\t' : ',';
}

function closes(s, i, sep) {
  for (let j = i + 1; j < s.length; j++) {
    if (s[j] !== '"') continue;
    if (s[j + 1] === '"') { j++; continue; }
    j++; while (s[j] === ' ') j++;
    return j >= s.length || s[j] === sep || s[j] === '\n' || s[j] === '\r';
  }
  return false;
}

export function parseCsv(text) {
  const sep = delimiterOf(text);
  const rows = [];
  let row = [], field = '', quoted = false, line = 1, rowLine = 1, i = 0;
  const s = text.replace(/^﻿/, '');
  const endField = () => { row.push(field); field = ''; };
  const endRow = () => { endField(); row.line = rowLine; if (!(row.length === 1 && row[0] === '')) rows.push(row); row = []; };
  while (i < s.length) {
    const c = s[i];
    if (quoted) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i += 2; continue; }
        quoted = false; i++; continue;
      }
      if (c === '\n') line++;
      field += c; i++; continue;
    }
    // Also after a space (`a, "b, c"`), but only when the closing quote ends the cell: ` "Save" button` stays as it is.
    if (c === '"' && (field === '' || (!field.trim() && closes(s, i, sep)))) { field = ''; quoted = true; i++; continue; }
    if (c === sep) { endField(); i++; continue; }
    if (c === '\r' && s[i + 1] === '\n') { i++; continue; }
    if (c === '\n') { endRow(); line++; rowLine = line; i++; continue; }
    field += c; i++;
  }
  if (quoted) throw new Error(`unclosed quote in the row starting on line ${rowLine}`);
  if (field !== '' || row.length) endRow();
  return rows;
}

// Rows as objects keyed by the header row (header names trimmed and lower-cased).
export function csvRecords(text) {
  const [head, ...rows] = parseCsv(text);
  if (!head) return { header: [], records: [] };
  const header = head.map((h) => h.trim().toLowerCase());
  return { header, records: rows.map((r, n) => {
    // Some trackers repeat a column (one "Labels" or "Component/s" column per value): keep every value.
    const values = {};
    header.forEach((h, k) => { const v = r[k] ?? ''; values[h] = Object.hasOwn(values, h) ? [values[h], v].filter(Boolean).join(', ') : v; });
    return { row: n + 1, line: r.line, values, extra: r.slice(header.length).filter((x) => x.trim()).length };
  }) };
}

// Rows with more cells than the header: a comma inside a text without quotes moved everything after it one column on.
export const shiftedRows = (records) => {
  const odd = records.filter((r) => r.extra);
  return odd.length ? [`${odd.length} row(s) have more cells than the header, so their texts are in the wrong columns (line ${odd.slice(0, 8).map((r) => r.line).join(', ')}${odd.length > 8 ? ', …' : ''}): a comma inside a text needs quotes around the text. Fix the file and import it again`] : [];
};

// Column names test-management exports use (CSV from spreadsheets, TestRail, Xray, Zephyr and others).
export const COLUMN_NAMES = {
  id: ['id', 'case id', 'test id', 'test case id', 'tc id', 'key', 'case', 'issue key', 'test key', 'work item id', 'external id', 'nr', 'nr.', 'no', 'no.', 'number', '#', 'sr no', 'sr. no.', 'sr.no', 's.no', 's. no.', 'sl no', 'sl. no.', 'tc no', 'tc no.', 'tc#', 'tc', 'test no', 'test no.', 'case no', 'case no.', 'testcase id', 'test_id', 'case_id', 'tc_id', 'ref', 'reference'],
  title: ['title', 'summary', 'name', 'test case', 'test name', 'case title', 'test case name', 'scenario'],
  step: ['step', 'steps', 'action', 'step action', 'test step', 'step description', 'steps (step)', 'step (action)', 'test script (step-by-step) - step', 'test steps'],
  expected: ['expected', 'expected result', 'expected results', 'step expected result', 'expected outcome', 'steps (expected result)', 'step expected', 'result', 'test script (step-by-step) - expected result'],
  preconditions: ['preconditions', 'precondition', 'pre-conditions', 'prerequisites'],
  area: ['area', 'section', 'component', 'components', 'module', 'feature', 'folder', 'section hierarchy', 'suite', 'area path', 'test repository path'],
  priority: ['priority'],
};

// Which header holds each kind of column (first match by the list order above), or null.
export function mapColumns(header) {
  const out = {};
  for (const [k, names] of Object.entries(COLUMN_NAMES)) out[k] = names.find((n) => header.includes(n)) ?? null;
  return out;
}
