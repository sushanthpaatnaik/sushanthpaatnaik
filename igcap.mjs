import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--autoplay-policy=no-user-gesture-required','--hide-scrollbars']});
for(const [w,h] of [[1440,900],[390,844]]){
  const p=await b.newPage(); await p.setViewport({width:w,height:h});
  await p.goto('https://sushanthpaatnaik.com/innovations',{waitUntil:'networkidle2',timeout:45000});
  await new Promise(r=>setTimeout(r,3000));
  const clicked=await p.evaluate(()=>{
    const all=[...document.querySelectorAll('button,a,[role=button]')];
    const cands=all.filter(e=>/film|play|watch/i.test(e.textContent||'')||/film|play/i.test(e.getAttribute('aria-label')||''));
    if(cands.length){ cands[0].click(); return (cands[0].textContent||'').trim().slice(0,40)||'aria'; }
    const card=all.find(e=>/Ignitron D/.test(e.textContent||''));
    if(card){ card.click(); return 'card'; }
    return 'none';
  });
  await new Promise(r=>setTimeout(r,4000));
  const info=await p.evaluate(()=>[...document.querySelectorAll('video')].map(v=>({src:(v.currentSrc||v.src||'').split('/').pop(),dur:Math.round(v.duration||0),poster:!!v.poster,w:v.videoWidth,h:v.videoHeight,vis:!!(v.offsetWidth||v.offsetHeight)})));
  await p.screenshot({path:`/tmp/audit/ignitron_${w}.png`});
  console.log(w,'clicked:',clicked,JSON.stringify(info));
  await p.close();
}
await b.close();
