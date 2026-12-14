// Loader gate for sushanthpaatnaik.com.
// The app's own overlay counts shell assets and releases at ~1.6s while the 9.76MB story
// film streams for another ~19s. This gate counts the real critical bytes and holds until
// the film is in the cache and the opening still is decoded.
// It builds itself in JS and re-asserts after React hydration, because this document is
// SSR'd and React 19 replaces body children (the app's own pre-existing #418 skew).
const FILM = "/film/inventor-story-hd2-09841c73.mp4";
const FILM_BYTES = 10234455;
const STILL = "/assets/film-still-origin-RU--AhK6.webp";
const STILL_BYTES = 83832;
const SHELL_BYTES = 470000;
const TOTAL = FILM_BYTES + STILL_BYTES + SHELL_BYTES;

export const GATE_CSS = `html.spg-lock,html.spg-lock body{overflow:hidden!important;touch-action:none}
#spg{position:fixed;inset:0;z-index:2147483000;background:#050816;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:16px;padding-bottom:calc(14vh + env(safe-area-inset-bottom));transition:opacity .6s ease;overflow:hidden}
#spg::before{content:"";position:absolute;left:0;right:0;bottom:0;height:38%;background:linear-gradient(180deg,rgba(5,8,22,0) 0%,rgba(5,8,22,.74) 55%,rgba(5,8,22,.92) 100%);z-index:1}
#spg .poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;z-index:0;opacity:.94}
#spg .top{position:absolute;top:calc(9vh + env(safe-area-inset-top));left:0;right:0;text-align:center;z-index:2}
#spg .nm{font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;font-size:clamp(13px,1.9vw,20px);letter-spacing:.44em;text-transform:uppercase;color:rgba(255,255,255,.95);font-weight:300;padding-right:.44em}
#spg .tg{margin-top:10px;font-family:ui-monospace,'SF Mono',monospace;font-size:clamp(7.5px,.9vw,10px);letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.45);padding-right:.3em}
#spg .bar{position:relative;z-index:2;width:min(240px,62vw);height:4px;background:rgba(255,255,255,.3);border-radius:99px;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
#spg .bar i{position:absolute;left:0;top:0;bottom:0;width:0%;background:#2dd4bf;border-radius:99px;box-shadow:0 0 14px rgba(45,212,191,.85);transition:width .2s linear}
#spg .pct{position:relative;z-index:2;font-family:"Space Grotesk",ui-sans-serif,system-ui,sans-serif;font-size:clamp(15px,4.2vw,19px);font-weight:500;letter-spacing:.18em;color:#fff;text-shadow:0 1px 10px rgba(0,0,0,.85);font-variant-numeric:tabular-nums}
#spg .lbl{position:relative;z-index:2;font-family:ui-monospace,'SF Mono',monospace;font-size:9px;letter-spacing:.42em;text-transform:uppercase;color:rgba(255,255,255,.52);padding-right:.42em}`;

export const GATE = `<style id="spg-css">${GATE_CSS}</style><script>(function(){
var FILM=${JSON.stringify(FILM)},FILM_BYTES=${FILM_BYTES},STILL=${JSON.stringify(STILL)},STILL_BYTES=${STILL_BYTES},SHELL_BYTES=${SHELL_BYTES},TOTAL=${TOTAL};
var CSS=${JSON.stringify(GATE_CSS)};
if(/[?&]nogate=1/.test(location.search)) return;
var done=0,released=false,el=null,styleEl=null,mo=null;
function ensure(){
  if(released) return;
  if(!styleEl||!styleEl.parentNode){ styleEl=document.getElementById('spg-css'); if(!styleEl){ styleEl=document.createElement('style'); styleEl.id='spg-css'; styleEl.textContent=CSS; } (document.head||document.documentElement).appendChild(styleEl); }
  if(!el||!el.parentNode){ el=document.getElementById('spg'); if(!el){ el=document.createElement('div'); el.id='spg'; el.setAttribute('role','status'); el.innerHTML='<img class="poster" src="'+STILL+'" alt=""><div class="top"><div class="nm">Sushanth Paatnaik</div><div class="tg">Engineering Intelligent Matter</div></div><div class="bar"><i></i></div><div class="pct">0%</div><div class="lbl">Loading</div>'; } document.documentElement.appendChild(el); paint(); }
}
function paint(){
  if(!el) return;
  var bar=el.querySelector('.bar i'),pct=el.querySelector('.pct');
  var p=Math.max(0,Math.min(100,Math.round(done/TOTAL*100)));
  if(bar) bar.style.width=p+'%';
  if(pct) pct.textContent=p+'%';
}
function add(n){ done+=n; paint(); }
function release(why){
  if(released) return; released=true;
  try{ if(mo) mo.disconnect(); }catch(e){}
  document.documentElement.classList.remove('spg-lock');
  if(el){ el.style.opacity='0'; setTimeout(function(){ if(el&&el.parentNode) el.parentNode.removeChild(el); },650); }
  try{ window.__spGateReleased=why||'ready'; }catch(e){}
}
ensure();
document.documentElement.classList.add('spg-lock');
try{ mo=new MutationObserver(function(){ if(!released) ensure(); }); mo.observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
var im=new Image(); im.onload=function(){ add(STILL_BYTES); }; im.onerror=function(){ add(STILL_BYTES); }; im.src=STILL;
function shellBytes(){ try{ var n=0; performance.getEntriesByType('resource').forEach(function(r){ if(/\\.(js|css|woff2?)$/.test(r.name)) n+=(r.encodedBodySize||r.transferSize||0); }); var nav=performance.getEntriesByType('navigation')[0]; if(nav) n+=(nav.encodedBodySize||0); return n; }catch(e){ return 0; } }
var shellAdded=false;
function shellOnce(){ if(shellAdded) return; var s=shellBytes(); if(s>0){ shellAdded=true; add(Math.min(s,SHELL_BYTES)); } }
var got=0,filmSettled=false;
function filmDone(){ if(filmSettled) return; filmSettled=true; if(got<FILM_BYTES) add(FILM_BYTES-got); }
fetch(FILM,{cache:'force-cache'}).then(function(r){
  if(!r.body||!r.body.getReader){ return r.arrayBuffer().then(function(bf){ got=bf.byteLength; add(got); filmDone(); }); }
  var rd=r.body.getReader();
  return (function pump(){ return rd.read().then(function(x){ if(x.done){ filmDone(); return; } got+=x.value.length; add(x.value.length); return pump(); }); })();
}).catch(function(){ filmDone(); });
function check(){
  if(released) return;
  if(document.readyState==='complete') shellOnce();
  if(filmSettled && shellAdded && document.readyState==='complete'){ setTimeout(function(){ release('ready'); },150); return; }
  setTimeout(check,200);
}
window.addEventListener('load',check);
check();
setTimeout(function(){ release('timeout'); },150000);
})();</script>`;