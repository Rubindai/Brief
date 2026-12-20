import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import worker from './worker.mjs';
import archive from '../dist/cloudflare/briefs.mjs';
import { readArchive } from './build.mjs';

const get = (path, method = 'GET') => worker.fetch(new Request('https://preview.example.test'+path, {method}));
assert.equal((await get('/')).headers.get('location'), 'https://preview.example.test/robotics');
for (const section of ['robotics','news','markets','alerts']) {
  for (const language of ['en','zh','both']) {
    const page=await get('/'+section+'?lang='+language);
    assert.equal(page.status,200);
    const body=await page.text();
    assert.match(body, /Field Brief/);
    assert.match(body, language==='zh' ? /lang="zh-CN"/ : /lang="en"/);
    if(language==='both') assert.match(body, /lang=both/);
  }
}
assert(archive.robotics.some(r=>r.key==='robotics:2026-12-21:zh'));
const robotics=await (await get('/robotics?lang=both')).text();
assert.match(robotics, /focus-observability\.github\.io\/#demonstration/);
assert.match(robotics, /NVIDIA lab project/);
assert(!robotics.includes('<video '));
assert.match(await (await get('/news')).text(), /rel="noopener noreferrer">Reuters<\/a>/);
assert.match(await (await get('/robotics?q=000000-no-such-paper')).text(), /No matching briefs/);
assert.match((await get('/app.js')).headers.get('content-type'), /javascript/);
assert.equal((await get('/mcp','POST')).status,404);
assert.equal((await get('/mcp/','GET')).status,404);
assert.equal((await get('/robotics','POST')).status,405);

const temporary=await mkdtemp(join(tmpdir(),'field-brief-cloudflare-'));
try {
  const folder=join(temporary,'alerts');
  await mkdir(folder);
  const day='2026-12-22', key='alerts:'+day+':sample', output=join(folder,day+'-sample.json');
  const alerts=[{key,section:'alerts',day,title:'Test alert',body:'Public data only.'},
    {key:key+':zh',section:'alerts',day,title:'测试快讯',body:'仅使用公开资料。'}];
  const root=pathToFileURL(temporary+'/');
  await writeFile(output,JSON.stringify(alerts));
  const next=await readArchive(root);
  assert.deepEqual(new Set(next.alerts.map(r=>r.key)),new Set(alerts.map(r=>r.key)));
  await writeFile(output,JSON.stringify([...alerts,alerts[0]]));
  await assert.rejects(readArchive(root),/duplicate/);
  await writeFile(output,JSON.stringify([{...alerts[0],body:'sandbox:/not-public'}]));
  await assert.rejects(readArchive(root),/Invalid/);
} finally {
  await rm(temporary,{recursive:true,force:true});
}
console.log('Cloudflare render: all sections, language modes, demo links, search, alert pairs and read-only policy passed.');
