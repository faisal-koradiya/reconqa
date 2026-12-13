// Team answers that live outside the knowledge base: an answers or decisions file the team dropped
// into the project, meeting notes, a decision log. A ticket that says "as agreed for the open question
// in follow-up 1" points back at one of these; ReconQA must read it instead of asking again.
import { existsSync, readdirSync, lstatSync, realpathSync } from 'node:fs';
import { join, relative, extname, basename, resolve, sep } from 'node:path';

// File names that usually hold a team's answers or decisions.
// Whole words only, so "meeting-rooms" or "faq-billing" are not taken for team answers.
export const ANSWER_FILE = /(^|[-_ .])(answers?|decisions?|decided|agreed|agreements?|minutes|meeting-notes|adr)([-_ .]|$)/i;
// Wording in a ticket that points back to an earlier agreement.
export const POINTS_BACK = /\b(as agreed|agreed (?:for|in|on|with|at)|(?:the )?agreed (?:answer|behaviou?r|decision)|as decided (?:in|on|for|at|by)|earlier (?:agreement|decision|answer)|team'?s? (?:answer|decision)|see the (?:answer|decision)|per the (?:answer|decision)|answer to the open question|per follow-up \d+|see comment \d+)\b/i;

const SKIP = new Set(['node_modules', '.git', '.reconqa', 'dist', 'build', 'coverage']);

// Answer files in the project, at most `depth` folders down. Skipped: hidden folders, links, and
// ReconQA's own folders (`skip`: the knowledge base, atlas, cases, reports, sources), so a file the
// run writes itself never counts as a team answer.
export function findAnswerFiles(project, { skip = [], kbRoot = null, depth = 3 } = {}) {
  // Real paths on both sides: on macOS /var is a link to /private/var, so a path as written may not match.
  const real = (x) => { try { return realpathSync(resolve(x)); } catch { return resolve(x); } };
  const root = real(project);
  const skipped = new Set([...skip, kbRoot].filter(Boolean).map(real));
  const out = [];
  const walk = (dir, d) => {
    let names;
    try { names = readdirSync(dir).sort(); } catch { return; }
    for (const n of names) {
      if (n.startsWith('.') || SKIP.has(n)) continue;
      const p = join(dir, n);
      if (skipped.has(p)) continue;
      let st;
      try { st = lstatSync(p); } catch { continue; }
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) { if (d < depth) walk(p, d + 1); continue; }
      if (!['.md', '.txt'].includes(extname(n).toLowerCase())) continue;
      // Forward slashes on every OS, so the path matches what a cases file writes.
      if (ANSWER_FILE.test(basename(n, extname(n)))) out.push(relative(root, p).split(sep).join('/'));
    }
  };
  if (existsSync(root)) walk(root, 0);
  return out;
}

// The folders ReconQA writes, from kbContext.
export const ownDirs = (ctx) => [ctx.root, ctx.atlasDir, ctx.casesDir, ctx.sourcesDir, ctx.reportsDir, join(ctx.project, ctx.bugs ?? 'qa/bugs')];

// Acceptance criteria (numbered "7." or "AC7") whose text points back to an earlier agreement.
export function pointsBack(ticketText) {
  const out = [];
  let n = 0;
  for (const line of ticketText.split('\n')) {
    const m = line.match(/^\s*(?:[-*]\s*)?(?:AC\s?(\d+)[:.)]|(\d+)[.)])\s+/i);
    if (m) n = Number(m[1] ?? m[2]);
    if (POINTS_BACK.test(line)) out.push({ ac: m ? n : null, text: line.trim().slice(0, 160) });
  }
  return out;
}

// A cases file for a ticket that points back must say, under "## Answered by a team file", what it did
// with every answer file found and with every criterion that points back: followed (quoting the clause)
// or "does not answer AC<n>".
export function checkTeamAnswers(casesText, ticketText, files) {
  const back = pointsBack(ticketText);
  if (!back.length || !files.length) return [];
  const sec = (casesText.match(/^#{1,6}\s*Answered by a team file[^\n]*\n([\s\S]*?)(?=^#{1,6}\s|(?![\s\S]))/im) ?? [])[1] ?? '';
  const missing = files.filter((f) => !sec.includes(f) && !sec.includes(basename(f)));
  const acs = [...new Set(back.map((b) => b.ac).filter(Boolean))];
  const noAc = acs.filter((n) => !new RegExp(`\\bAC\\s?${n}\\b`, 'i').test(sec));
  if (!missing.length && !noAc.length) return [];
  return [{ line: null, rule: 'team-answers', msg: `the ticket points back to an earlier agreement${acs.length ? ` (AC${acs.join(', AC')})` : ''} and the project has ${files.join(', ')}: read it, and under "## Answered by a team file" give one line per criterion${noAc.length ? ` (missing: AC${noAc.join(', AC')})` : ''} with the file${missing.length ? ` (missing: ${missing.join(', ')})` : ''} and the clause you followed, or "does not answer AC<n>". Do not ask the question again` }];
}
