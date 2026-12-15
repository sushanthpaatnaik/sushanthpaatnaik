import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--autoplay-policy=no-user-gesture-required']});
for(const path of ['/','/early-works','/innovations','/recognitions','/news']){
  const p=await b.newPage(); await p.setViewport({width:390,height:844});
  const bad=[];
  p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url().split('/').pop().slice(0,50))});
  p.on('pageerror',e=>bad.push('JS '+String(e).slice(0,60)));
  await p.goto('https://sushanthpaatnaik.com'+path,{waitUntil:'networkidle2',timeout:45000});
  await p.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,60));}});
  await new Promise(r=>setTimeout(r,1200));
  const ovf=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
  console.log(path,'ovf',ovf,'issues',[...new Set(bad)].slice(0,3));
  await p.close();
}
await b.close();
