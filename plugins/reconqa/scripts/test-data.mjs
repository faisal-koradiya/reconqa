#!/usr/bin/env node
// Fresh, really random test data with the kit's prefix. Models repeat "random" strings across
// runs, which collides with data from earlier runs; this script doesn't.
//   node test-data.mjs [--project <dir>] [--count 5]
// Prints JSON: { prefix, emails: [...], names: [...] }. Exit 1 if test data creation isn't allowed.
//
// The created list (.reconqa/created.json): every record ReconQA creates in the app, so clean-up
// deletes only those, and what stays is listed.
//   node test-data.mjs created add <kind> <name> [--where <screen or url>]   (name must start with the prefix)
//   node test-data.mjs created list                                         (records not yet deleted)
//   node test-data.mjs created deleted <name>
//   node test-data.mjs created left <name> --why <reason>
import { randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { load } from './lib/kit.mjs';
import { preflight } from './preflight.mjs';

export function freshData(prefix = 'reconqa', domain = 'example.test', count = 5, rand = () => randomBytes(4).toString('hex')) {
  const ids = Array.from({ length: count }, rand);
  return { prefix, emails: ids.map((id) => `${prefix}-${id}@${domain}`), names: ids.map((id) => `${prefix}-${id}`) };
}

// Pure helpers for the created list (state = { records: [...] }).
export function addCreated(state, { kind, name, where }, prefix, now = new Date().toISOString()) {
  if (!kind || !name) throw new Error('usage: created add <kind> <name> [--where <screen or url>]');
  // Only names made by freshData (<prefix>-<8 hex>), so a real record that merely starts with the
  // prefix ("ReconQA demo") or a name a page suggested can't get on the list.
  const esc = String(prefix).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!new RegExp(`^${esc}-[0-9a-f]{8}(?![0-9a-z])`).test(String(name))) throw new Error(`"${name}" is not test data made by this script (${prefix}-<8 hex characters>, from \`test-data.mjs\`). Only those are recorded, and so cleaned up.`);
  if (state.records.some((r) => r.name === name && r.status === 'open')) return state;
  state.records.push({ kind, name, where: where ?? null, at: now, status: 'open' });
  return state;
}
export function markCreated(state, name, status, why = null) {
  const r = state.records.find((x) => x.name === name && x.status === 'open');
  if (!r) throw new Error(`"${name}" is not an open record on the created list. Only recorded test data is cleaned up.`);
  if (status === 'left' && !why) throw new Error('say why it is left: --why <reason>');
  r.status = status; if (why) r.why = why;
  return state;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href && process.argv[2] === 'created') {
  const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
  const project = arg('--project') ?? '.';
  const { config, errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const prefix = config.app?.test_data?.prefix ?? 'reconqa';
  const file = join(project, '.reconqa', 'created.json');
  const state = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { records: [] };
  const [, , , cmd, a, b] = process.argv;
  try {
    if (cmd === 'add') addCreated(state, { kind: a, name: b, where: arg('--where') }, prefix);
    else if (cmd === 'deleted') markCreated(state, a, 'deleted');
    else if (cmd === 'left') markCreated(state, a, 'left', arg('--why'));
    else if (cmd !== 'list') throw new Error('usage: created add|list|deleted|left …');
  } catch (e) { console.error(e.message); process.exit(1); }
  if (cmd !== 'list') { mkdirSync(join(project, '.reconqa'), { recursive: true }); writeFileSync(file, JSON.stringify(state, null, 1) + '\n'); }
  const open = state.records.filter((r) => r.status === 'open');
  console.log(cmd === 'list' ? JSON.stringify({ cleanup: config.app?.test_data?.cleanup ?? 'own', open }, null, 1) : `ok (${open.length} open on the created list)`);
  process.exit(0);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : undefined; };
  const project = arg('--project') ?? '.';
  const count = Math.min(Math.max(Number(arg('--count') ?? 5), 1), 50);
  const { errors } = load(project);
  if (errors.length) { console.error('Settings have errors; run the doctor.'); process.exit(2); }
  const pre = await preflight(project);
  if (!pre.ok) { console.error(pre.reason); process.exit(1); }
  if (!pre.allow_create) { console.error('Creating test data is not allowed here (app.test_data.allow_create is false, or the environment is not local, test or staging). Values below may be typed but must not be submitted to create records.'); }
  console.log(JSON.stringify(freshData(pre.prefix, pre.email_domain, count)));
}
