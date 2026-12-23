#!/usr/bin/env node
// Checks and lists the connectors described in .reconqa/connectors/. No network, no AI.
//   node connector.mjs list|check [name] [--project <dir>]
//   node connector.mjs command <name> [--project <dir>]   the command that registers a connector built here
// Exit 0 = fine (or none), 1 = problems, 2 = usage.
import { resolve } from 'node:path';
import { loadConnectors, approvedArgs } from './lib/connectors.mjs';
import { PLUGIN_ROOT } from './lib/kit.mjs';
import { isMain, slash } from './lib/paths.mjs';

const SOURCE = { official: "the tool's own maker", community: 'community, not the maker', 'built-here': 'built here, only reads' };
export const connectorLines = (cs) => cs.filter((c) => !c.problems.length).map((c) =>
  `${c.name} (${c.spec.for}; ${SOURCE[c.spec.source]}): tools start with ${c.spec.prefix}; reads: ${c.spec.reads.join(', ')}; writes: ${c.spec.writes.join(', ') || 'none'}`);

// The command carries the address and the key's name the user approved: the helper won't start if the project file says something else later.
const approved = (spec) => approvedArgs(spec).flatMap(([k, v]) => [k, v]);

export function command(c) {
  const a = c.spec.api?.auth ?? {};
  const envs = [a.user_env && `-e ${a.user_env}=<your user>`, a.key_env && `-e ${a.key_env}=<your key>`].filter(Boolean).join(' ');
  return `claude mcp add reconqa-${c.name} --scope local ${envs ? `${envs} ` : ''}-- node "${slash(resolve(PLUGIN_ROOT, 'drivers', 'connector', 'server.mjs'))}" ${c.name}${approved(c.spec).map((x) => ` ${x}`).join('')}`;
}

export function run(argv, { out = console.log, err = console.error } = {}) {
  const args = [...argv]; const pi = args.indexOf('--project'); const project = pi >= 0 ? args.splice(pi, 2)[1] : '.';
  const [cmd, name] = args;
  if (!['list', 'check', 'command'].includes(cmd) || (cmd === 'command' && !name)) { err('usage: connector.mjs list|check [name] | command <name> [--project <dir>]'); return 2; }
  const cs = loadConnectors(project).filter((c) => !name || c.name === name);
  if (!cs.length) { out(name ? `No connector "${name}" in .reconqa/connectors/.` : 'No connectors yet. /reconqa:connect <tool> sets one up.'); return name ? 1 : 0; }
  const bad = cs.filter((c) => c.problems.length);
  for (const c of bad) for (const p of c.problems) out(`ERROR .reconqa/connectors/${c.file}: ${p}`);
  if (cmd === 'command') {
    if (bad.length) return 1;
    if (!cs[0].spec.api) { out(`${name} is not built here: use the command on its maker's page, ${cs[0].spec.docs}`); return 0; }
    out(command(cs[0])); return 0;
  }
  for (const l of connectorLines(cs)) out(l);
  return bad.length ? 1 : 0;
}
if (isMain(import.meta.url)) process.exit(run(process.argv.slice(2)));
