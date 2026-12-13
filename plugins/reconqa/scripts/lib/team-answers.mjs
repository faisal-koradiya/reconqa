// Team answers that live outside the knowledge base: an answers or decisions file the team dropped
// into the project, meeting notes, a decision log. A ticket that says "as agreed for the open question
// in follow-up 1" points back at one of these; ReconQA must read it instead of asking again.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, extname, basename } from 'node:path';

// File names that usually hold a team's answers or decisions.
export const ANSWER_FILE = /(answer|decision|decided|agreed|agreement|minutes|meeting|adr\b|faq)/i;
// Wording in a ticket that points back to an earlier agreement.
export const POINTS_BACK = /\b(as agreed|agreed (?:for|in|on|with|at)|(?:the )?agreed (?:answer|behaviou?r|decision)|as decided|decided (?:in|on|for|at)|as discussed|earlier (?:agreement|decision|answer)|team'?s? (?:answer|decision)|see the (?:answer|decision)|per the (?:answer|decision)|answer to the open question)\b/i;

const SKIP = new Set(['node_modules', '.git', '.reconqa', 'dist', 'build', 'coverage']);

// Answer files in the project, at most `depth` folders down. The knowledge base itself (kbRoot) and
// hidden folders are skipped: decisions there are already loaded with `kb.mjs load`.
export function findAnswerFiles(project, { kbRoot = null, depth = 3 } = {}) {
  const out = [];
  const walk = (dir, d) => {
    let names;
    try { names = readdirSync(dir).sort(); } catch { return; }
    for (const n of names) {
      if (n.startsWith('.') || SKIP.has(n)) continue;
      const p = join(dir, n);
      if (kbRoot && p === kbRoot) continue;
      let st;
      try { st = statSync(p); } catch { continue; }
      if (st.isDirectory()) { if (d < depth) walk(p, d + 1); continue; }
      if (!['.md', '.txt'].includes(extname(n).toLowerCase())) continue;
      if (ANSWER_FILE.test(basename(n, extname(n)))) out.push(relative(project, p));
    }
  };
  if (existsSync(project)) walk(project, 0);
  return out;
}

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

// A cases file for a ticket that points back must say what it did with every answer file found:
// followed it (under "Answered by a team file") or read it and found no answer. Naming the path is enough.
export function checkTeamAnswers(casesText, ticketText, files) {
  const back = pointsBack(ticketText);
  if (!back.length || !files.length) return [];
  const missing = files.filter((f) => !casesText.includes(f) && !casesText.includes(basename(f)));
  if (!missing.length) return [];
  const acs = [...new Set(back.map((b) => b.ac).filter(Boolean))];
  return [{ line: null, rule: 'team-answers', msg: `the ticket points back to an earlier agreement${acs.length ? ` (AC${acs.join(', AC')})` : ''} and the project has ${missing.join(', ')}: read it; if it answers the question, follow it and list it under "Answered by a team file" (path and what it says), otherwise say there that it does not answer it. Do not ask the question again` }];
}
