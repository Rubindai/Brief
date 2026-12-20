import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const modules = ['content.mjs', 'theme.mjs', 'view.mjs', 'archive.mjs', 'client.mjs', 'visuals.mjs', 'index.js'];
const source = [];
for (const name of modules) {
  const text = await readFile(new URL('worker/' + name, root), 'utf8');
  source.push('// ' + name + '\n' + text.replace(/^import [^\n]+\n/gm, '').replace(/^export \{[^\n]*\};\n/gm, '').replace(/^export (?=const |async function )/gm, ''));
}
await writeFile(new URL('dist/server/index.js', root), source.join('\n'));
