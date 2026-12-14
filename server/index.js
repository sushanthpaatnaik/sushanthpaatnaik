import orig from "./orig.js";
import DOC from "./home.js";
import { GATE } from "./gate.js";
const BACK='<script>document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;var h=a.getAttribute("href");if(h==="/"){e.preventDefault();e.stopImmediatePropagation();location.assign("/")}},true)</script>';

const TOG='<script>(function(){function mk(){try{var g=document.querySelector("[role=radiogroup][aria-label=\\"Colour theme\\"]"),m=document.querySelector("button[aria-label$=\\" menu\\"]");if(!g||!m)return;var ex=document.getElementById("sp-mtog");var vis=m.getBoundingClientRect().width>0&&m.getAttribute("aria-expanded")!=="true";if(!ex){ex=document.createElement("button");ex.id="sp-mtog";ex.type="button";ex.style.cssText="position:fixed;top:12px;right:68px;z-index:60;height:44px;min-width:44px;padding:0 12px;border-radius:22px;border:1px solid currentColor;background:transparent;color:inherit;opacity:.85;font:11px/1 ui-monospace,monospace;letter-spacing:.2em;text-transform:uppercase;cursor:pointer";ex.addEventListener("click",function(e){e.stopPropagation();var r=g.querySelectorAll("[role=radio]"),i=0;for(var k=0;k<r.length;k++)if(r[k].getAttribute("aria-checked")==="true")i=k;r[(i+1)%r.length].click();setTimeout(up,60)});document.documentElement.appendChild(ex)}ex.style.display=vis?"inline-flex":"none";var cc=document.querySelector("header a[href=\\"/contact\\"]"),rf=(cc&&cc.getBoundingClientRect().width>0)?cc:m,rr=rf.getBoundingClientRect(),mr=m.getBoundingClientRect();ex.style.right=Math.max(8,Math.round(document.documentElement.clientWidth-rr.left+8))+"px";ex.style.top=Math.round(mr.top)+"px";ex.style.height=Math.round(mr.height||44)+"px";ex.style.alignItems="center";ex.style.justifyContent="center";up()}catch(e){}}function up(){var ex=document.getElementById("sp-mtog"),g=document.querySelector("[role=radiogroup][aria-label=\\"Colour theme\\"]");if(!ex||!g)return;var r=g.querySelectorAll("[role=radio]"),t="Auto";for(var k=0;k<r.length;k++)if(r[k].getAttribute("aria-checked")==="true")t=r[k].textContent.replace(/[^A-Za-z]/g,"");ex.textContent=(t==="Light"?"\\u2600":t==="Dark"?"\\u263E":"\\u25D0")+(window.innerWidth<350?"":" "+t);ex.setAttribute("aria-label","Colour theme: "+t+". Tap to change")}setInterval(mk,250);window.addEventListener("scroll",mk,{passive:true});window.addEventListener("resize",mk);window.addEventListener("load",function(){setTimeout(mk,800)})})()</script>';
const STYLE='<style>@media (max-width:899.98px){main .text-\\[9px\\],main .text-\\[9\\.5px\\]{font-size:11px!important}main .text-\\[10px\\]{font-size:11.5px!important}a[class*="min-h-6"],button[class*="min-h-6"]{min-height:44px!important}button.h-7{height:44px!important;min-width:44px!important}span[class*="rounded-[2px]"]{white-space:normal!important}a.text-\\[9\\.5px\\]{position:relative}a.text-\\[9\\.5px\\]::before{content:"";position:absolute;inset:-14px -6px}}@media (max-width:899.98px){label.group{max-width:100%!important}label.group select{min-width:0!important;max-width:100%!important}}</style>';
const OVFIX='<style id="ovfix-20261214">@media (min-width:1024px){.fixed.left-0.top-0.z-40.h-full nav button>div:last-child>span[class*="whitespace-nowrap"]{opacity:0!important}.fixed.left-0.top-0.z-40.h-full nav button:hover>div:last-child>span[class*="whitespace-nowrap"],.fixed.left-0.top-0.z-40.h-full nav button:focus-visible>div:last-child>span[class*="whitespace-nowrap"]{opacity:1!important}.fixed.left-0.top-0.z-40.h-full nav button:hover>div:last-child,.fixed.left-0.top-0.z-40.h-full nav button:focus-visible>div:last-child{opacity:1!important}} @media (max-width:767px){div:has(>div.absolute.inset-0.z-10[style*="pointer-events: auto"])>p[class*="top-[24%]"]{opacity:0!important;visibility:hidden}}</style>';
export default {
  async fetch(request, env, ctx) {
    const u = new URL(request.url);
    if (u.pathname === "/__errlog") return new Response("ok");
    if (request.method === "GET" && u.pathname === "/") {
      return new Response(DOC.replace("</body>", GATE + OVFIX + "</body>"), { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=0, must-revalidate" } });
    }
    const res = await orig.fetch(request, env, ctx);
    const ct = res.headers.get("content-type") || "";
    if (request.method === "GET" && res.status === 200 && ct.indexOf("text/html") === 0) {
      let t = await res.text();
      t = t.replace("</body>", GATE + STYLE + OVFIX + BACK + TOG + "</body>");
      const h = new Headers(res.headers); h.delete("content-length");
      return new Response(t, { status: 200, headers: h });
    }
    return res;
  }
};