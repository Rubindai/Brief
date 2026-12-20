import { createServer } from 'node:http';
import site from './worker/index.js';
import { readdir, readFile } from 'node:fs/promises';
const briefs = new URL('./briefs/', import.meta.url);
async function localRecords(section) {
  const dir = new URL(section + '/', briefs);
  const names = await readdir(dir).catch(e => { if (e.code === 'ENOENT') return []; throw e; });
  const entries = await Promise.all(names.filter(n=>n.endsWith('.json')).map(async n=>JSON.parse(await readFile(new URL(encodeURIComponent(n),dir),'utf8'))));
  return entries.flat().filter(b=>b && b.section === section && typeof b.body === 'string');
}
const port = Number(process.env.PORT || 8080);
const host = '127.0.0.1';
const seedOnly = { DB: { prepare: () => ({ bind: (section) => ({ all: async () => ({ results: await localRecords(section) }) }) }) } };
createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) {res.writeHead(405).end();return;}
  try {
    const url = new URL(req.url, 'http://' + host + ':' + port);
    if (url.origin !== 'http://' + host + ':' + port || url.pathname === '/mcp') {res.writeHead(404).end();return;}
    const result = await site.fetch(new Request(url,{method:req.method}), seedOnly);
    res.writeHead(result.status, Object.fromEntries(result.headers));
    res.end(req.method==='HEAD' ? undefined : Buffer.from(await result.arrayBuffer()));
  } catch {res.writeHead(500).end('Could not load this page.');}
}).listen(port,host,()=>console.log('Field Brief: http://' + host + ':' + port));
