export const css=`
:root{color-scheme:light;--bg:#f3f6fa;--ink:#142339;--muted:#465a71;--nav:#101f35;--accent:#00634c;font:16px/1.55 system-ui,sans-serif}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink)}header{background:var(--nav);color:white}header div,nav,main,footer{max-width:960px;margin:auto;padding:0 26px}header div{padding-top:30px;padding-bottom:24px;font-weight:850;font-size:1.55rem;letter-spacing:-.04em}nav{display:flex;flex-wrap:wrap;gap:6px 14px}nav a{padding:10px 8px;color:#dce7f5;text-decoration:none;min-height:44px;font-size:.96rem}nav a[aria-current]{color:#72f0c2;border-bottom:3px solid #72f0c2}main{padding-top:34px;padding-bottom:45px}h1{font-size:clamp(2.2rem,6vw,3.75rem);margin:0;letter-spacing:-.06em;line-height:1.07}p{margin:0 0 1em}hgroup p{color:var(--muted);margin:10px 0 22px}h2{line-height:1.2;margin:.25rem 0 1rem;font-size:1.45rem}form{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}input,button{font:inherit;border:1px solid #8799ae;border-radius:7px;padding:10px 12px;min-height:44px}input{flex:1;min-width:160px}button{background:#163853;color:white;cursor:pointer}article,.empty{border:1px solid #d6e0e9;background:white;border-radius:12px;padding:22px;margin:0 0 16px}article p:last-child{margin:0}time{color:var(--accent);font-weight:750}a{color:#12588f;text-underline-offset:3px;overflow-wrap:anywhere}a:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #218e73;outline-offset:3px}footer{padding-bottom:32px;color:var(--muted);font-size:.9rem}@media(max-width:480px){header div,nav,main,footer{padding-left:14px;padding-right:14px}nav{gap:0 3px}nav a{padding-left:5px;padding-right:5px;font-size:.88rem}article,.empty{padding:16px}}
.skip{position:absolute;left:12px;top:10px;z-index:2;transform:translateY(-180%);background:white;padding:8px 13px;border-radius:4px}.skip:focus{transform:none}header div.brand{display:flex;gap:16px;align-items:baseline}.brand span{font-size:.9rem;font-weight:500;color:#b6d3df;letter-spacing:.05em}body{font-family:system-ui,"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif}header div,header nav,main,footer{max-width:1120px}.toolbar{display:flex;margin-bottom:18px}.languages{display:flex;flex-wrap:wrap;padding:4px;gap:3px;background:#e5edf6;border-radius:9px;margin:0}.languages a{border-radius:7px;color:#22425e;padding:6px 11px;display:flex;align-items:center}.languages a[aria-current]{background:white;color:#103b53;border:0;box-shadow:0 1px 5px #1439541c;font-weight:700}h1 small{display:inline-block;vertical-align:middle;margin-left:18px;font-size:.46em;letter-spacing:0;color:#466277}.parallel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:30px}.parallel>:nth-child(2){border-left:1px solid #dde6ee;padding-left:18px}.detail{border-top:1px solid #e1e8ef;padding:12px 0}.detail:last-child{padding-bottom:0}.detail p{margin:0}.bullet{padding-left:16px;position:relative}.bullet:before{content:"";position:absolute;left:0;top:.68em;width:5px;height:5px;border-radius:50%;background:#0b7661}.muted{color:var(--muted)}article{padding:22px 26px}article h3{margin:.2rem 0;font-size:1.1rem}.title-pair h2:empty{display:none}@media(max-width:670px){.parallel{display:block}.parallel>:nth-child(2){border-left:0;padding-left:0;margin-top:.5rem}.detail>div[lang="zh-CN"]{color:#445970}.title-pair h2:nth-child(2){font-size:1.1rem;color:#466277}}

:root{--bg:#edf2f5;--ink:#132630;--muted:#415966;--accent:#10604e}
body{background:linear-gradient(155deg,#e6f0ef 0,#f4f7fa 420px);line-height:1.66}
header{background:#122b33}.skip{position:absolute;left:12px;top:10px;z-index:2;transform:translateY(-180%);background:white;padding:8px 13px;border-radius:4px}.skip:focus{transform:none}header div.brand{padding-top:22px;padding-bottom:14px;font-size:1.36rem;letter-spacing:-.02em}
.brand span{color:#b0d3cc}.section-tabs a{border-bottom:3px solid transparent;padding-inline:11px;transition:color .22s,background .22s,border-color .22s}.section-tabs a:hover{background:#214149;color:#fff}
main{padding-top:28px}.toolbar{justify-content:space-between;align-items:center;gap:8px;margin:0 0 25px;flex-wrap:wrap}.section-label{font-weight:750;color:#38616b;font-size:.9rem;letter-spacing:.02em}
.languages{view-transition-name:language-control;background:#d9e7e9;border:1px solid #c6d8da;position:relative;isolation:isolate;gap:2px}
.languages a{position:relative;display:flex;align-items:center;justify-content:center;white-space:nowrap;font-size:.94rem;font-weight:650;color:#274553;min-height:44px;transition:color .2s ease}
.languages a:hover{color:#00634c}.languages a[aria-current]{color:#073c31;background:transparent;box-shadow:none}
.languages a[aria-current]:before{content:"";position:absolute;inset:0;border-radius:7px;background:#fff;z-index:-1;box-shadow:0 2px 7px #153c4029;view-transition-name:language-indicator}
hgroup{margin-bottom:22px}.intro{max-width:66ch}hgroup p{margin-bottom:0}h1{letter-spacing:-.045em}
form,.archive-index{margin-bottom:20px}.archive-index{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;color:var(--muted);font-size:.92rem}.archive-index strong{color:var(--ink)}
.archive-index a{background:#e1ebec;color:#155164;display:inline-block;border-radius:5px;padding:4px 9px;text-underline-offset:2px}
.reading{view-transition-name:reading-pane}
article{background:#fff;border-color:#cfdee4;border-radius:16px;box-shadow:0 12px 32px -27px #0b3745;padding:clamp(18px,4vw,34px)}
article h2{font-size:clamp(1.25rem,2.6vw,1.62rem);margin-top:.4rem}
article p{max-width:75ch}article a{font-weight:650;color:#075979;text-decoration-thickness:1px;transition:color .18s ease}article a:hover{color:#0b6b51;text-decoration-thickness:2px}
.parallel{column-gap:26px}.parallel>:nth-child(2){padding-left:22px}.detail{padding:15px 0}.detail>div{min-width:0}.detail p{margin-bottom:0}
.language-head{color:#436571;font-size:.88rem;font-weight:760;padding-top:4px;padding-bottom:8px}
@view-transition{navigation:auto}
::view-transition-group(root){animation-duration:.22s}
::view-transition-group(language-indicator){animation-duration:.42s;animation-timing-function:cubic-bezier(.22,1,.36,1)}
::view-transition-old(language-control),::view-transition-new(language-control){animation:none;mix-blend-mode:normal}
::view-transition-old(reading-pane){animation:.18s ease both brief-out}
::view-transition-new(reading-pane){animation:.34s cubic-bezier(.22,1,.36,1) both brief-in}
@keyframes brief-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@keyframes brief-out{to{opacity:0;transform:translateY(-4px)}}
@media(prefers-reduced-motion:reduce){@view-transition{navigation:none}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
@media(max-width:670px){.parallel>:nth-child(2){padding-left:0}.language-head{display:none}.detail>div[lang="zh-CN"]{border-left:2px solid #cee5df;padding-left:11px;color:#345263}.detail>div[lang="zh-CN"]:empty{display:none}}
@media(max-width:390px){.languages a{padding-inline:8px}.section-tabs a{padding-inline:5px;white-space:nowrap}}

:root{--ink:#17233a;--muted:#43536c;--accent:#17664f}
header{background:#112336}.brand span{border-left:1px solid #47616c;padding-left:14px}
main hgroup{padding-bottom:15px;border-bottom:1px solid #cbdde2;margin-bottom:16px}
.section-label{font-weight:650}
.reading article{border-radius:18px}
article .detail:nth-of-type(even){background:#f8fbfc}
article .detail{padding-left:10px;padding-right:10px}
article .detail:has(p.bullet) p.bullet::before{background:#206d68}
.languages a:hover,.languages a:focus-visible{background:#edf5f4}
@media(max-width:670px){main hgroup{padding-bottom:10px}article .detail{padding-left:6px;padding-right:6px}}

.visual{background:#eff6f7;border:1px solid #d7e5e8;border-radius:12px;margin:20px 0 0;padding:16px;min-width:0}
.visual figcaption>small{display:block;color:#43566b;margin-top:5px;font-size:.86rem}.visual figcaption span[lang="zh-CN"]{display:block;margin-top:4px}
.chart-bars{padding:0;margin:14px 0;list-style:none;display:grid;gap:8px}.chart-bars li{display:grid;grid-template-columns:minmax(5.5rem,1fr) 3fr 2.9rem;gap:9px;align-items:center;font-size:.91rem}.chart-bars strong{text-align:right}
.bar-track{height:.58rem;border-radius:1rem;background:#d5e4e6;overflow:hidden}.bar-fill{display:block;width:var(--pct);height:100%;border-radius:inherit;background:#197d72}.chart-bars li:first-child .bar-fill{background:#135576}
.chart-table summary{cursor:pointer;color:#12588f;font-weight:680;min-height:44px;display:list-item;padding-top:7px}.chart-table summary:focus-visible{outline:3px solid #218e73;outline-offset:3px}
.chart-table table{border-collapse:collapse;width:100%;color:var(--ink)}.chart-table th,.chart-table td{text-align:left;border-bottom:1px solid #c5d7df;padding:7px}.chart-table td{text-align:right}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}
.visual img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#dfeaf0;margin-bottom:10px}.credit{display:block;color:#43566b}
@media(max-width:390px){.chart-bars li{grid-template-columns:minmax(5.4rem,1fr) 1.5fr 2.4rem;gap:5px;font-size:.84rem}}

.pagination{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:18px 0;padding:0}
.pagination a{display:inline-flex;align-items:center;min-height:44px;padding:5px 10px;border:1px solid #bdd1d7;border-radius:7px;color:#164e60;background:white}
.pagination span{color:#41596b;font-weight:700}
#main,.reading,.detail>div,.languages,.visual,.chart-bars li>span{min-width:0}
article p,article h2,article h3,figcaption,.chart-bars li>span:first-child{overflow-wrap:anywhere}
.section-tabs a,.languages a,.pagination a,article summary{touch-action:manipulation}
@media(max-width:550px){
 .section-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:2px 10px;padding-bottom:8px}
 .section-tabs a{white-space:normal;line-height:1.3;display:flex;align-items:center;padding:8px 9px}
 main{padding-top:21px;padding-bottom:26px}
 .toolbar{display:block;margin-bottom:16px}.section-label{display:block;margin-bottom:6px}
 .languages{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:100%}
 .languages a{white-space:normal;font-size:.9rem;min-height:44px;padding:6px 4px;text-align:center}
 h1 small{display:block;margin:4px 0 0}
 form input[type=search]{min-width:0;width:0;flex:1 1 125px}
 article{padding:16px;margin-bottom:12px}
 .visual{padding:12px}.chart-bars{gap:10px}
}
@media(max-width:355px){.chart-bars li{grid-template-columns:minmax(5rem,1.1fr) minmax(0,1fr) 2.4rem}.visual{margin-inline:-4px}}
@media(forced-colors:active){a[aria-current]{outline:2px solid Highlight;outline-offset:-2px}.bar-fill{background:Highlight;forced-color-adjust:none}.bar-track{border:1px solid GrayText}}

`;
