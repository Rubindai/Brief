import { SEED, sections } from "./content.mjs";
const json=(x,status=200)=>Response.json(x,{status,headers:{'cache-control':'no-store'}});
const fields={key:{type:'string'},section:{enum:Object.keys(sections),type:'string'},day:{type:'string'},title:{type:'string'},body:{type:'string'}};
const tools=[{name:'archive_brief',description:'Archive a dated briefing made only of public information and direct public sources. Use a stable section:date key for daily entries, and section:date:slug for alerts. Repeating a key updates that entry without duplication.',inputSchema:{type:'object',properties:fields,required:Object.keys(fields),additionalProperties:false}},{name:'read_brief',description:'Read back an archived record by key to confirm persistence.',inputSchema:{type:'object',properties:{key:fields.key},required:['key'],additionalProperties:false}}];
const safeKey=(k)=>typeof k==='string'&&(/^(robotics|news|markets|alerts):\d{4}-\d{2}-\d{2}(?::[a-z0-9-]{1,96})?$/.test(k)||/^alerts:\d{4}-\d{2}-\d{2}:[a-z0-9-]{1,96}:zh$/.test(k));
export async function rpc(req,env){
 if(req.method!=='POST')return json({},405);
 let b;try{b=await req.json()}catch{return json({error:'Invalid JSON'},400)}
 const send=(v)=>json({jsonrpc:'2.0',id:b.id??null,result:v});
 const fail=(m)=>send({isError:true,content:[{type:'text',text:m}]});
 if(b.method==='server/discover')return send({supportedVersions:['2026-07-28'],capabilities:{tools:{}}});
 if(b.method==='initialize')return send({protocolVersion:'2025-03-26',capabilities:{tools:{}},serverInfo:{name:'Field Brief',version:'1.0'}});
 if(b.method==='notifications/initialized')return new Response(null,{status:202});
 if(b.method==='tools/list')return send({tools});
 if(b.method!=='tools/call')return json({jsonrpc:'2.0',id:b.id??null,error:{code:-32601,message:'Method not found'}});
 if(!env.ARCHIVE_OWNER||!req.headers.get('oai-authenticated-user-id')||req.headers.get('oai-authenticated-user-email')?.trim().toLowerCase()!==env.ARCHIVE_OWNER.trim().toLowerCase())return fail('Owner sign-in is required.');
 const {name,arguments:a}=b.params||{};
 if(!a||!safeKey(a.key))return fail('Invalid brief key.');
 if(name==='read_brief'){
   const row=await env.DB.prepare('SELECT * FROM briefs WHERE key = ?').bind(a.key).first();
   return send({content:[{type:'text',text:JSON.stringify(row??SEED.find(x=>x.key===a.key)??null)}]});
 }
 if(name!=='archive_brief'||!Object.hasOwn(sections,a.section)||!/^\d{4}-\d{2}-\d{2}$/.test(a.day)||!a.key.startsWith(a.section+':'+a.day)||typeof a.title!=='string'||!a.title.trim()||a.title.length>180||typeof a.body!=='string'||!a.body.trim()||a.body.length>24000||/chatgpt\.com\/(?:c\/|dots|browser|scheduled)|oaiusercontent\.com|sandbox:/i.test(a.body))return fail('Invalid public archive record.');
 await env.DB.prepare('INSERT INTO briefs(key,section,day,title,body) VALUES(?,?,?,?,?) ON CONFLICT(key) DO UPDATE SET title=excluded.title,body=excluded.body').bind(a.key,a.section,a.day,a.title,a.body).run();
 return send({content:[{type:'text',text:'Saved '+a.key}]});
}
