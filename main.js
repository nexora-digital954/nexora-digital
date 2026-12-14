:root{--bg:#060918;--ink:#eaedff;--mute:#a1a9cf;--line:rgba(139,150,255,.18);--v:#8b5cf6;--b:#3b82f6;--grad:linear-gradient(120deg,#8b5cf6,#3b82f6);--w:1160px}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth}
body{font:16px/1.65 ui-sans-serif,system-ui,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;background:var(--bg);color:var(--ink);-webkit-font-smoothing:antialiased;overflow-x:hidden}
body:before{content:"";position:fixed;inset:0;z-index:-1;background:radial-gradient(60% 50% at 80% -10%,rgba(139,92,246,.28),transparent),radial-gradient(50% 40% at 0 25%,rgba(59,130,246,.15),transparent)}
a{color:inherit}svg{max-width:100%}
.wrap{width:min(var(--w),92%);margin:auto}
.skip{position:absolute;left:-999px;top:8px;background:#fff;color:#000;padding:8px 14px;border-radius:8px;z-index:99}.skip:focus{left:8px}
:focus-visible{outline:2px solid #a78bfa;outline-offset:3px;border-radius:6px}
.top{position:sticky;top:0;z-index:50;backdrop-filter:blur(14px);background:rgba(6,9,24,.74);border-bottom:1px solid var(--line)}
.bar{display:flex;align-items:center;justify-content:space-between;height:68px;gap:16px}
.logo{display:flex;gap:10px;align-items:center;font-weight:700;letter-spacing:-.02em;text-decoration:none}
.logo i{width:30px;height:30px;border-radius:9px;background:var(--grad);display:grid;place-items:center;font-style:normal;font-weight:800;box-shadow:0 0 24px rgba(139,92,246,.6)}
nav ul{display:flex;gap:4px;list-style:none;padding:0}
nav a{display:block;padding:8px 13px;border-radius:10px;text-decoration:none;color:var(--mute);font-size:.95rem;transition:.2s}
nav a:hover,nav a[aria-current]{color:#fff;background:rgba(139,92,246,.18)}
.burger{display:none;background:none;border:1px solid var(--line);color:#fff;border-radius:10px;padding:8px;cursor:pointer}
.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:12px;font-weight:600;text-decoration:none;border:1px solid var(--line);transition:.25s;color:#fff}
.btn.p{background:var(--grad);border-color:transparent;box-shadow:0 8px 30px rgba(99,102,241,.4)}
.btn.p:hover{transform:translateY(-2px);box-shadow:0 12px 38px rgba(99,102,241,.6)}
.btn.g:hover{background:rgba(255,255,255,.07)}
.btn.s{padding:9px 16px;font-size:.92rem}
section{padding:80px 0}
h1,h2,h3{line-height:1.12;letter-spacing:-.03em}
h1{font-size:clamp(2.5rem,6vw,4.7rem);font-weight:800}
h2{font-size:clamp(1.8rem,3.6vw,2.6rem);margin-bottom:14px}
h3{font-size:1.18rem;margin-bottom:8px}
.lead{color:var(--mute);font-size:1.12rem;max-width:58ch}
.grad{background:linear-gradient(100deg,#fff 5%,#c4b0ff 50%,#86b6ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero{padding:72px 0 56px}
.hg{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center}
.cta{display:flex;gap:14px;flex-wrap:wrap;margin-top:30px}
.hero h1,.hero .lead,.hero .cta{animation:up .8s both}.hero .lead{animation-delay:.12s}.hero .cta{animation-delay:.24s}
.map{animation:up 1s .2s both}
@keyframes up{from{opacity:0;transform:translateY(22px)}}
.spin{transform-origin:230px 230px;animation:spin 70s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.node circle{transition:.25s;transform-box:fill-box;transform-origin:center}
.node:hover circle,.node:focus circle{fill:#4c3a9e;transform:scale(1.15)}
.node text{fill:#cfd5ff;font-size:13px;text-anchor:middle}
.pl{animation:pl 3s ease-in-out infinite}@keyframes pl{50%{opacity:.45}}
.head{max-width:680px;margin-bottom:36px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.card{position:relative;padding:26px;border-radius:20px;border:1px solid var(--line);background:linear-gradient(160deg,rgba(139,92,246,.09),rgba(255,255,255,.02));text-decoration:none;display:flex;flex-direction:column;gap:6px;transition:.3s}
a.card:hover,.card.h:hover{border-color:rgba(167,139,250,.6);transform:translateY(-4px);box-shadow:0 18px 50px rgba(88,60,200,.25)}
.card p{color:var(--mute);font-size:.97rem}
.ico{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(139,92,246,.18);color:#c4b0ff;margin-bottom:10px}
.tag{align-self:flex-start;font-size:.78rem;padding:3px 10px;border-radius:99px;border:1px dashed #a78bfa;color:#c4b0ff}
.more{margin-top:auto;padding-top:10px;color:#b9a4ff;font-weight:600;display:inline-flex;gap:6px;align-items:center}
.band{border-radius:26px;padding:48px;border:1px solid var(--line);background:linear-gradient(120deg,rgba(139,92,246,.25),rgba(59,130,246,.14));display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap}
.band h2{margin:0}
.ph{padding:64px 0 24px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:28px}
.chip{padding:8px 15px;border-radius:99px;border:1px solid var(--line);background:none;color:var(--mute);cursor:pointer;font:inherit;font-size:.92rem;transition:.2s}
.chip:hover,.chip[aria-pressed=true]{background:var(--grad);color:#fff;border-color:transparent}
.rev{display:grid;grid-template-columns:1fr 1fr;gap:28px;padding:32px;margin-bottom:28px}
.rev ul{list-style:none;padding:0;display:grid;gap:8px;margin:8px 0 18px}
.rev li{display:flex;gap:9px;color:var(--mute)}.rev li svg{flex:none;margin-top:3px}
.pro svg{color:#4ade80}.con svg{color:#f87171}
.meta{color:var(--mute);font-size:.9rem;display:flex;gap:14px;flex-wrap:wrap}
.prose{max-width:70ch}.prose h2{font-size:1.6rem;margin:34px 0 10px}.prose p{color:#c9cff0;margin-bottom:14px}
.note{border:1px solid var(--line);border-left:3px solid var(--v);padding:16px 20px;border-radius:12px;background:rgba(139,92,246,.08);color:var(--mute);margin:24px 0}
form{display:grid;gap:16px}
label{display:grid;gap:6px;font-weight:600;font-size:.92rem}
input,select,textarea{font:inherit;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:rgba(255,255,255,.04);color:var(--ink)}
select option{background:#0b1232}
textarea{min-height:150px;resize:vertical}
.hp{position:absolute;left:-9999px}
.st{min-height:1.4em;color:#86efac}
.two{display:grid;grid-template-columns:1.2fr .8fr;gap:32px}
footer{border-top:1px solid var(--line);padding:56px 0 28px;margin-top:40px;background:rgba(3,5,16,.6)}
.fg{display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:32px}
footer ul{list-style:none;padding:0;display:grid;gap:8px}footer a{color:var(--mute);text-decoration:none}footer a:hover{color:#fff}
footer h3{font-size:.95rem}
.soc{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.soc a{border:1px solid var(--line);padding:5px 12px;border-radius:99px;font-size:.86rem}
.fine{margin-top:36px;color:#7d86ad;font-size:.85rem}
.js .rv{opacity:0;transform:translateY(14px);transition:opacity .7s,transform .7s}.js .rv.in{opacity:1;transform:none}
@media(max-width:860px){.hg,.rev,.two,.fg{grid-template-columns:1fr}.burger{display:block}
nav ul{display:none;position:absolute;left:0;right:0;top:68px;flex-direction:column;background:#0a0f2a;padding:12px 4%;border-bottom:1px solid var(--line)}
nav ul.open{display:flex}.band{padding:30px}section{padding:56px 0}.map{max-width:380px;margin:auto}}
@media(prefers-reduced-motion:reduce){*,*:before{animation:none!important;transition:none!important}.js .rv{opacity:1;transform:none}html{scroll-behavior:auto}}
