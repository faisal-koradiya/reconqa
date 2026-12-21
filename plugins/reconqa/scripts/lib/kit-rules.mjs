// Add a team rule to .reconqa/kit.yml without rewriting the rest of the file (comments and order stay).
// Used by `kit.mjs add-rule`, so a correction the user makes once becomes a rule every later case follows.
import { readFileSync, writeFileSync, existsSync, mkdtempSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { load } from './kit.mjs';

const q = (s) => JSON.stringify(String(s)); // a JSON string is a valid YAML double-quoted scalar

// The YAML lines for one rule, as an item of the top-level `rules:` list.
export function ruleYaml(rule) {
  const out = [`  - id: ${rule.id}`, `    text: ${q(rule.text)}`];
  if (rule.scope?.length) out.push(`    scope: [${rule.scope.join(', ')}]`);
  if (rule.check) {
    out.push('    check:');
    if (rule.check.field) out.push(`      field: ${rule.check.field}`);
    for (const k of ['must_not_match', 'must_match']) if (rule.check[k]) out.push(`      ${k}: ${q(rule.check[k])}`);
    if (rule.check.ignore_case) out.push('      ignore_case: true');
  }
  return out;
}

// New kit.yml text with the rule added: into an existing `rules:` block, in place of `rules: []`, or at the end.
export function addRuleToText(text, rule) {
  const lines = text.replace(/\s+$/, '').split('\n'), item = ruleYaml(rule);
  const i = lines.findIndex((l) => /^rules:\s*(\[\]\s*)?(#.*)?$/.test(l));
  if (i === -1) return [...lines, '', 'rules:', ...item].join('\n') + '\n';
  if (/^rules:\s*\[\]/.test(lines[i])) { lines.splice(i, 1, 'rules:', ...item); return lines.join('\n') + '\n'; }
  let end = i + 1; // the block runs until the next top-level key
  while (end < lines.length && (/^\s/.test(lines[end]) || lines[end].trim() === '' || /^-/.test(lines[end]))) end++;
  while (end > i + 1 && lines[end - 1].trim() === '') end--;
  lines.splice(end, 0, ...item);
  return lines.join('\n') + '\n';
}

// Validate the merged kit with the new kit.yml, in a temporary copy; never touches the project on error.
function validateWith(projectDir, newText) {
  const tmp = mkdtempSync(join(tmpdir(), 'reconqa-rule-'));
  try {
    mkdirSync(join(tmp, '.reconqa'));
    for (const f of ['kit.local.yml']) if (existsSync(join(projectDir, '.reconqa', f))) copyFileSync(join(projectDir, '.reconqa', f), join(tmp, '.reconqa', f));
    writeFileSync(join(tmp, '.reconqa', 'kit.yml'), newText);
    return load(tmp);
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

// Returns { ok, text, added, errors }. Writes only when ok and not dryRun.
export function addRule(projectDir, rule, { dryRun = false } = {}) {
  const file = join(projectDir, '.reconqa', 'kit.yml');
  if (!existsSync(file)) return { ok: false, errors: [{ message: 'no .reconqa/kit.yml here: run /reconqa:setup first' }] };
  const before = readFileSync(file, 'utf8');
  const current = load(projectDir);
  if (current.errors.length) return { ok: false, errors: current.errors };
  if ((current.config.rules ?? []).some((r) => r.id === rule.id)) return { ok: false, errors: [{ message: `a rule with id "${rule.id}" already exists; pick another id` }] };
  const text = addRuleToText(before, rule), r = validateWith(projectDir, text);
  if (r.errors.length) return { ok: false, errors: r.errors };
  if (!dryRun) writeFileSync(file, text);
  return { ok: true, text, added: ruleYaml(rule) };
}
