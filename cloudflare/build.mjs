import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

const kinds = ['robotics', 'news', 'markets', 'alerts'];
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const privateLink = /chatgpt\.com\/(?:c\/|dots|browser|scheduled)|oaiusercontent\.com|sandbox:/i;
const slug = '[a-z0-9-]{1,96}';
const alertFile = new RegExp('^(\\d{4}-\\d{2}-\\d{2})-(' + slug + ')\\.json$');
const dailyFile = /^(\d{4}-\d{2}-\d{2})\.json$/;

export async function readArchive(root = new URL('../briefs/', import.meta.url)) {
  const result = Object.fromEntries(kinds.map(section => [section, []]));
  const seen = new Set();
  for (const section of kinds) {
    const folder = new URL(section + '/', root);
    const files = await readdir(folder, {withFileTypes:true}).catch(error => {
      if (error.code === 'ENOENT') return [];
      throw error;
    });
    for (const file of files.sort((a,b)=>a.name.localeCompare(b.name))) {
      if (!file.name.endsWith('.json')) continue;
      const path = section + '/' + file.name;
      const name = file.name.match(section === 'alerts' ? alertFile : dailyFile);
      if (!file.isFile() || !name) throw new Error('Invalid archive path: ' + path);
      const rows = JSON.parse(await readFile(new URL(encodeURIComponent(file.name), folder), 'utf8'));
      if (!Array.isArray(rows) || !rows.length) throw new Error('Invalid archive array: ' + path);
      const [, day, suffix] = name;
      const date = new Date(day + 'T00:00:00Z');
      if (!isoDate.test(day) || !Number.isFinite(+date) || date.toISOString().slice(0,10) !== day) throw new Error('Invalid date: ' + path);
      const key = [section, day, suffix].filter(Boolean).join(':');
      for (const record of rows) {
        if (!record || record.section !== section || record.day !== day ||
            ![key,key + ':zh'].includes(record.key) || seen.has(record.key) ||
            typeof record.title !== 'string' || !record.title.trim() || record.title.length > 180 ||
            typeof record.body !== 'string' || !record.body.trim() || record.body.length > 24000 ||
            privateLink.test(record.title + '\n' + record.body)) {
          throw new Error('Invalid or duplicate archive record: ' + path);
        }
        seen.add(record.key);
        result[section].push({key:record.key,section,day,title:record.title,body:record.body});
      }
    }
    result[section].sort((a,b)=>b.day.localeCompare(a.day)||b.key.localeCompare(a.key));
  }
  if (!seen.size) throw new Error('No briefings found; refusing to build an empty archive.');
  return result;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const archive = await readArchive();
  const output = new URL('../dist/cloudflare/', import.meta.url);
  await mkdir(output, {recursive:true});
  await writeFile(new URL('briefs.mjs', output), 'export default ' + JSON.stringify(archive) + ';\n');
  console.log('Cloudflare build: ' + Object.values(archive).flat().length + ' public entries.');
}
