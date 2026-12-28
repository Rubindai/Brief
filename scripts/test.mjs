import assert from 'node:assert/strict';
import w from '../dist/server/index.js';
const env={DB:{prepare(){return {bind(){return {all:async()=>({results:[]})}}}}}};
const read=async p=>{const r=await w.fetch(new Request('https://example.test'+p),env);assert.equal(r.status,200);return r.text()};
const main=await read('/robotics');
assert.match(main,/lang=en" aria-current="true">English/);
assert.match(main,/Skip to content/);
assert.match(main,/prefers-reduced-motion:reduce/);
assert.match(main,/brief-indicator/);
assert.match(main,/<strong><a href="https:\/\/arxiv.org\/abs\/2612.29411v1"/);
assert(!main.includes('筛除'));
const zh=await read('/news?lang=zh');
assert.match(zh,/<html lang="zh-CN"/);assert.match(zh,/乌克兰/);assert(!zh.includes('Fighting continued'));
const both=await read('/robotics?lang=both&q=focus');
assert.match(both,/parallel detail/);assert.match(both,/机器人研究简报/);
assert.match(both,/\/news\?lang=both/);assert(!both.includes('**'));
assert.match(await read('/robotics?lang=both&q=not-found-1234'),/No matching briefs/);
for(const key of ['markets','alerts'])assert.match(await read('/'+key),/No [a-z ]+have been archived/);
console.log('Language default, bilingual rendering, search, links and accessibility markup verified.');

const script = await w.fetch(new Request('https://example.test/app.js'),env);
assert.match(script.headers.get('content-type'),/javascript/);
const client = await script.text();
new Function(client);
for (const capability of ['pushState','popstate','indicator-slide','requestIdleCallback','setInterval(refresh']) assert(client.includes(capability));
console.log('Progressive navigation syntax, local preload strategy and refresh hooks verified.');

assert.match(main, /View data table/);
assert.match(main, /<td>80%<\/td>/);
assert.match(main, /<td>71%<\/td>/);
assert.match(both, /八项实体任务/);
assert(!zh.includes('View data table'));
console.log('Paper chart, accessible table and localized captions verified.');
const generated=Array.from({length:16},(_,i)=>({key:'news:2026-11-'+String(i+1).padStart(2,'0'),day:'2026-11-'+String(i+1).padStart(2,'0'),section:'news',title:'Sample edition '+(i+1),body:'Example news.'}));
const pagingEnv={DB:{prepare(){return {bind(){return {all:async()=>({results:generated})}}}}}};
const p1=await (await w.fetch(new Request('https://example.test/news'),pagingEnv)).text();
const p2=await (await w.fetch(new Request('https://example.test/news?page=2&lang=both'),pagingEnv)).text();
assert.match(p1,/Older briefs/);assert(!p1.includes('Sample edition 1<'));
assert.match(p2,/Sample edition 1</);assert.match(p2,/lang=zh&amp;page=2/);assert.match(p2,/Newer briefs/);
console.log('Archive pagination and language/page preservation passed.');

assert(!main.includes('navigation:auto'), 'Full-document fallback must not animate');
assert(!main.includes('::view-transition'), 'No snapshot fade in CSS');
assert(!client.includes('startViewTransition'), 'No snapshot fade in JavaScript');
assert.match(main, /@keyframes brief-settle\{from\{transform:translateY\(7px\)\}/);
assert.match(client, /if \(!reducedMotion.matches\) \{/);
assert.match(zh, /中英双语/);
console.log('Local motion, reduced-motion handling and bilingual control copy verified.');

const demoUrl='https://focus-observability.github.io/assets/demo-fork-full.mp4';
const demoMeta={kind:'video',title:'FOCUS demo',titleZh:'FOCUS 演示',caption:'Two camera views.',captionZh:'两个相机视角。',source:'https://focus-observability.github.io/',url:demoUrl};
const videoPage=async(url,lang='both')=>{
  const rows=[{key:'robotics:2026-12-21',section:'robotics',day:'2026-12-21',title:'Robotics',body:'Demo.\nBRIEF_VISUAL '+JSON.stringify([{...demoMeta,url}])}];
  const buildEnv={DB:{prepare(){return {bind(){return {all:async()=>({results:rows})}}}}}};
  return w.fetch(new Request('https://example.test/robotics?lang='+lang),buildEnv);
};
const demoResponse=await videoPage(demoUrl);
const demoHtml=await demoResponse.text();
assert.match(demoHtml,/<video controls preload="none" playsinline/);
assert.match(demoHtml,/FOCUS 演示/);
assert.match(demoHtml,/View data table/);
assert(!demoHtml.includes('BRIEF_VISUAL'));
assert.match(demoResponse.headers.get('content-security-policy'), /media-src https:\/\/focus-observability.github.io\/assets\/demo-fork-full.mp4/);
assert(!(await (await videoPage('https://example.com/untrusted.mp4')).text()).includes('<video '));
console.log('Official inline video, bilingual caption, chart retention and URL restriction verified.');

const {blocks}=await import('../worker/view.mjs');
const linkTest=blocks('**[Primary](<https://example.test/item_(a)?x=1&y=2#details>)** · [Article](<https://example.test/story>)')[0];
assert.match(linkTest, /<strong><a href="https:\/\/example\.test\/item_\(a\)\?x=1&amp;y=2#details" rel="noopener noreferrer">Primary<\/a><\/strong>/);
assert.match(linkTest, /<a href="https:\/\/example\.test\/story" rel="noopener noreferrer">Article<\/a>/);
assert.match(await read('/news'), /<a href="https:\/\/www\.reuters\.com\/[^"]+" rel="noopener noreferrer">Reuters<\/a>/);
assert(!blocks('[bad](<javascript:alert(1)>)')[0].includes('<a'));
console.log('World News source labels render as links with intact destinations.');

// Alert translations use the same slug as the English item plus :zh.
const records = new Map();
const alertEnv = {ARCHIVE_OWNER:'owner@example.test',DB:{prepare(sql){return {bind(...args){return {
  run:async()=>{const [key,section,day,title,body]=args;records.set(key,{key,section,day,title,body});},
  first:async()=>records.get(args[0])??null,
  all:async()=>({results:[...records.values()].filter(r=>r.section===args[0])})
};}};}}};
const call = async(name,args,authorized=true)=>{
  const headers={'content-type':'application/json'};
  if(authorized){headers['oai-authenticated-user-id']='test-owner';headers['oai-authenticated-user-email']='owner@example.test';}
  const res=await w.fetch(new Request('https://example.test/mcp',{method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}})}),alertEnv);
  return (await res.json()).result;
};
const fixture={key:'alerts:2026-12-28:sample-event',section:'alerts',day:'2026-12-28',title:'Example alert',body:'Verified development.'};
const translation={...fixture,key:fixture.key+':zh',title:'示例快讯',body:'已经核实的消息。'};
for(const record of [fixture,translation,{...fixture,key:'news:2026-12-28:zh',section:'news'}]){
  assert.equal((await call('archive_brief',record)).isError,undefined);
  assert.deepEqual(JSON.parse((await call('read_brief',{key:record.key})).content[0].text),record);
}
for(const key of [fixture.key+':fr',fixture.key+':zh:extra','alerts:2026-12-28:bad/slug:zh','news:2026-12-28:sample:zh']){
  assert.equal((await call('read_brief',{key})).isError,true);
}
assert.equal((await call('archive_brief',translation,false)).isError,true);
const alertPage=await (await w.fetch(new Request('https://example.test/alerts?lang=both'),alertEnv)).text();
assert.match(alertPage,/Example alert/);
assert.match(alertPage,/示例快讯/);
assert.equal((alertPage.match(/<article id="alerts:2026-12-28:sample-event">/g)||[]).length,1);
console.log('Alert bilingual archive/read, pairing and validation passed.');
