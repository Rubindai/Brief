import { renderVisuals, proseOnly } from "./visuals.mjs";
import { clientSource } from "./client.mjs";
import { SEED, sections, CN, UI } from "./content.mjs";
import { esc, blocks, html, css } from "./view.mjs";
import { rpc } from "./archive.mjs";
export default {async fetch(req,env){
 const u=new URL(req.url);if(u.pathname==='/mcp')return rpc(req,env);
 if(u.pathname==='/app.js'&&['GET','HEAD'].includes(req.method))return new Response(req.method==='HEAD'?null:clientSource,{headers:{'content-type':'text/javascript; charset=utf-8','cache-control':'no-cache','x-content-type-options':'nosniff'}});
 if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405});
 if(u.pathname==='/')return Response.redirect(new URL('/robotics',u),302);
 const id=u.pathname.replace(/^\//,'').replace(/\/$/,'');
 if(!Object.hasOwn(sections,id))return new Response('Not found',{status:404});

 const q=(u.searchParams.get('q')??'').trim().slice(0,150);
 const lang=['en','zh','both'].includes(u.searchParams.get('lang'))?u.searchParams.get('lang'):'en';
 const cn=lang==='zh',ui=UI[cn?'zh':'en'],[name,description]=(cn?CN:sections)[id];
 let live=[];let unavailable=false;
 try{live=(await env.DB.prepare('SELECT * FROM briefs WHERE section=? ORDER BY day DESC LIMIT 800').bind(id).all()).results??[]}catch{unavailable=true}
 const map=new Map(SEED.filter(b=>b.section===id).map(b=>[b.key,b]));for(const b of live)map.set(b.key,b);
 const entries=new Map();
 for(const b of map.values()){const chinese=b.key.endsWith(':zh');const base=chinese?b.key.slice(0,-3):b.key;const row=entries.get(base)||{base,day:b.day};row[chinese?'zh':'en']=b;entries.set(base,row);}
 const matches=[...entries.values()].filter(b=>!q||[b.day,b.en?.title,b.en?.body,b.zh?.title,b.zh?.body].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.day.localeCompare(a.day)||b.base.localeCompare(a.base));
 const perPage=12, pages=Math.max(1,Math.ceil(matches.length/perPage));
 const current=Math.min(pages,Math.max(1,Number.parseInt(u.searchParams.get('page')||'1',10)||1));
 const rows=matches.slice((current-1)*perPage,current*perPage);
 const format=d=>new Intl.DateTimeFormat(cn?'zh-CN':'en-AU',{dateStyle:'long',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
 const url=(section,mode,value='',page=1)=>'/'+section+'?lang='+mode+(value?'&amp;q='+esc(encodeURIComponent(value)):'')+(page>1?'&amp;page='+page:'');
 const list=rows.map(b=>{
   const en=blocks(proseOnly(b.en?.body)),zh=blocks(proseOnly(b.zh?.body));
   const parallel=Array.from({length:Math.max(en.length,zh.length)},(_,j)=>'<div class="parallel detail"><div lang="en">'+(en[j]||'')+'</div><div lang="zh-CN">'+(zh[j]||(!b.zh&&j===0?'<p class="muted">'+UI.zh[8]+'</p>':''))+'</div></div>').join('');
   const title=lang==='both'?'<div class="parallel title-pair"><h2 lang="en">'+esc(b.en?.title||'')+'</h2><h2 lang="zh-CN">'+esc(b.zh?.title||'')+'</h2></div>':'<h2>'+esc((cn?b.zh?.title:b.en?.title)||b.en?.title||b.zh?.title||'')+'</h2>';
   return '<article id="'+esc(b.base)+'"><time datetime="'+esc(b.day)+'">'+esc(format(b.day))+'</time>'+title+(lang==='both'?'<div class="parallel language-head"><span>English</span><span lang="zh-CN">简体中文</span></div>'+parallel:cn?(zh.join('')||'<p class="muted">'+ui[8]+'</p>'):en.join(''))+renderVisuals(b,lang)+'</article>';
 }).join('');
 const langLinks=[['en','English'],['zh','简体中文'],['both',cn?'中英双语':'Both']].map(([code,label])=>'<a href="'+url(id,code,q,current)+'"'+(lang===code?' aria-current="true"':'')+'>'+label+'</a>').join('');
 const jump=rows.length>1?'<div class="archive-index"><strong>'+(cn?'跳转到日期':'Jump to date')+'</strong>'+rows.slice(0,14).map(b=>'<a href="#'+esc(b.base)+'">'+esc(format(b.day))+'</a>').join('')+'</div>':'';
 const controls=pages>1?'<nav class="pagination" aria-label="'+(cn?'简报分页':'Brief pages')+'">'+(current>1?'<a rel="prev" href="'+url(id,lang,q,current-1)+'">'+(cn?'较新的简报':'Newer briefs')+'</a>':'')+'<span>'+current+' / '+pages+'</span>'+(current<pages?'<a rel="next" href="'+url(id,lang,q,current+1)+'">'+(cn?'较早的简报':'Older briefs')+'</a>':'')+'</nav>':'';
 return html('<!doctype html><html lang="'+(cn?'zh-CN':'en')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="'+esc(description)+'"><title>'+esc(name)+' | Field Brief</title><style>'+css+'</style><script defer src="/app.js"></script></head><body><a class="skip" href="#main">'+(cn?'跳到正文':'Skip to content')+'</a><header><div class="brand">Field Brief<span lang="zh-CN">每日简报</span></div><nav class="section-tabs" aria-label="'+(cn?'简报栏目':'Brief sections')+'">'+Object.keys(sections).map(k=>'<a href="'+url(k,lang)+'"'+(k===id?' aria-current="page"':'')+'>'+esc((cn?CN:sections)[k][0])+'</a>').join('')+'</nav></header><main id="main" tabindex="-1"><div class="toolbar"><span class="section-label">'+(cn?'阅读语言':'Reading language')+'</span><nav class="languages" aria-label="'+(cn?'阅读语言':'Reading language')+'">'+langLinks+'</nav></div><hgroup><h1>'+esc(name)+(lang==='both'?'<small lang="zh-CN">'+CN[id][0]+'</small>':'')+'</h1><p class="intro">'+esc(description)+'</p></hgroup><form action="/'+id+'" role="search"><input type="hidden" name="lang" value="'+lang+'"><input type="search" aria-label="'+ui[0]+'" name="q" value="'+esc(q)+'" placeholder="'+ui[0]+'"><button>'+ui[1]+'</button></form>'+(unavailable?'<p>'+ui[7]+'</p>':'')+jump+'<section class="reading" aria-label="'+(cn?'简报':'Briefs')+'">'+(list||'<div class="empty">'+(q?ui[2]:id==='markets'?ui[3]:id==='alerts'?ui[4]:ui[5])+'</div>')+'</section>'+controls+'</main><footer>'+ui[6]+'</footer></body></html>');
}};
