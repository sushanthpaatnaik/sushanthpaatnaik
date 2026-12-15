import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars','--autoplay-policy=no-user-gesture-required']});
for(const [path,w,h,fr] of [['/recognitions',390,844,0.5],['/early-works',390,844,0.35],['/contact',390,844,0.5],['/innovations',1440,900,0.55]]){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('https://sushanthpaatnaik.com'+path,{waitUntil:'networkidle2',timeout:45000});
  await new Promise(r=>setTimeout(r,2500));
  await p.evaluate(f=>window.scrollTo(0,Math.round((document.documentElement.scrollHeight-innerHeight)*f)),fr);
  await new Promise(r=>setTimeout(r,2000));
  const name=path.replace(/\W/g,'')||'home';
  await p.screenshot({path:`/tmp/audit/vp_${name}_${w}.png`});
  console.log('shot',path,w);
  await p.close();
}
await b.close();
