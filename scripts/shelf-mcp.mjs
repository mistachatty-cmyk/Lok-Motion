#!/usr/bin/env node
// The Shelf as a tool for any AI. `node scripts/shelf-mcp.mjs` is an MCP server over stdio;
// `node scripts/shelf-mcp.mjs "text reveal"` searches from the command line. No dependencies.
import fs from 'node:fs'; import readline from 'node:readline'; import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const { items } = JSON.parse(fs.readFileSync(new URL('shelf/registry.json', root)));
function find(query = '') {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items.map((i) => [i, words.filter((w) => `${i.name} ${i.use} ${i.kind}`.toLowerCase().includes(w)).length])
    .filter(([, n]) => n || !words.length).sort((a, b) => b[1] - a[1]).slice(0, 8)
    .map(([i]) => ({ name: i.name, use: i.use, license: i.license, by: i.author, file: i.file && fileURLToPath(new URL(i.file, root)), link: i.home, note: i.why || i.needs || '' }));
}
if (process.argv[2]) console.log(JSON.stringify(find(process.argv.slice(2).join(' ')), null, 1));
else {
  const send = (id, result) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, result }) + '\n');
  readline.createInterface({ input: process.stdin }).on('line', (line) => {
    let m; try { m = JSON.parse(line); } catch { return; }
    if (m.id === undefined) return;
    if (m.method === 'initialize') send(m.id, { protocolVersion: m.params?.protocolVersion || '2025-06-18', capabilities: { tools: {} }, serverInfo: { name: 'lok-shelf', version: '1.0.0' } });
    else if (m.method === 'tools/list') send(m.id, { tools: [{ name: 'find_library', description: 'Find a design library on the Lok Shelf by what you need, with its local file, licence and author.', inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] } }] });
    else if (m.method === 'tools/call') send(m.id, { content: [{ type: 'text', text: JSON.stringify(find(m.params?.arguments?.query)) }] });
    else send(m.id, {});
  });
}
