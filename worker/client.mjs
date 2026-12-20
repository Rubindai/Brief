// Progressive navigation. Links and forms still work with JavaScript disabled.
export const clientSource = String.raw`
(() => {
  "use strict";
  const sections = ['robotics','news','markets','alerts'];
  const modes = ['en','zh','both'];
  const ttl = 45_000, freshEvery = 60_000, maxCache = 18;
  const pages = new Map(), pending = new Map();
  const parse = new DOMParser();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let sequence = 0, switching = false, warmGeneration = 0;
  const canonical = value => {
    const incoming = new URL(value, location.href);
    if (incoming.origin !== location.origin || !sections.includes(incoming.pathname.slice(1))) return null;
    const result = new URL(incoming.pathname, location.origin);
    const lang = incoming.searchParams.get('lang');
    if (lang && modes.includes(lang) && lang !== 'en') result.searchParams.set('lang',lang);
    if (incoming.searchParams.has('q')) result.searchParams.set('q',incoming.searchParams.get('q'));
    const page = incoming.searchParams.get('page');
    if (page && /^\d{1,4}$/.test(page) && Number(page)>1) result.searchParams.set('page',page);
    return result;
  };
  const remember = (url, html) => {
    pages.delete(url); pages.set(url,{ html, at: Date.now() });
    if (pages.size > maxCache) pages.delete(pages.keys().next().value);
    return html;
  };
  const load = (url, fresh = false) => {
    const key = url.href;
    const stored = pages.get(key);
    if (!fresh && stored && Date.now()-stored.at < ttl) return Promise.resolve(stored.html);
    if (pending.has(key)) return pending.get(key);
    const p = fetch(key,{headers:{Accept:'text/html'},credentials:'same-origin',cache:'no-store'})
      .then(async r => {
        if (!r.ok || r.redirected || !r.headers.get('content-type')?.includes('text/html')) throw Error('Unexpected page');
        return remember(key,await r.text());
      }).finally(()=>pending.delete(key));
    pending.set(key,p);return p;
  };
  const read = html => {
    const doc = parse.parseFromString(html,'text/html');
    const main=doc.querySelector('#main'), nav=doc.querySelector('.section-tabs'), footer=doc.querySelector('footer'), skip=doc.querySelector('.skip');
    if (!main || !nav || !footer || !skip) throw Error('Incomplete page');
    return {doc,main,nav,footer,skip};
  };
  const render = (page, scroll) => {
    const focus = document.activeElement;
    const previousBox = !reducedMotion.matches
      ? document.querySelector('.languages a[aria-current]')?.getBoundingClientRect() : null;
    const isLanguage = focus?.closest('.languages');
    const isSection = focus?.closest('.section-tabs');
    for (const [selector,node] of [['#main',page.main],['.section-tabs',page.nav],['footer',page.footer],['.skip',page.skip]]) {
      document.querySelector(selector)?.replaceWith(document.importNode(node,true));
    }
    document.title = page.doc.title;
    document.documentElement.lang = page.doc.documentElement.lang;
    if (scroll) scrollTo({top:0,behavior:'instant'});
    const selectedLanguage = document.querySelector('.languages a[aria-current]');
    if (!reducedMotion.matches) {
      document.querySelector('#main')?.classList.add('view-enter');
      const nextBox = selectedLanguage?.getBoundingClientRect();
      if (previousBox?.width && nextBox?.width && Math.abs(previousBox.top-nextBox.top)<2) {
        const dx=previousBox.left-nextBox.left;
        if (Math.abs(dx)>2) {
          selectedLanguage.style.setProperty('--indicator-x',dx+'px');
          selectedLanguage.style.setProperty('--indicator-scale',String(previousBox.width/nextBox.width));
          selectedLanguage.classList.add('indicator-slide');
        }
      }
    }
    if (isLanguage) selectedLanguage?.focus({preventScroll:true});
    else if (isSection) document.querySelector('.section-tabs a[aria-current]')?.focus({preventScroll:true});
  };
  const warm = () => {
    if (document.hidden || navigator.connection?.saveData || /(^|-)2g$/.test(navigator.connection?.effectiveType||'')) return;
    const token=++warmGeneration;
    const current=canonical(location.href);
    if(!current)return;
    const selected=current.searchParams.get('lang')||'en';
    const order=[
      ...modes.filter(m=>m!==selected).map(m=>[current.pathname.slice(1),m]),
      ...sections.filter(s=>'/'+s!==current.pathname).map(s=>[s,selected]),
      ...sections.flatMap(s=>modes.map(m=>[s,m]))
    ];
    const urls=[...new Map(order.map(([s,m])=>{const u=canonical('/'+s+'?lang='+m);return [u.href,u]})).values()].filter(u=>u.href!==current.href);
    if (navigator.connection?.effectiveType==='3g') urls.splice(5);
    const idle=()=>new Promise(resolve=>{if('requestIdleCallback' in window) requestIdleCallback(resolve,{timeout:1200});else setTimeout(resolve,100)});
    (async()=>{for(let i=0;i<urls.length;i+=2){await idle();if(token!==warmGeneration||document.hidden)return;await Promise.allSettled(urls.slice(i,i+2).map(u=>load(u)));}})();
  };
  const watchingVideo=()=>Array.from(document.querySelectorAll('#main video')).some(v=>!v.paused&&!v.ended);
  const refresh = async () => {
    if (document.hidden || switching || watchingVideo() || document.activeElement?.closest('#main input, #main a, #main button, #main summary, #main select, #main textarea, #main video')) return;
    const key=canonical(location.href), turn=sequence;
    if (!key || key.searchParams.has('page')) return;
    try {
      const page=read(await load(key,true));
      if (turn!==sequence || switching || document.hidden || watchingVideo() || document.activeElement?.closest('#main input, #main a, #main button, #main summary, #main select, #main textarea, #main video')) return;
      const incoming=page.main.querySelector('.reading'), current=document.querySelector('.reading');
      if(incoming&&current&&incoming.innerHTML!==current.innerHTML) current.replaceWith(document.importNode(incoming,true));
    } catch {}
  };
  async function navigate(url,{historyMode='push',focus=true}={}) {
    const turn=++sequence, previous=location.pathname;switching=true;
    try {
      const page=read(await load(url));
      if(turn!==sequence)return;
      if(historyMode==='push') history.pushState(null,'',url.href);
      render(page,focus&&previous!==url.pathname);
      warm();
    } catch {if(turn===sequence) location.assign(url.href);}
    finally {if(turn===sequence)switching=false;}
  }
  const initial=canonical(location.href);
  if(initial)remember(initial.href,document.documentElement.outerHTML);
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest?.('.section-tabs a,.languages a,.pagination a');
    if(!a||a.target||a.hasAttribute('download'))return;
    const u=canonical(a.href);if(!u)return;
    e.preventDefault();
    if(canonical(location.href)?.href!==u.href)navigate(u);
  });
  window.addEventListener('popstate',()=>{const u=canonical(location.href);if(u)navigate(u,{historyMode:'none',focus:false});});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){refresh();warm();}});
  window.addEventListener('focus',refresh);
  setInterval(refresh,freshEvery);
  warm();
})();
`;
