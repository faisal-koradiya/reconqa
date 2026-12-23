// The generated summary at the top of a cases file (see summary.mjs).
export const START = '<!-- reconqa:summary (made by a script; edit the sections below instead) -->';
export const END = '<!-- /reconqa:summary -->';
const BLOCK = /^<!-- reconqa:summary\b[^\n]*-->\n[\s\S]*?^<!-- \/reconqa:summary -->\n*/m;
export const stripSummary = (text) => text.replace(BLOCK, '');
// Same number of lines, block emptied: checkers skip the copied text and line numbers stay right.
export const blankSummary = (text) => text.replace(BLOCK, (m) => '\n'.repeat(m.split('\n').length - 1));
