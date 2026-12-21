#!/usr/bin/env node
// ReconQA config tool.
//   node kit.mjs validate [--project <dir>]   check config, print errors with file:line
//   node kit.mjs compile  [--project <dir>]   validate, then write .reconqa/.compiled.json
//   node kit.mjs show     [--project <dir>]   print the effective (merged) config as JSON
//   node kit.mjs status   [--project <dir>]   is the compiled file present and current?
//   node kit.mjs add-rule --id <id> --text <text> [--must-not-match <re>] [--dry-run]   add a team rule (validated first)
// Exit code 0 = ok, 1 = problems found, 2 = usage error.

import { load, compile, readCompiled, formatError } from './lib/kit.mjs';
import { addRule } from './lib/kit-rules.mjs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const cmd = args[0];
const pi = args.indexOf('--project');
const project = pi !== -1 ? args[pi + 1] : process.cwd();

function report(errors) {
  for (const e of errors) console.error(formatError(e));
  console.error(`\n${errors.length} problem(s) found.`);
}

switch (cmd) {
  case 'validate': {
    const r = load(project);
    if (r.errors.length) { report(r.errors); process.exit(1); }
    console.log('Config OK.');
    break;
  }
  case 'compile': {
    const r = compile(project);
    if (r.errors.length) { report(r.errors); process.exit(1); }
    console.log(`Config OK. Compiled to ${r.written}`);
    // Where pages go, so a skill never has to guess (an atlas once landed in .reconqa/atlas).
    const out = r.config?.output ?? {};
    for (const k of ['atlas', 'cases', 'bugs', 'runs', 'reports', 'kb']) if (out[k]) console.log(`output.${k}: ${resolve(project, out[k])}`);
    break;
  }
  case 'show': {
    const r = load(project);
    if (r.errors.length) { report(r.errors); process.exit(1); }
    console.log(JSON.stringify(r.config, null, 2));
    break;
  }
  case 'status': {
    const r = readCompiled(project);
    if (!r.ok) { console.error(r.reason); process.exit(1); }
    console.log('Compiled config is current.');
    break;
  }
  case 'add-rule': {
    // add-rule --id <id> --text <text> [--scope write-cases,...] [--field any] [--must-not-match <re>|--must-match <re>] [--ignore-case] [--dry-run]
    const val = (k) => { const i = args.indexOf(k); return i !== -1 ? args[i + 1] : undefined; };
    const id = val('--id'), text = val('--text');
    if (!id || !text) { console.error('usage: kit.mjs add-rule --id <id> --text <text> [--scope <list>] [--field <field>] [--must-not-match <regex> | --must-match <regex>] [--ignore-case] [--dry-run] [--project <dir>]'); process.exit(2); }
    const rule = { id, text, scope: (val('--scope') ?? 'write-cases').split(',').map((s) => s.trim()).filter(Boolean) };
    const re = { must_not_match: val('--must-not-match'), must_match: val('--must-match') };
    if (re.must_not_match || re.must_match) rule.check = { field: val('--field') ?? 'any', ...Object.fromEntries(Object.entries(re).filter(([, v]) => v)), ...(args.includes('--ignore-case') ? { ignore_case: true } : {}) };
    const r = addRule(project, rule, { dryRun: args.includes('--dry-run') });
    if (!r.ok) { report(r.errors); process.exit(1); }
    console.log(`${args.includes('--dry-run') ? 'Would add to' : 'Added to'} .reconqa/kit.yml:\n${r.added.join('\n')}`);
    if (!args.includes('--dry-run')) { const c = compile(project); if (c.errors.length) { report(c.errors); process.exit(1); } console.log('Config compiled.'); }
    break;
  }
  default:
    console.error('usage: kit.mjs <validate|compile|show|status|add-rule> [--project <dir>]');
    process.exit(2);
}
