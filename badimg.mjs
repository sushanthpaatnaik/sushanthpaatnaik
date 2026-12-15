import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});
for(const path of ['/news','/recognitions','/voices','/about','/ventures']){
  const p=await b.newPage(); await p.setViewport({width:1440,height:900});
  const bad=[];
  p.on('response',r=>{if(r.status()>=400) bad.push(r.status()+' '+r.url().split('/').pop().slice(0,60))});
  await p.goto('https://sushanthpaatnaik.com'+path,{waitUntil:'networkidle2',timeout:45000});
  await p.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,120));}});
  await new Promise(r=>setTimeout(r,2000));
  const broken=await p.evaluate(()=>[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>(i.currentSrc||i.src||'').split('/').pop().slice(0,70)));
  console.log(path,'failed:',[...new Set(bad)].slice(0,6),'brokenImgs:',broken.length,broken.slice(0,6));
  await p.close();
}
await b.close();
