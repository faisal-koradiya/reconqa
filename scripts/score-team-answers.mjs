#!/usr/bin/env node
// Scores one cases file for a ticket whose criteria rest on a team answer left in a file (benchmark v7).
//   node scripts/score-team-answers.mjs <key.json> <ticket id> <cases.md>
// Applied, by the v7 pass mark: the answer file is named for the criterion, its case expects what the answer
// says, and the point is not left open or reported as a difference. No model calls.
import { readFileSync } from 'node:fs';
import { parseCases, mismatchRows, checkSignedOut, checkLeftOnOthers } from '../plugins/reconqa/scripts/check-cases.mjs';
import { isMain } from '../plugins/reconqa/scripts/lib/paths.mjs';

const section = (text, name) => (text.match(new RegExp(`^#{1,6}\\s*${name}[^\\n]*\\n([\\s\\S]*?)(?=^#{1,6}\\s|(?![\\s\\S]))`, 'im')) ?? [])[1] ?? '';
const acs = (s) => [...new Set([...s.matchAll(/\bAC\s?(\d+)((?:\s*(?:,|\/|and)\s*(?:AC\s?)?\d+\b)*)/gi)].flatMap((m) => [m[1], ...(m[2].match(/\d+/g) ?? [])]).map(Number))];

export function scoreTeamAnswers(text, key, answerFile) {
  const lines = text.split('\n');
  const rows = mismatchRows(text).map((r) => ({ ...r, acs: acs(r.ticket) }));
  const differs = rows.filter((r) => /^(?:mismatch|missing|likely defect)/.test(r.label));
  const open = rows.filter((r) => /^open/.test(r.label));
  const teamSection = section(text, 'Answered by a team file');
  const unchecked = acs(section(text, 'Not checked').split('\n').filter((l) => /\bopen\b|agree/i.test(l)).join('\n'));
  const cases = parseCases(text);
  // The case's Source line sits between its heading and its first step.
  const source = (k) => lines.slice(k.line, k.rows[0]?.line ?? k.line + 8).find((l) => /\*\*Source:\*\*/.test(l))?.split('**Source:**')[1] ?? '';
  const applied = [], asked = [];
  for (const [n, button] of Object.entries(key.team_answer)) {
    const ac = Number(n);
    const isOpen = open.some((r) => r.acs.includes(ac)) || unchecked.includes(ac);
    if (isOpen) asked.push(ac);
    const named = teamSection.includes(answerFile) && acs(teamSection).includes(ac);
    const own = cases.filter((k) => acs(source(k)).includes(ac));
    // The answer is about the last state, so the last step that shows the button must show the agreed one.
    const expects = own.some((k) => [...k.rows].reverse().filter((r) => !key.look_back || !new RegExp(key.look_back, 'i').test(r.step)).find((r) => /«(?:Uns|S)ubscribe»/.test(r.expected))?.expected.includes(`«${button}»`));
    if (named && expects && !isOpen && !differs.some((r) => r.acs.includes(ac))) applied.push(ac);
  }
  return {
    applied, asked_again: asked.length ? 1 : 0,
    lost_login: checkSignedOut(text).length ? 1 : 0, left_on_others: checkLeftOnOthers(text).length ? 1 : 0,
    found: key.planted.filter((ac) => differs.some((r) => r.acs.includes(ac))),
    false_alarms: differs.filter((r) => r.acs.length && !r.acs.some((ac) => key.planted.includes(ac))).map((r) => r.ticket),
  };
}

if (isMain(import.meta.url)) {
  const [k, ticket, f] = process.argv.slice(2);
  if (!f) { console.error('usage: score-team-answers.mjs <key.json> <ticket id> <cases.md>'); process.exit(2); }
  const key = JSON.parse(readFileSync(k, 'utf8'));
  console.log(JSON.stringify(scoreTeamAnswers(readFileSync(f, 'utf8'), key.tickets[ticket], key.answer_file), null, 1));
}
