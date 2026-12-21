import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { load } from '../plugins/reconqa/scripts/lib/kit.mjs';
import { addRule, addRuleToText } from '../plugins/reconqa/scripts/lib/kit-rules.mjs';

const KIT = join(dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'reconqa', 'scripts', 'kit.mjs');
function project(kit) {
  const dir = mkdtempSync(join(tmpdir(), 'reconqa-'));
  mkdirSync(join(dir, '.reconqa'));
  writeFileSync(join(dir, '.reconqa', 'kit.yml'), kit);
  return dir;
}
const rule = { id: 'no-target', text: 'Say "test account", never "target"', scope: ['write-cases'], check: { field: 'any', must_not_match: '\\btarget\\b', ignore_case: true } };

test('adds a rule where there was none, keeping comments', () => {
  const dir = project('version: 1\n# our team kit\ncases:\n  max_steps: 6\n');
  const r = addRule(dir, rule);
  assert.equal(r.ok, true);
  const text = readFileSync(join(dir, '.reconqa', 'kit.yml'), 'utf8');
  assert.match(text, /# our team kit/);
  const k = load(dir);
  assert.deepEqual(k.errors, []);
  assert.deepEqual(k.config.rules, [rule]);
  assert.equal(k.config.cases.max_steps, 6);
});

test('replaces rules: [] and appends to an existing list', () => {
  const t1 = addRuleToText('version: 1\nrules: []\nwords:\n  banned: []\n', rule);
  assert.match(t1, /^rules:\n  - id: no-target/m);
  const t2 = addRuleToText(t1, { id: 'short-cases', text: 'Keep cases to 8 steps' });
  const dir = project(t2);
  const k = load(dir);
  assert.deepEqual(k.errors, []);
  assert.deepEqual(k.config.rules.map((r) => r.id), ['no-target', 'short-cases']);
  assert.deepEqual(k.config.words.banned, []);
});

test('refuses a duplicate id or an invalid regex, and writes nothing', () => {
  const dir = project('version: 1\n');
  assert.equal(addRule(dir, rule).ok, true);
  const before = readFileSync(join(dir, '.reconqa', 'kit.yml'), 'utf8');
  assert.equal(addRule(dir, rule).ok, false);
  const bad = addRule(dir, { id: 'bad', text: 'x', check: { field: 'any', must_not_match: '(a+)+' } });
  assert.equal(bad.ok, false);
  assert.equal(readFileSync(join(dir, '.reconqa', 'kit.yml'), 'utf8'), before);
});

test('CLI dry run shows the rule and changes nothing', () => {
  const dir = project('version: 1\n');
  const out = execFileSync('node', [KIT, 'add-rule', '--project', dir, '--id', 'no-step-numbers', '--text', 'No step numbers in Expected', '--field', 'expected', '--must-not-match', 'step \\d', '--ignore-case', '--dry-run'], { encoding: 'utf8' });
  assert.match(out, /Would add/);
  assert.match(out, /must_not_match: "step \\\\d"/);
  assert.equal(readFileSync(join(dir, '.reconqa', 'kit.yml'), 'utf8'), 'version: 1\n');
});
