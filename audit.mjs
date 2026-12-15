import puppeteer from 'puppeteer-core';
import fs from 'fs';
const BASE=process.argv[2]||'https://sushanthpaatnaik.com';
const pages=process.argv.slice(3);
const PLACE=/lorem ipsum|coming soon|\bTBD\b|placeholder|to be added|dummy text|\[insert|TODO/i;
fs.mkdirSync('/tmp/audit',{recursive:true});
const browser=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required','--hide-scrollbars']});
const lines=[];
for(const [w,h] of [[390,844],[1440,900]]){
  for(const path of pages){
    const p=await browser.newPage();
    await p.setViewport({width:w,height:h});
    const errs=[],fails=[];
    p.on('pageerror',e=>errs.push(String(e).slice(0,100)));
    p.on('response',r=>{if(r.status()>=400)fails.push(r.status()+' '+r.url().split('?')[0].split('/').slice(-1)[0])});
    let status=0;
    try{ const resp=await p.goto(BASE+path,{waitUntil:'domcontentloaded',timeout:30000}); status=resp.status(); }catch(e){ status=-1; }
    await new Promise(r=>setTimeout(r,2500));
    await p.evaluate(async()=>{ const H=document.documentElement.scrollHeight; for(let y=0;y<H;y+=900){ window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60)); } window.scrollTo(0,0); await new Promise(r=>setTimeout(r,300)); });
    const m=await p.evaluate(()=>{const de=document.documentElement;const txt=document.body.innerText||'';
      return {ovf:de.scrollWidth-de.clientWidth,h:de.scrollHeight,words:txt.split(/\s+/).length,
        empty:[...document.querySelectorAll('section,article')].filter(s=>s.innerText.trim().length<40).length,
        badimg:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).length,
        vids:[...document.querySelectorAll('video')].map(v=>({s:(v.currentSrc||v.src||'').split('/').pop(),d:Math.round(v.duration||0)})),
        text:txt};});
    const ph=[...new Set((m.text.match(new RegExp(PLACE,'gi'))||[]))].slice(0,4);
    const name=(path==='/'?'home':path.replace(/\//g,'_').replace(/^_/,''));
    try{ await p.screenshot({path:`/tmp/audit/${name}_${w}.png`,fullPage:true}); }catch(e){}
    lines.push({path,w,status,ovf:m.ovf,h:m.h,words:m.words,empty:m.empty,badimg:m.badimg,vids:m.vids,errs:[...new Set(errs)].slice(0,3),fails:[...new Set(fails)].slice(0,4),ph});
    console.log([path,w,status,'ovf:'+m.ovf,'h:'+m.h,'words:'+m.words,'empty:'+m.empty,'badimg:'+m.badimg,'err:'+[...new Set(errs)].length,'fails:'+[...new Set(fails)].length,ph.join('|')].join(' '));
    await p.close();
  }
}
fs.appendFileSync('/tmp/audit/report.jsonl',lines.map(l=>JSON.stringify(l)).join('\n')+'\n');
await browser.close();
