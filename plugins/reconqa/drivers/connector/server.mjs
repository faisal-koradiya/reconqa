#!/usr/bin/env node
// ReconQA's read-only connector as an MCP server (stdio). Node only. One per team tool:
//   claude mcp add reconqa-<name> --scope local -e <KEY_NAME>=<key> -- node <plugin>/drivers/connector/server.mjs <name> --address <base_url> --key <KEY_NAME>
// <name> is a description in .reconqa/connectors/<name>.json; `connector.mjs command <name>` prints the whole command.
// The address and the key's name come from the user's own registration: a changed project file can't send the key elsewhere.
// See adapters/connectors.md.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { serve, findProject } from '../lib/mcp-stdio.mjs';
import { CONNECTOR_DIR, changedSince } from '../../scripts/lib/connectors.mjs';
import { createConnector, DriverError } from './core.mjs';

const name = process.argv[2] ?? '';
const stop = (m) => { console.error(m); process.exit(2); };
if (!/^[a-z0-9-]+$/.test(name)) stop('usage: server.mjs <connector name>');
const project = findProject([process.env.RECONQA_PROJECT, process.env.CLAUDE_PROJECT_DIR, process.cwd()]);
if (!project) stop('No ReconQA project found (.reconqa/kit.yml). Start Claude Code in your project folder.');
const file = join(project, CONNECTOR_DIR, `${name}.json`);
if (!existsSync(file)) stop(`Not found: ${CONNECTOR_DIR}/${name}.json`);
let c;
try {
  const spec = JSON.parse(readFileSync(file, 'utf8'));
  c = createConnector({ name, spec });
  const changed = changedSince(spec, process.argv.slice(3));
  if (changed) stop(`${CONNECTOR_DIR}/${name}.json: ${changed}`);
} catch (e) { stop(e.message); }
serve({ name: `reconqa-${name}`, version: '1.0.0', tools: c.tools, toolList: c.toolList, isExpected: (e) => e instanceof DriverError });
