import {createServer} from 'node:http';
import worker from '../dist/server/index.js';
const sizes=[320,390,1024,1440];
const at=process.argv.indexOf('--port');const port=Number(process.env.PORT||(at>=0?process.argv[at+1]:3000));
const env={DB:{prepare:()=>({bind:()=>({all:async()=>({results:[]})})})}};
createServer(async (req,res)=>{
 const url=new URL(req.url,'http://localhost:'+port);
 if(url.pathname==='/responsive-preview'){
  res.setHeader('content-type','text/html; charset=utf-8');
  return res.end('<!doctype html><html lang="en"><title>Field Brief responsive test</title><h1>Responsive test</h1>'+sizes.map(w=>'<section><h2>'+w+' px</h2><iframe title="'+w+' px preview" width="'+w+'" height="720" src="/robotics?lang=both"></iframe></section>').join(''));
 }
 try {
  const result=await worker.fetch(new Request(url,{method:req.method}),env);
  res.writeHead(result.status,Object.fromEntries(result.headers));
  res.end(Buffer.from(await result.arrayBuffer()));
 } catch {res.writeHead(500).end('Preview failed');}
}).listen(port,'0.0.0.0',()=>console.log('Field Brief responsive preview on '+port));
