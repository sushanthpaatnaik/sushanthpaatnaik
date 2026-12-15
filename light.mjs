import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});
for(const [path,w,h] of [['/about',390,844],['/news',1440,900],['/',390,844]]){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('https://sushanthpaatnaik.com'+path,{waitUntil:'networkidle2',timeout:45000});
  await new Promise(r=>setTimeout(r,2000));
  const toggled=await p.evaluate(()=>{
    const radios=[...document.querySelectorAll('[role=radio],button')].filter(e=>/light/i.test(e.getAttribute('aria-label')||e.textContent||''));
    if(radios.length){radios[0].click();return radios[0].getAttribute('aria-label')||radios[0].textContent.trim().slice(0,20);}
    return 'none';
  });
  await new Promise(r=>setTimeout(r,2500));
  const st=await p.evaluate(()=>({cls:document.documentElement.className, bg:getComputedStyle(document.body).backgroundColor}));
  await p.screenshot({path:`/tmp/audit/light_${path.replace(/\W/g,'')||'home'}_${w}.png`});
  console.log(path,w,'toggled:',toggled,JSON.stringify(st));
  await p.close();
}
await b.close();
