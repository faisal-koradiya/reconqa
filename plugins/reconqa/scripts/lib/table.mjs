// One reader for Markdown table rows and one writer for CSV cells, so every script reads the same row the same way.
// cells('| 1 | a \| b | c |') -> ['1', 'a | b', 'c']
export const cells = (line) => line.trim().replace(/^\|/, '').replace(/(?<!\\)\|$/, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));

// A cell starting with = + - @ (or a tab/CR) runs as a formula in spreadsheets: prefix it with '.
export const csvCell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
// Tells Excel the file is UTF-8; without it «» and accents come out wrong.
export const BOM = '\uFEFF';
