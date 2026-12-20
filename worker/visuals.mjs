
import { esc } from './view.mjs';
const marker = 'BRIEF_VISUAL ';
const builtIn = {
  'robotics:2026-12-21': [
    {
      kind: 'bar', title: 'WAMology: average success on eight physical tasks',
      titleZh: 'WAMology：八项实体任务的平均成功率',
      source: 'https://arxiv.org/html/2612.29375v1#S6.SS2',
      caption: 'Authors’ task averages from the same preprint. These are not an independent replication.',
      captionZh: '同一篇预印本中作者报告的任务平均值，未经独立复现。',
      rows: [['WAMology-1',80],['DreamZero',71],['Cosmos 3-Nano',62],['π₀.₅',46]]
    }
  ]
};
export function proseOnly(body) {
  return (body||'').split('\n').filter(l=>!l.startsWith(marker)).join('\n');
}
function metadata(body) {
  for(const line of (body||'').split('\n')) if(line.startsWith(marker)&&line.length<7000) {
    try { const v=JSON.parse(line.slice(marker.length)); if(Array.isArray(v))return v.slice(0,2); } catch {}
  }
  return [];
}
function safeUrl(raw, photo=false){
  try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&(!photo||!u.search)&&!/(chatgpt\.com|oaiusercontent\.com|localhost|127\.0\.0\.1)/i.test(u.hostname)?esc(u.href):null;}catch{return null;}
}
function officialVideo(raw){
  const allowed='https://focus-observability.github.io/assets/demo-fork-full.mp4';
  return raw===allowed ? esc(allowed) : null;
}
const tr=(v,key,cn)=>String((cn?v[key+'Zh']:null)||v[key]||'').slice(0,600);
export function renderVisuals(row,lang) {
  const cn=lang==='zh',both=lang==='both';
  const m=metadata(row.en?.body);
  const visuals=[...m,...(builtIn[row.base]||[]).filter(v=>!m.some(item=>item?.kind===v.kind))].slice(0,2);
  return visuals.map(v=>{
    if(!v||typeof v!=='object')return '';
    const title=tr(v,'title',cn),caption=tr(v,'caption',cn),source=safeUrl(v.source);
    if(!title||!source)return '';
    const captionExtra=both&&v.captionZh?' <span lang="zh-CN">'+esc(tr(v,'caption',true))+'</span>':'';
    const titleExtra=both&&v.titleZh?' <span lang="zh-CN">'+esc(tr(v,'title',true))+'</span>':'';
    const f='<figcaption><strong>'+esc(title)+'</strong>'+titleExtra+'<small>'+esc(caption)+captionExtra+' <a href="'+source+'" rel="noopener noreferrer">'+(cn?'来源':'Source')+'</a></small></figcaption>';
    if(v.kind==='bar') {
      const rows=Array.isArray(v.rows)?v.rows.slice(0,8).filter(r=>Array.isArray(r)&&typeof r[0]==='string'&&Number.isFinite(r[1])&&r[1]>=0&&r[1]<=100):[];
      if(!rows.length)return '';
      const data=rows.map(([label,value])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+value+'%</td></tr>').join('');
      const bars=rows.map(([label,value])=>'<li><span>'+esc(label)+'</span><span class="bar-track"><span class="bar-fill" style="--pct:'+value+'%"></span></span><strong>'+value+'%</strong></li>').join('');
      return '<figure class="visual">'+f+'<ul class="chart-bars" aria-hidden="true">'+bars+'</ul><details class="chart-table"><summary>'+(cn?'查看数据表':'View data table')+'</summary><table><caption class="sr-only">'+esc(title)+'</caption><thead><tr><th scope="col">'+(cn?'方法':'Method')+'</th><th scope="col">'+(cn?'成功率':'Success rate')+'</th></tr></thead><tbody>'+data+'</tbody></table></details></figure>';
    }
    const video=v.kind==='video'&&officialVideo(v.url);
    if(video)return '<figure class="visual demo-video">'+f+'<video controls preload="none" playsinline aria-label="'+esc(title)+'" width="960" height="540" src="'+video+'"></video><small class="credit">'+esc(tr(v,'credit',cn))+' · <a href="'+source+'" rel="noopener noreferrer">'+(cn?'在项目页面观看':'Watch on the project site')+'</a></small></figure>';
    const photo=v.kind==='photo' &&safeUrl(v.url,true),alt=tr(v,'alt',cn);
    if(photo&&alt&&typeof v.credit==='string'&&v.credit.trim())return '<figure class="visual photo"><img src="'+photo+'" alt="'+esc(alt)+'" width="960" height="540" loading="lazy" decoding="async" referrerpolicy="no-referrer">'+f+'<small class="credit">'+esc(v.credit.slice(0,220))+'</small></figure>';
    return '';
  }).join('');
}

