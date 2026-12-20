import { css } from "./theme.mjs";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function inline(s){
 const pattern=/\*\*\[([^\]\n]+)\]\((<https?:\/\/[^<>\s]+>|https?:\/\/[^\s)<>]+)\)\*\*|\[([^\]\n]+)\]\((<https?:\/\/[^<>\s]+>|https?:\/\/[^\s)<>]+)\)|\*\*([^*\n]+)\*\*|__([^_\n]+)__|\x60([^\x60\n]+)\x60/g;
 let out='',at=0;
 for(const m of s.matchAll(pattern)){
  out+=esc(s.slice(at,m.index));
  if(m[2]||m[4]){const url=(m[2]||m[4]).replace(/^<|>$/g,'');const l='<a href="'+esc(url)+'" rel="noopener noreferrer">'+esc(m[1]||m[3])+'</a>';out+=m[2]?'<strong>'+l+'</strong>':l;}
  else if(m[7])out+='<code>'+esc(m[7])+'</code>';
  else out+='<strong>'+esc(m[5]||m[6])+'</strong>';
  at=m.index+m[0].length;
 }
 return out+esc(s.slice(at));
}
function blocks(body){
 return (body||'').split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{
  const h=s.match(/^#{1,6}\s+(.+)$/);if(h)return '<h3>'+inline(h[1])+'</h3>';
  const item=s.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
  return '<p'+(item?' class="bullet"':'')+'>'+inline(item?.[1]??s)+'</p>';
 });
}
const html=(body)=>new Response(body,{headers:{'content-type':'text/html; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','referrer-policy':'no-referrer','content-security-policy':"default-src 'none';script-src 'self';connect-src 'self';img-src https:;media-src https://focus-observability.github.io/assets/demo-fork-full.mp4;style-src 'unsafe-inline';form-action 'self';base-uri 'none';frame-ancestors 'self'"}});
export { esc, blocks, html, css };
