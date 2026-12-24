#!/usr/bin/env node
// Checks an atlas page explore wrote: every part there, every message with its place and trigger, every rule marked
// observed or inferred, and what looked wrong said out loud instead of hidden among the rules.
//   node check-atlas.mjs --project <dir> <page.md>
// Exit 0 = clean, 1 = problems (listed), 2 = usage error.
import { existsSync, readFileSync } from 'node:fs';
import { load, looksSecret } from './lib/kit.mjs';
import { sensitive } from './lib/import.mjs';
import { cells } from './lib/table.mjs';
import { isMain } from './lib/paths.mjs';

const body = (text, name) => text.match(new RegExp(`^##\\s+${name}\\s*(?:\\([^)\\n]*\\))?\\s*$\\n?([\\s\\S]*?)(?=^#{1,2}\\s|(?![\\s\\S]))`, 'im'))?.[1] ?? null;
const bullets = (s) => (s ?? '').split('\n').filter((l) => /^\s*[-*]\s+\S/.test(l));

export function checkAtlas(raw, testDomain) {
  const text = raw.replace(/\r\n?/g, '\n'), problems = [], add = (m) => problems.push(m);
  if (!/Explored:\s*\d{4}-\d{2}-\d{2}/.test(text)) add('header: add "Explored: <YYYY-MM-DD>"');
  for (const s of ['Screens', 'Messages', 'Rules', 'Looks wrong', 'Open questions']) if (body(text, s) === null) add(`missing section "## ${s}"${s === 'Looks wrong' ? ': what a user would call broken or odd, one line each with where and how to see it, or "- none"' : ''}`);
  const screens = (body(text, 'Screens') ?? '').split(/^(?=###\s)/m).filter((s) => /^###\s/.test(s));
  if (body(text, 'Screens') !== null && !screens.length) add('Screens: no screen ("### <Screen> — <route>")');
  for (const s of screens) if (!/How to reach:\s*\S/i.test(s)) add(`${s.split('\n')[0].replace(/^###\s+/, '').trim()}: add "How to reach: …"`);
  for (const l of (body(text, 'Messages') ?? '').split('\n').filter((l) => /^\s*\|\s*M\d+\s*\|/.test(l))) {
    const c = cells(l);
    if (c.length < 5 || c.slice(1, 5).some((x) => !x || x === '?')) add(`${c[0]}: a message needs its exact text, screen, where it shows and what triggers it`);
  }
  const rules = bullets(body(text, 'Rules')).filter((l) => /\bR\d+/.test(l));
  for (const l of rules) if (!/observed|inferred/i.test(l)) add(`${l.match(/\bR\d+/)[0]}: say "observed", or "inferred: <how>"`);
  if (body(text, 'Looks wrong') !== null && !bullets(body(text, 'Looks wrong')).length) add('Looks wrong: one line per odd thing, or "- none"');
  text.split('\n').forEach((l, i) => { if (looksSecret(l) || sensitive(l, testDomain).length) add(`line ${i + 1}: looks like a password, token or a real email address; remove it`); });
  return problems;
}

if (isMain(import.meta.url)) {
  const args = process.argv.slice(2), pi = args.indexOf('--project'), project = pi >= 0 ? args.splice(pi, 2)[1] : '.';
  if (!args[0] || !existsSync(args[0])) { console.error(args[0] ? `not found: ${args[0]}` : 'usage: check-atlas.mjs --project <dir> <page.md>'); process.exit(2); }
  const { config, errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const problems = checkAtlas(readFileSync(args[0], 'utf8'), config.app?.test_data?.email_domain);
  for (const p of problems) console.log(p);
  console.log(problems.length ? `${problems.length} problem(s)` : 'Atlas page OK.');
  process.exit(problems.length ? 1 : 0);
}
