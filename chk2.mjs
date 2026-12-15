import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});
for(const [path,w,h] of [['/news',1440,900],['/voices',1440,900],['/about',1440,900],['/',820,1180],['/innovations',820,1180],['/recognitions',820,1180]]){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('https://sushanthpaatnaik.com'+path,{waitUntil:'networkidle2',timeout:45000});
  await p.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));}});
  await new Promise(r=>setTimeout(r,1500));
  const r=await p.evaluate(()=>{
    const vis=[...document.images].filter(i=>{const s=getComputedStyle(i);const rect=i.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&(i.offsetParent||rect.width>0);});
    const broken=vis.filter(i=>!i.complete||i.naturalWidth===0).map(i=>(i.currentSrc||i.src||'').split('/').pop());
    return {ovf:document.documentElement.scrollWidth-document.documentElement.clientWidth, visImgs:vis.length, broken};
  });
  console.log(path,w,'overflowX:',r.ovf,'visibleImgs:',r.visImgs,'broken:',r.broken.slice(0,5));
  await p.close();
}
await b.close();
